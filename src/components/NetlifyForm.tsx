import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

export type Field = {
  name: string; label: string; type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'file';
  required?: boolean; options?: string[]; full?: boolean; hint?: string; accept?: string;
};
interface Props {
  formName: string; fields: Field[]; submitLabel: string; success: string;
  hidden?: Record<string, string>; consent: string;
}

// Submits to Netlify Forms (emails the submission to the address set in Netlify > Forms > Notifications).
export default function NetlifyForm({ formName, fields, submitLabel, success, hidden = {}, consent }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('sending');
    const data = new FormData(e.currentTarget);
    data.set('form-name', formName);
    try {
      const res = await fetch('/', { method: 'POST', body: data });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-[#111317]/10 bg-white p-6">
        <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" />
        <p className="text-base leading-7">{success}</p>
      </div>
    );
  }

  return (
    <form name={formName} method="POST" encType="multipart/form-data" onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="form-name" value={formName} />
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <p className="hidden"><label>Leave blank <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      {fields.map(f => {
        const id = `${formName}-${f.name}`;
        const wide = f.full || f.type === 'textarea' || f.type === 'file';
        return (
          <div key={f.name} className={wide ? 'sm:col-span-2' : ''}>
            <label htmlFor={id} className="lbl">{f.label}{f.required && <span className="text-[#c0392b]"> *</span>}</label>
            {f.type === 'textarea' ? <textarea id={id} name={f.name} rows={5} required={f.required} className="field" />
              : f.type === 'select' ? (
                <select id={id} name={f.name} required={f.required} defaultValue="" className="field">
                  <option value="" disabled>Please select</option>
                  {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : <input id={id} name={f.name} type={f.type ?? 'text'} required={f.required} accept={f.accept} className="field" />}
            {f.hint && <p className="mt-1.5 text-xs text-[#5b616b]">{f.hint}</p>}
          </div>
        );
      })}
      <label className="sm:col-span-2 flex items-start gap-3 text-sm leading-6 text-[#3a3f47]">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-[#2880a4]" />
        <span>{consent}</span>
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'sending'} className="pill-btn pill-fill disabled:opacity-60">
          {state === 'sending' ? 'Sending…' : submitLabel}
        </button>
        {state === 'error' && <p className="mt-3 text-sm text-[#c0392b]" role="alert">Sorry, that didn't send. Please try again, or email contact@renvra-group.com.</p>}
      </div>
    </form>
  );
}
