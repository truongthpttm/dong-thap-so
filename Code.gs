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
  e = e || { parameter: {} };
  const p = e.parameter || {};

  // API bộ đếm lượt truy cập
  if (p.counter === '1') {
    try {
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);

      const props = PropertiesService.getScriptProperties();
      let total = Number(props.getProperty('DTS_TOTAL_VISITS') || 0);
      total++;
      props.setProperty('DTS_TOTAL_VISITS', String(total));

      lock.releaseLock();

      return jsonp_(p.callback, {
        ok: true,
        totalVisits: total
      });
    } catch (err) {
      return jsonp_(p.callback, {
        ok: false,
        error: String(err)
      });
    }
  }

  // API dữ liệu địa điểm và đặc sản
  if (p.public === '1') {
    try {
      return jsonp_(p.callback, {
        ok: true,
        updatedAt: new Date().toISOString(),
        places: readCatalog_('place', true),
        products: readCatalog_('product', true)
      });
    } catch (err) {
      return jsonp_(p.callback, {
        ok: false,
        error: String(err)
      });
    }
  }

  return HtmlService.createTemplateFromFile('Admin')
    .evaluate()
    .setTitle('Quản trị Đồng Tháp Số')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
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
// Hàm trả dữ liệu JSONP cho website Đồng Tháp Số
function jsonp_(callback, data) {
  const json = JSON.stringify(data);

  if (callback && /^[a-zA-Z_$][0-9a-zA-Z_$\.]*$/.test(callback)) {
    return ContentService
      .createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
