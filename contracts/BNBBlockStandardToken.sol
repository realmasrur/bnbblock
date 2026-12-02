// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {ERC20Pausable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title BNBBlock Standard Fixed Supply v1
/// @notice Supply is minted once. No mint function, taxes, blacklist or proxy.
contract BNBBlockStandardToken is ERC20Burnable, ERC20Pausable, Ownable {
    bool public immutable burnable;
    bool public immutable pausable;

    error FeatureDisabled();

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 wholeSupply,
        address recipient,
        address creator,
        bool burnable_,
        bool pausable_
    ) ERC20(name_, symbol_) Ownable(creator) {
        burnable = burnable_;
        pausable = pausable_;
        _mint(recipient, wholeSupply * 10 ** decimals());
        // Without pause control there is nothing for an owner to do.
        if (!pausable_) _transferOwnership(address(0));
    }

    /// BEP-20 compatibility.
    function getOwner() external view returns (address) {
        return owner();
    }

    function pause() external onlyOwner {
        if (!pausable) revert FeatureDisabled();
        _pause();
    }

    function unpause() external onlyOwner {
        if (!pausable) revert FeatureDisabled();
        _unpause();
    }

    function burn(uint256 value) public override {
        if (!burnable) revert FeatureDisabled();
        super.burn(value);
    }

    function burnFrom(address account, uint256 value) public override {
        if (!burnable) revert FeatureDisabled();
        super.burnFrom(account, value);
    }

    function _update(address from, address to, uint256 value) internal override(ERC20, ERC20Pausable) {
        super._update(from, to, value);
    }
}
