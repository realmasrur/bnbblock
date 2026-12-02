// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {BNBBlockStandardToken} from "./BNBBlockStandardToken.sol";

interface IPriceFeed {
    function decimals() external view returns (uint8);
    function latestRoundData() external view returns (uint80, int256, uint256, uint256, uint80);
}

/// @notice Creates a token and collects the $0.05 service fee in the same transaction.
/// Holds no funds and has no admin: fee, treasury and price feed cannot be changed.
contract BNBBlockTokenFactory is ReentrancyGuard {
    uint256 public constant FEE_USD_E8 = 5_000_000; // $0.05 with 8 decimals

    IPriceFeed public immutable priceFeed;
    address payable public immutable treasury;
    uint256 public immutable maxPriceAge;

    event TokenCreated(address indexed token, address indexed creator, address indexed recipient, uint256 feeWei);

    error BadConfig();
    error BadInput();
    error BadPrice();
    error InsufficientFee(uint256 required);
    error TransferFailed();

    constructor(address feed, address payable treasury_, uint256 maxPriceAge_) {
        if (feed == address(0) || treasury_ == address(0) || IPriceFeed(feed).decimals() != 8) revert BadConfig();
        priceFeed = IPriceFeed(feed);
        treasury = treasury_;
        maxPriceAge = maxPriceAge_;
    }

    /// @return Service fee in wei at the current oracle price.
    function quoteFee() public view returns (uint256) {
        (, int256 answer, , uint256 updatedAt, ) = priceFeed.latestRoundData();
        if (answer <= 0 || block.timestamp > updatedAt + maxPriceAge) revert BadPrice();
        return (FEE_USD_E8 * 1 ether) / uint256(answer);
    }

    function createToken(
        string calldata name,
        string calldata symbol,
        uint256 wholeSupply,
        address recipient,
        bool burnable,
        bool pausable
    ) external payable nonReentrant returns (address token) {
        // Lengths are in bytes; non-Latin names reach the limit sooner than in the UI.
        if (bytes(name).length == 0 || bytes(name).length > 160) revert BadInput();
        if (bytes(symbol).length < 2 || bytes(symbol).length > 11) revert BadInput();
        if (wholeSupply == 0 || wholeSupply > 10 ** 15 || recipient == address(0)) revert BadInput();

        uint256 fee = quoteFee();
        if (msg.value < fee) revert InsufficientFee(fee);

        token = address(new BNBBlockStandardToken(name, symbol, wholeSupply, recipient, msg.sender, burnable, pausable));
        emit TokenCreated(token, msg.sender, recipient, fee);

        _send(treasury, fee);
        if (msg.value > fee) _send(payable(msg.sender), msg.value - fee);
    }

    function _send(address payable to, uint256 amount) private {
        (bool ok, ) = to.call{value: amount}("");
        if (!ok) revert TransferFailed();
    }
}
