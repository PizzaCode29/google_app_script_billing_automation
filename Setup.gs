function setupApplication() {
  const ss = getSpreadsheet_();
  Object.values(APP_CONFIG.SHEETS).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    initializeSheet_(sh, name);
  });
  SpreadsheetApp.flush();
  return { success: true, message: 'Application setup complete.' };
}

function initializeSheet_(sheet, name) {
  const headers = {
    Contractors: ['ContractorId', 'Name', 'Email', 'HourlyRate', 'TaxType', 'Active', 'CreatedAt'],
    PaymentEntries: [
      'EntryId', 'ContractorId', 'WorkDate', 'Hours', 'RateOverride', 'ExpenseAmount',
      'BonusAmount', 'DeductionAmount', 'SupportingDocUrl', 'Notes', 'Status',
      'GrossAmount', 'NetAmount', 'CreatedAt', 'UpdatedAt'
    ],
    Invoices: [
      'InvoiceId', 'InvoiceType', 'ReferenceEntryId', 'Counterparty', 'InvoiceDate',
      'DueDate', 'Amount', 'Currency', 'Status', 'DocumentUrl', 'CreatedAt'
    ],
    Reports: ['ReportMonth', 'Metric', 'Value', 'GeneratedAt'],
    Config: ['Key', 'Value']
  };

  if (sheet.getLastRow() === 0 && headers[name]) {
    sheet.getRange(1, 1, 1, headers[name].length).setValues([headers[name]]);
    sheet.setFrozenRows(1);
  }

  if (name === 'Config' && sheet.getLastRow() < 2) {
    sheet.getRange(2, 1, 4, 2).setValues([
      ['DEFAULT_CURRENCY', 'USD'],
      ['PAYMENT_APPROVAL_REQUIRED', 'TRUE'],
      ['AP_PREFIX', 'AP'],
      ['AR_PREFIX', 'AR']
    ]);
  }
}
