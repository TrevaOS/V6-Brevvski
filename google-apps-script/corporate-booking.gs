/**
 * V6 Brewski — Corporate Booking → Google Sheet Web App
 *
 * Target Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1bMuxJpzRw2_nCrNpeVICL3UnY5DT77SNrMHvztd3wG4/edit?gid=0#gid=0
 *
 * Setup (takes ~60 seconds):
 * 1. Open the Google Sheet above → Extensions → Apps Script.
 * 2. Replace any starter code in Code.gs with this file and Save.
 * 3. Click Deploy → New deployment → Type: Web app.
 *    - Description: V6 Brewski Corporate Bookings
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Authorize when prompted and copy the Web app URL (https://script.google.com/macros/s/.../exec).
 * 5. Set VITE_CORPORATE_SHEET_URL=<that URL> in .env (local) and in your GitHub Pages / Cloudflare Pages build env.
 */

const SPREADSHEET_ID = "1bMuxJpzRw2_nCrNpeVICL3UnY5DT77SNrMHvztd3wG4";
const TARGET_GID = 0;

const HEADERS = [
  "Timestamp (IST)",
  "Name",
  "Company / Team",
  "Email",
  "Phone",
  "Preferred Date",
  "Group Size",
  "Occasion",
  "Notes",
  "Source URL",
];

function getTargetSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheets = spreadsheet.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() === TARGET_GID) {
      return sheets[i];
    }
  }
  return sheets[0];
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function doGet() {
  const sheet = getTargetSheet_();
  return jsonResponse_({
    ok: true,
    service: "v6-brewski-corporate-booking",
    spreadsheetId: SPREADSHEET_ID,
    sheetName: sheet.getName(),
    rows: sheet.getLastRow(),
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const name = String(data.name || "").trim();
    const company = String(data.company || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const date = String(data.date || "").trim();
    const guests = String(data.guests || "").trim();
    const occasion = String(data.occasion || "").trim();
    const notes = String(data.notes || "").trim();
    const sourceUrl = String(data.sourceUrl || "").trim();

    if (!name || !company || !phone || !date) {
      return jsonResponse_({
        ok: false,
        error: "Missing required fields (name, company, phone, date).",
      });
    }

    const sheet = getTargetSheet_();
    ensureHeaders_(sheet);

    const timestampIst = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss",
    );

    sheet.appendRow([
      timestampIst,
      name,
      company,
      email,
      phone,
      date,
      guests,
      occasion,
      notes,
      sourceUrl,
    ]);

    return jsonResponse_({
      ok: true,
      row: sheet.getLastRow(),
      sheetName: sheet.getName(),
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: err && err.message ? String(err.message) : String(err),
    });
  } finally {
    lock.releaseLock();
  }
}
