import { ENQUIRY_EMAIL } from '@/lib/brand';

/**
 * Enquiry delivery. There is no working server-side email send on this project, so
 * public forms prepare an email in the visitor's own email app instead of claiming
 * that anything was sent. If a real send is restored, change this to 'server' and
 * only show success after the send is confirmed.
 */
export const ENQUIRY_MECHANISM = 'email-app' as const;

export type EnquiryField = readonly [label: string, value: string | null | undefined | false];

export interface EnquiryDraft {
  to: string;
  subject: string;
  body: string;
  href: string;
  /** Plain text a visitor can paste into any email app. */
  copyText: string;
}

export function buildEnquiryDraft(subject: string, fields: readonly EnquiryField[]): EnquiryDraft {
  const body = fields
    .filter(([, value]) => typeof value === 'string' && value.trim() !== '')
    .map(([label, value]) => `${label}: ${(value as string).trim()}`)
    .join('\n');
  const href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return {
    to: ENQUIRY_EMAIL,
    subject,
    body,
    href,
    copyText: `To: ${ENQUIRY_EMAIL}\nSubject: ${subject}\n\n${body}`,
  };
}

/** Builds the draft and asks the browser to open the visitor's email app with it. */
export function openEnquiryEmail(subject: string, fields: readonly EnquiryField[]): EnquiryDraft {
  const draft = buildEnquiryDraft(subject, fields);
  if (typeof window !== 'undefined') {
    try {
      window.location.href = draft.href;
    } catch {
      // The on-screen panel still offers the link and copy button.
    }
  }
  return draft;
}
