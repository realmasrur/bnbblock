import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';

type Tone = 'success' | 'error' | 'info';
type Notify = (message: string, tone?: Tone) => void;

const Ctx = createContext<Notify>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; message: string; tone: Tone }[]>([]);
  const notify = useCallback<Notify>((message, tone = 'success') => {
    const id = Date.now() + Math.random();
    setItems((l) => [...l, { id, message, tone }]);
    setTimeout(() => setItems((l) => l.filter((t) => t.id !== id)), 4000);
  }, []);
  return (
    <Ctx.Provider value={notify}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex flex-col items-center gap-2 md:inset-x-auto md:right-6 md:bottom-6 md:items-end">
        {items.map((t) => {
          const Icon = t.tone === 'success' ? CircleCheck : t.tone === 'error' ? CircleAlert : Info;
          const tint = t.tone === 'success' ? 'text-ok' : t.tone === 'error' ? 'text-bad' : 'text-muted';
          return (
            <div key={t.id} className="animate-enter flex max-w-sm items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm shadow-lg">
              <Icon size={18} className={tint} aria-hidden />{t.message}
            </div>
          );
        })}
      </div>
    </Ctx.Provider>
  );
}
