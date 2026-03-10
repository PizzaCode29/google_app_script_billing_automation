const APP_CONFIG = {
  SHEETS: {
    CONTRACTORS: 'Contractors',
    PAYMENTS: 'PaymentEntries',
    INVOICES: 'Invoices',
    REPORTS: 'Reports',
    CONFIG: 'Config'
  },
  PAYMENT_STATUSES: ['Draft', 'Pending Review', 'Approved', 'Rejected', 'Paid'],
  INVOICE_TYPES: ['AP', 'AR'],
  DEFAULT_CURRENCY: 'USD'
};

function getSpreadsheet_() {
  return SpreadsheetApp.getActive();
}
