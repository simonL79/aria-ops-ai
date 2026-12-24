import React, { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ENQUIRY_EMAIL } from '@/lib/brand';
import type { EnquiryDraft } from '@/lib/enquiry';

interface Props {
  draft: EnquiryDraft;
  /** True only when a copy really was saved to A.R.I.A's records. */
  saved?: boolean;
  /** Extra honest instruction, such as attaching files. */
  note?: string;
  onEdit?: () => void;
  children?: React.ReactNode;
}

/**
 * Shown after a visitor completes an enquiry form. Nothing is sent by the site:
 * the visitor sends the prepared email themselves, to simon@ariaops.co.uk.
 */
const EnquiryEmailReady: React.FC<Props> = ({ draft, saved = false, note, onEdit, children }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft.copyText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="status"
      data-testid="enquiry-email-ready"
      className="bg-card border border-primary/40 rounded-lg p-6 md:p-8 text-left text-foreground"
    >
      <div className="flex items-center gap-3 mb-3">
        <Mail className="h-6 w-6 text-primary shrink-0" />
        <h3 className="text-xl md:text-2xl font-semibold">Your email is ready to send</h3>
      </div>
      <p className="text-muted-foreground mb-2">
        Nothing has been sent yet. Your email app should have opened with your details addressed to{' '}
        <a href={draft.href} className="text-primary underline break-all">{ENQUIRY_EMAIL}</a>. Press
        send there and your enquiry will reach us.
      </p>
      <p className="text-muted-foreground mb-4">
        If your email app did not open, use the button below, or copy the details and email them to{' '}
        <span className="text-foreground font-medium break-all">{ENQUIRY_EMAIL}</span>.
      </p>
      {note && <p className="text-muted-foreground mb-4">{note}</p>}

      <div className="flex flex-wrap gap-3 mb-5">
        <Button asChild>
          <a href={draft.href} data-testid="enquiry-open-email">
            <Mail className="mr-2 h-4 w-4" /> Open email app
          </a>
        </Button>
        <Button type="button" variant="outline" onClick={copy} data-testid="enquiry-copy-details">
          {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {copied ? 'Details copied' : 'Copy details'}
        </Button>
        {onEdit && (
          <Button type="button" variant="ghost" onClick={onEdit}>
            Edit details
          </Button>
        )}
      </div>

      <pre
        data-testid="enquiry-details"
        className="whitespace-pre-wrap break-words text-sm bg-secondary border border-border rounded-md p-4 max-h-72 overflow-auto font-sans"
      >
        {draft.copyText}
      </pre>

      {saved && (
        <p className="text-xs text-muted-foreground mt-4">
          A copy of these details was also saved in A.R.I.A's enquiry records. Sending the email is
          what brings it to our inbox.
        </p>
      )}
      {children}
    </div>
  );
};

export default EnquiryEmailReady;
