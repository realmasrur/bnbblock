import type { ReactNode } from 'react';

/** Sticky bottom bar on mobile, inline row from tablet up. */
export function StepActions({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] *:flex-1 md:static md:mt-6 md:justify-end md:border-0 md:p-0 md:*:flex-none">
      {children}
    </div>
  );
}
