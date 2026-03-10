# Billing and Reporting Automation using Google Apps Script

This starter codebase is a deployable Google Apps Script app.

## Features
- Review-ready modular code structure
- Contractor payment calculation workflow
- Supporting document metadata collection
- Accounts payable and receivable invoice generation
- Validation and error checking
- Monthly reporting for finance team
- Spreadsheet-backed datastore for rapid deployment

## Expected Sheets
The script will create these sheets if they do not exist:
- Contractors
- PaymentEntries
- Invoices
- Reports
- Config

## Deployment
1. Create a new Google Apps Script project.
2. Copy each `.gs` and `.html` file into the project.
3. Replace the default `appsscript.json` with the provided manifest.
4. Run `setupApplication` once from the Apps Script editor to create required sheets and seed config.
5. Deploy as a web app:
   - Execute as: User accessing the app or Me, depending on your security model
   - Access: Limited to your domain or intended users
6. Open the web app URL.

## Spreadsheet Binding
This project assumes it is bound to a Google Sheet or uses the active spreadsheet.  
If you prefer a standalone project, change `SpreadsheetApp.getActive()` to `openById(SPREADSHEET_ID)` in `Config.gs`.

## Notes
- This is a production-minded scaffold, not a finished accounting system.
- You should adapt the calculation logic and invoice fields to your exact business rules.
- Document files are tracked as metadata and links. File upload from browser to Drive can be added later if needed.

## Suggested Next Steps
- Connect to Google Drive folder structure for AP/AR artifacts
- Add role-based access with Session email checks
- Add PDF invoice generation with branding
- Integrate Gmail notifications
- Add audit logs and approval workflow
