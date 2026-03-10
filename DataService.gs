function getSheetData_(sheetName) {
  const sheet = getSpreadsheet_().getSheetByName(sheetName);
  if (!sheet) throw new Error('Sheet not found: ' + sheetName);

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0];

  return values.slice(1).filter(row => row.some(cell => cell !== '')).map(row => {
    const obj = {};
    headers.forEach((header, i) => obj[header] = row[i]);
    return obj;
  });
}

function appendRow_(sheetName, rowObject) {
  const sheet = getSpreadsheet_().getSheetByName(sheetName);
  if (!sheet) throw new Error('Sheet not found: ' + sheetName);

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const row = headers.map(h => rowObject[h] !== undefined ? rowObject[h] : '');
  sheet.appendRow(row);
}

function updateRowById_(sheetName, idHeader, idValue, patch) {
  const sheet = getSpreadsheet_().getSheetByName(sheetName);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) throw new Error('No data available.');

  const headers = values[0];
  const idIndex = headers.indexOf(idHeader);
  if (idIndex === -1) throw new Error('ID header not found: ' + idHeader);

  for (let r = 1; r < values.length; r++) {
    if (values[r][idIndex] === idValue) {
      headers.forEach((header, c) => {
        if (Object.prototype.hasOwnProperty.call(patch, header)) {
          sheet.getRange(r + 1, c + 1).setValue(patch[header]);
        }
      });
      return true;
    }
  }
  return false;
}

function generateId_(prefix) {
  return prefix + '-' + Utilities.getUuid().split('-')[0].toUpperCase();
}

function getContractors() {
  return getSheetData_(APP_CONFIG.SHEETS.CONTRACTORS).filter(c => String(c.Active).toUpperCase() !== 'FALSE');
}

function getPaymentEntries() {
  return getSheetData_(APP_CONFIG.SHEETS.PAYMENTS);
}

function getInvoices() {
  return getSheetData_(APP_CONFIG.SHEETS.INVOICES);
}
