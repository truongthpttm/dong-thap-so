/**
 * ĐỒNG THÁP SỐ – Google Apps Script (tùy chọn)
 * Dùng với Google Sheet có tab Events. Hàm này tự tạo tab nếu chưa có.
 * Sau khi triển khai Web App, dán URL /exec vào CONFIG.analyticsEndpoint trong index.html.
 */
const SHEET_NAME = 'Events';
const HEADERS = ['created_at', 'event', 'page', 'detail_json'];

function getEventsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Hãy mở Apps Script từ Google Sheet (Tiện ích mở rộng > Apps Script).');
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  return sheet;
}

function doGet(e) {
  try {
    const sheet = getEventsSheet_();
    const count = Math.max(0, sheet.getLastRow() - 1);
    return json_({ ok: true, message: 'Dong Thap So analytics ready', events: count });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const allowed = ['page_view', 'detail_open', 'qr_create', 'qr_click', 'share', 'hero_explore'];
    if (!allowed.includes(body.event)) return json_({ ok: false, error: 'Unsupported event' });
    const sheet = getEventsSheet_();
    sheet.appendRow([new Date(), body.event, String(body.page || ''), JSON.stringify(body.detail || {})]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Chạy thủ công một lần để tạo tab Events và tiêu đề cột. */
function setupEventsSheet() {
  const sheet = getEventsSheet_();
  sheet.autoResizeColumns(1, HEADERS.length);
  return 'Đã sẵn sàng tab Events';
}
