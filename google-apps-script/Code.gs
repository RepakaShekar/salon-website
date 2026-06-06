/**
 * Lumière Salon — Google Sheets booking handler
 *
 * Setup:
 * 1. Create a new Google Sheet with headers in row 1:
 *    Name | Email | Phone | Service | Date | Time | Notes | Submitted At
 * 2. Extensions → Apps Script → paste this file → Save
 * 3. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into .env as VITE_GOOGLE_SCRIPT_URL
 */

const SHEET_NAME = 'Bookings';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    sheet.appendRow([
      data.name || '',
      data.email || '',
      data.phone || '',
      data.service || '',
      data.date || '',
      data.time || '',
      data.notes || '',
      data.submittedAt || new Date().toISOString(),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'Lumière Salon booking API is running.' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Name',
      'Email',
      'Phone',
      'Service',
      'Date',
      'Time',
      'Notes',
      'Submitted At',
    ]);
    sheet.getRange(1, 1, 1, 8).setFontWeight('bold');
  }

  return sheet;
}
