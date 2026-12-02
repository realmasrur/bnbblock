import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { WalletModal } from './components/layout/WalletModal';
import { CostSummaryCard } from './components/token/CostSummaryCard';
import { StepIndicator } from './components/token/StepIndicator';
import { TokenPreviewCard } from './components/token/TokenPreviewCard';
import { Alert } from './components/ui/Alert';
import { Button } from './components/ui/Button';
import { ToastProvider, useToast } from './components/ui/Toast';
import { PageBanner } from './components/ui/PageBanner';
import mascotTokens from './assets/mascot-tokens.webp';
import { IS_MAINNET, NETWORK } from './config/chains';
import { useCostEstimate } from './hooks/useCostEstimate';
import { useDeployToken } from './hooks/useDeployToken';
import { emptyForm, type TokenForm } from './lib/types';
import { isEmpty, validateDetails, validateSupply } from './lib/validation';
import { Docs } from './pages/Docs';
import { SecurityScan } from './pages/Info';
import { MyTokens, TokenPage } from './pages/MyTokens';
import { Onboarding } from './pages/Onboarding';
import { DeployStep } from './steps/DeployStep';
import { DetailsStep } from './steps/DetailsStep';
import { ReviewStep } from './steps/ReviewStep';
import { SupplyStep } from './steps/SupplyStep';
import { useWallet } from './wallet/useWallet';

function useHashRoute() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const on = () => { setRoute(window.location.hash); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

function Shell() {
  const wallet = useWallet();
  const toast = useToast();
  const route = useHashRoute();
  const [modal, setModal] = useState(false);
  // Form state lives here so it survives step changes, page changes and reconnects.
  const [form, setForm] = useState<TokenForm>(emptyForm);
  const [wanted, setStep] = useState(0);
  const [deployer, setDeployer] = useState('');
  const deployment = useDeployToken();

  const update = (patch: Partial<TokenForm>) => setForm((f) => ({ ...f, ...patch }));
  const detailsOk = isEmpty(validateDetails(form));
  const supplyOk = isEmpty(validateSupply(form));
  const locked = deployment.status !== 'idle';
  const reachable = locked ? 3 : !detailsOk ? 0 : !supplyOk ? 1 : 2;
  const step = locked ? 3 : Math.min(wanted, reachable);

  const goTo = (n: number) => {
    // Once a transaction is in flight (or done), earlier steps are read-only history.
    if (locked) return;
    setStep(n);
    window.scrollTo(0, 0);
  };

  const cost = useCostEstimate(form, wallet.address, wallet.balance, wallet.isConnected && !wallet.wrongNetwork && step >= 1 && !locked);

  const switchNetwork = () => wallet.switchNetwork().catch(() => toast('Network switch was not completed.', 'error'));
  const startDeploy = () => { setDeployer(wallet.address); window.scrollTo(0, 0); void deployment.deploy(form, wallet.address); };
  const startOver = () => { deployment.reset(); setForm(emptyForm); setStep(0); };

  const [, page, param] = route.split('/');
  const preview = <TokenPreviewCard form={form} deployer={deployer || wallet.address} />;
  const inFlow = wallet.isConnected || locked;

  return (
    <div className="flex min-h-screen flex-col">
      <Header wallet={wallet} route={route} onConnect={() => setModal(true)} />
      {(wallet.wrongNetwork || (IS_MAINNET && inFlow)) && (
        <div className="mx-auto w-full max-w-[1360px] space-y-3 px-4 pt-4 sm:px-6">
          {wallet.wrongNetwork && (
            <Alert tone="warning" action={<Button onClick={switchNetwork} loading={wallet.isSwitching}>Switch network</Button>}>
              Switch to {NETWORK.name} to continue.
            </Alert>
          )}
          {IS_MAINNET && inFlow && <Alert tone="info">You are on BNB Smart Chain Mainnet. Transactions use real BNB and cannot be reversed. Use the network selector to go back to testnet.</Alert>}
        </div>
      )}
      <main className="flex-1">
        {page === 'tokens' || page === 'scan' || page === 'docs' || page === 'token' ? (
          <div className={`mx-auto px-4 py-8 sm:px-6 ${page === 'docs' ? 'max-w-5xl' : 'max-w-3xl'}`}>
            {page === 'tokens' && (
              <>
                <PageBanner title="My Tokens" text="Every token you have deployed from this wallet, in one place." image={mascotTokens} alt="BNBBlock mascot beside a chest of coins" />
                <MyTokens account={wallet.address} onConnect={() => setModal(true)} />
              </>
            )}
            {page === 'token' && <TokenPage address={param} />}
            {page === 'scan' && <SecurityScan />}
            {page === 'docs' && <Docs section={param} />}
          </div>
        ) : !inFlow ? (
          <Onboarding onConnect={() => setModal(true)} connecting={wallet.isConnecting} />
        ) : (
          <div className="mx-auto grid max-w-[1360px] gap-6 px-4 pt-6 pb-28 sm:px-6 md:grid-cols-[220px_minmax(0,1fr)] md:pb-10 xl:grid-cols-[240px_minmax(0,1fr)_320px]">
            <div className="order-3 md:order-none md:row-span-2 xl:row-span-1">
              <Sidebar step={step} reachable={locked ? -1 : reachable} onStep={goTo} wallet={wallet} />
            </div>
            <div className="min-w-0">
              <h1 className="sr-only">Create Token</h1>
              <StepIndicator step={step} reachable={locked ? -1 : reachable} onStep={goTo} />
              <div key={step} className="animate-enter">
              {step === 0 && <DetailsStep form={form} update={update} onNext={() => goTo(1)} />}
              {step === 1 && <SupplyStep form={form} update={update} onNext={() => goTo(2)} onBack={() => goTo(0)} account={wallet.address} />}
              {step === 2 && <ReviewStep form={form} account={wallet.address} cost={cost} wrongNetwork={wallet.wrongNetwork} onEdit={() => goTo(0)} onDeploy={startDeploy} />}
              {step === 3 && (
                <DeployStep d={deployment} form={form} wallet={wallet} deployer={deployer} onNew={startOver}
                  onRetry={() => { deployment.reset(); setStep(2); }} />
              )}
              </div>
            </div>
            <div className="min-w-0 space-y-4 md:col-start-2 xl:sticky xl:top-36 xl:col-start-auto xl:self-start">
              {preview}
              {step === 1 && <CostSummaryCard cost={cost} />}
              <p className="text-xs leading-5 text-muted">Your wallet signs and pays the network fee. BNBBlock is not affiliated with BNB Chain.</p>
            </div>
          </div>
        )}
      </main>
      <Footer stickyBar={inFlow && !['tokens', 'scan', 'docs', 'token'].includes(page)} />
      <WalletModal open={modal} onClose={() => setModal(false)} wallet={wallet} />
    </div>
  );
}

export default function App() {
  return <ToastProvider><Shell /></ToastProvider>;
}
