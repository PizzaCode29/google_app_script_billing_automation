function calculatePayment_(payload) {
  const contractors = getSheetData_(APP_CONFIG.SHEETS.CONTRACTORS);
  const contractor = contractors.find(c => c.ContractorId === payload.contractorId);
  if (!contractor) throw new Error('Contractor not found.');

  const hours = Number(payload.hours || 0);
  const rate = payload.rateOverride !== '' && payload.rateOverride !== null && payload.rateOverride !== undefined
    ? Number(payload.rateOverride)
    : Number(contractor.HourlyRate || 0);

  const expense = Number(payload.expenseAmount || 0);
  const bonus = Number(payload.bonusAmount || 0);
  const deduction = Number(payload.deductionAmount || 0);

  const labor = hours * rate;
  const gross = labor + expense + bonus;
  const net = gross - deduction;

  return {
    laborAmount: round2_(labor),
    grossAmount: round2_(gross),
    netAmount: round2_(net),
    rateApplied: round2_(rate)
  };
}

function savePaymentEntry(payload) {
  const errors = validatePaymentInput_(payload);
  if (errors.length) return { success: false, errors: errors };

  const calc = calculatePayment_(payload);
  const now = new Date();

  const row = {
    EntryId: generateId_('PAY'),
    ContractorId: payload.contractorId,
    WorkDate: payload.workDate,
    Hours: Number(payload.hours || 0),
    RateOverride: payload.rateOverride || '',
    ExpenseAmount: Number(payload.expenseAmount || 0),
    BonusAmount: Number(payload.bonusAmount || 0),
    DeductionAmount: Number(payload.deductionAmount || 0),
    SupportingDocUrl: payload.supportingDocUrl || '',
    Notes: payload.notes || '',
    Status: 'Draft',
    GrossAmount: calc.grossAmount,
    NetAmount: calc.netAmount,
    CreatedAt: now,
    UpdatedAt: now
  };

  appendRow_(APP_CONFIG.SHEETS.PAYMENTS, row);
  return { success: true, data: row, calculation: calc };
}

function updatePaymentStatus(entryId, status) {
  if (APP_CONFIG.PAYMENT_STATUSES.indexOf(status) === -1) {
    throw new Error('Invalid status: ' + status);
  }
  const updated = updateRowById_(APP_CONFIG.SHEETS.PAYMENTS, 'EntryId', entryId, {
    Status: status,
    UpdatedAt: new Date()
  });
  if (!updated) throw new Error('Payment entry not found.');
  return { success: true };
}

function round2_(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}
