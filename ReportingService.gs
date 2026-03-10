function generateMonthlyReport(reportMonth) {
  const entries = getSheetData_(APP_CONFIG.SHEETS.PAYMENTS);
  const invoices = getSheetData_(APP_CONFIG.SHEETS.INVOICES);
  const target = reportMonth; // yyyy-MM

  const paymentRows = entries.filter(e => {
    const d = new Date(e.WorkDate);
    return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM') === target;
  });

  const invoiceRows = invoices.filter(i => {
    const d = new Date(i.InvoiceDate);
    return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM') === target;
  });

  const totalGross = paymentRows.reduce((sum, r) => sum + Number(r.GrossAmount || 0), 0);
  const totalNet = paymentRows.reduce((sum, r) => sum + Number(r.NetAmount || 0), 0);
  const totalAP = invoiceRows.filter(r => r.InvoiceType === 'AP').reduce((sum, r) => sum + Number(r.Amount || 0), 0);
  const totalAR = invoiceRows.filter(r => r.InvoiceType === 'AR').reduce((sum, r) => sum + Number(r.Amount || 0), 0);

  const metrics = [
    ['Payment Count', paymentRows.length],
    ['Invoice Count', invoiceRows.length],
    ['Total Gross Payments', round2_(totalGross)],
    ['Total Net Payments', round2_(totalNet)],
    ['Total Accounts Payable', round2_(totalAP)],
    ['Total Accounts Receivable', round2_(totalAR)]
  ];

  const sheet = getSpreadsheet_().getSheetByName(APP_CONFIG.SHEETS.REPORTS);
  metrics.forEach(metric => {
    appendRow_(APP_CONFIG.SHEETS.REPORTS, {
      ReportMonth: reportMonth,
      Metric: metric[0],
      Value: metric[1],
      GeneratedAt: new Date()
    });
  });

  return {
    success: true,
    reportMonth: reportMonth,
    metrics: metrics.map(m => ({ metric: m[0], value: m[1] }))
  };
}
