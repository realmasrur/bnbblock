import { useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { LIMITS } from '../../lib/validation';
import { Button } from '../ui/Button';

const TYPES = ['image/png', 'image/jpeg', 'image/svg+xml'];

export function LogoUpload({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  function load(file?: File) {
    if (!file) return;
    if (!TYPES.includes(file.type)) return setMessage({ text: 'Use a PNG, JPG or SVG file.', error: true });
    if (file.size > LIMITS.logoBytes) return setMessage({ text: 'The file must be 1 MB or smaller.', error: true });
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      const img = new Image();
      img.onload = () => {
        const small = file.type !== 'image/svg+xml' && (img.width < 256 || img.height < 256 || img.width !== img.height);
        setMessage(small ? { text: 'A square image of at least 256 × 256 pixels looks best.', error: false } : null);
        onChange(url);
      };
      img.onerror = () => setMessage({ text: 'That image could not be read.', error: true });
      img.src = url;
    };
    reader.readAsDataURL(file);
  }

  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm font-medium">Token logo<span className="text-xs font-normal text-muted">Optional</span></div>
      {value ? (
        <div className="flex items-center gap-4 rounded-field border border-line p-3">
          <img src={value} alt="Logo preview" className="size-16 rounded-field object-cover" />
          <Button variant="ghost" icon={<Trash2 size={18} />} onClick={() => { onChange(null); setMessage(null); }}>Remove</Button>
        </div>
      ) : (
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); load(e.dataTransfer.files[0]); }}
          className="flex cursor-pointer flex-col items-center gap-1 rounded-field border border-dashed border-gray-300 p-5 text-center transition focus-within:ring-4 focus-within:ring-brand/25 hover:border-brand hover:bg-brand-soft"
        >
          <ImagePlus size={20} className="text-muted" aria-hidden />
          <span className="text-sm font-medium">Upload or drop a logo</span>
          <span className="text-xs leading-5 text-muted">PNG, JPG or SVG, up to 1 MB. Square, at least 256 × 256 pixels.</span>
          <input type="file" accept={TYPES.join(',')} className="sr-only" onChange={(e) => load(e.target.files?.[0])} />
        </label>
      )}
      {message && <p role="alert" className={`mt-1.5 text-xs ${message.error ? 'text-bad' : 'text-warn'}`}>{message.text}</p>}
    </div>
  );
}
