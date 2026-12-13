type SalesEvent = 'quote_click' | 'quote_submitted' | 'sales_phone_click' | 'sales_email_click';

export function trackSalesEvent(name: SalesEvent) {
  try {
    window.clarity?.('event', name);
  } catch {
    // Analytics must not turn a delivered request into a failed submission.
  }
}
