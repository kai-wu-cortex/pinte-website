type SalesEvent = 'quote_click' | 'quote_submitted' | 'sales_phone_click' | 'sales_email_click'
  | 'foil_cost_sheet_click' | 'cold_trial_pdf_click' | 'hot_trial_pdf_click' | 'cap_trial_pdf_click';

export function trackSalesEvent(name: SalesEvent) {
  try {
    window.clarity?.('event', name);
  } catch {
    // Analytics must not turn a delivered request into a failed submission.
  }
}
