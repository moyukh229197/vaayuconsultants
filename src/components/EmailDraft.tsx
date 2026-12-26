import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';

interface EmailDraftProps {
  recipient: string;
  subject: string;
  body: string;
  onEdit: () => void;
  reminder?: string;
}

export function EmailDraft({ recipient, subject, body, onEdit, reminder }: EmailDraftProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [message, setMessage] = useState('');
  const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(body);
      setMessage('Message copied.');
    } catch {
      textRef.current?.select();
      setMessage('Message selected. Use your device’s Copy command.');
    }
  }

  return (
    <div className="space-y-5 text-sm text-slate-700">
      <div>
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-bold text-ink">
          Review your email
        </h2>
        <p className="mt-2 leading-relaxed">
          Open the draft in your email app and send it there. You can also copy the message into your webmail.
        </p>
      </div>
      <dl className="space-y-2 [overflow-wrap:anywhere]">
        <div><dt className="font-semibold text-ink">To</dt><dd>{recipient}</dd></div>
        <div><dt className="font-semibold text-ink">Subject</dt><dd>{subject}</dd></div>
      </dl>
      <textarea
        ref={textRef}
        aria-label="Email message"
        value={body}
        readOnly
        rows={8}
        className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-base"
      />
      {reminder && <p className="font-semibold text-amber-800">{reminder}</p>}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a className="button-primary" href={mailto}>Open email app <ArrowUpRight size={18} aria-hidden="true" /></a>
        <button type="button" onClick={copyText} className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
          <Copy size={16} aria-hidden="true" /> Copy message
        </button>
        <button type="button" onClick={onEdit} className="min-h-11 font-semibold hover:underline">Edit details</button>
      </div>
      <p role="status">{message}</p>
    </div>
  );
}
