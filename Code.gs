/**
 * ĐỒNG THÁP SỐ – Google Apps Script nhận sự kiện thống kê
 * Cách cài đặt:
 * 1. Tạo Google Sheet trống.
 * 2. Extensions > Apps Script, dán toàn bộ mã này.
 * 3. Chạy hàm setup() một lần và cấp quyền.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me; Who has access: Anyone (nếu chính sách tài khoản cho phép).
 * 5. Sao chép URL /exec, dán vào khu vực quản trị website.
 * Lưu ý: Không gửi dữ liệu khảo sát cá nhân/nhạy cảm qua endpoint này.
 */
const SHEET_NAME = 'Events';
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['created_at','event','page','detail_json']);
    sh.setFrozenRows(1);
  }
  return 'Setup complete';
}
function doGet(e) {
  if (e && e.parameter && e.parameter.ping === '1') {
    return ContentService.createTextOutput('Dong Thap So analytics is running')
      .setMimeType(ContentService.MimeType.TEXT);
  }
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const count = sh ? Math.max(0, sh.getLastRow()-1) : 0;
  return ContentService.createTextOutput(JSON.stringify({ok:true,events:count}))
    .setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const allowed = ['page_view','detail_open','qr_create','qr_click','share','hero_explore'];
    if (!allowed.includes(data.event)) {
      return ContentService.createTextOutput(JSON.stringify({ok:false,error:'event_not_allowed'}))
        .setMimeType(ContentService.MimeType.JSON);
    }
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sh) throw new Error('Run setup() first');
    sh.appendRow([
      data.created_at || new Date().toISOString(),
      data.event || '',
      data.page || '',
      JSON.stringify(data.detail || {})
    ]);
    return ContentService.createTextOutput(JSON.stringify({ok:true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
