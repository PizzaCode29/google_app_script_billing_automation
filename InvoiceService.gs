function createInvoice(payload) {
  const errors = validateInvoiceInput_(payload);
  if (errors.length) return { success: false, errors: errors };

  const prefix = payload.invoiceType === 'AP' ? 'AP' : 'AR';
  const row = {
    InvoiceId: generateId_(prefix),
    InvoiceType: payload.invoiceType,
    ReferenceEntryId: payload.referenceEntryId || '',
    Counterparty: payload.counterparty,
    InvoiceDate: payload.invoiceDate,
    DueDate: payload.dueDate,
    Amount: Number(payload.amount),
    Currency: payload.currency || APP_CONFIG.DEFAULT_CURRENCY,
    Status: payload.status || 'Draft',
    DocumentUrl: payload.documentUrl || '',
    CreatedAt: new Date()
  };

  appendRow_(APP_CONFIG.SHEETS.INVOICES, row);
  return { success: true, data: row };
}

function createInvoiceFromPayment(entryId, counterparty, invoiceType) {
  const entries = getSheetData_(APP_CONFIG.SHEETS.PAYMENTS);
  const entry = entries.find(e => e.EntryId === entryId);
  if (!entry) throw new Error('Payment entry not found.');

  return createInvoice({
    invoiceType: invoiceType || 'AP',
    referenceEntryId: entry.EntryId,
    counterparty: counterparty,
    invoiceDate: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'),
    dueDate: Utilities.formatDate(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), Session.getScriptTimeZone(), 'yyyy-MM-dd'),
    amount: Number(entry.NetAmount || 0),
    currency: APP_CONFIG.DEFAULT_CURRENCY,
    status: 'Pending'
  });
}
