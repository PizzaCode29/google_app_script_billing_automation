function validatePaymentInput_(payload) {
  const errors = [];

  if (!payload.contractorId) errors.push('Contractor is required.');
  if (!payload.workDate) errors.push('Work date is required.');
  if (payload.hours === '' || payload.hours === null || payload.hours === undefined) {
    errors.push('Hours are required.');
  } else if (isNaN(Number(payload.hours)) || Number(payload.hours) < 0) {
    errors.push('Hours must be a valid non-negative number.');
  }

  ['expenseAmount', 'bonusAmount', 'deductionAmount', 'rateOverride'].forEach(field => {
    if (payload[field] !== '' && payload[field] !== null && payload[field] !== undefined) {
      if (isNaN(Number(payload[field]))) {
        errors.push(field + ' must be numeric.');
      }
    }
  });

  return errors;
}

function validateInvoiceInput_(payload) {
  const errors = [];
  if (!payload.invoiceType || APP_CONFIG.INVOICE_TYPES.indexOf(payload.invoiceType) === -1) {
    errors.push('Invoice type must be AP or AR.');
  }
  if (!payload.counterparty) errors.push('Counterparty is required.');
  if (!payload.invoiceDate) errors.push('Invoice date is required.');
  if (!payload.dueDate) errors.push('Due date is required.');
  if (payload.amount === '' || isNaN(Number(payload.amount))) {
    errors.push('Amount must be numeric.');
  }
  return errors;
}
