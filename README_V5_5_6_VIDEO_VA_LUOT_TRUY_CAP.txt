ĐỒNG THÁP SỐ – V5.5.6: VIDEO GIỚI THIỆU & BỘ ĐẾM TRUY CẬP

1. Video giới thiệu
- Đã chèn video YouTube https://youtu.be/3lOwWDBx6Zo ngay sau slogan/giới thiệu trang chủ và trước các ô thống kê.
- Hiển thị khung 16:9, tự co giãn trên điện thoại và máy tính.

2. Bộ đếm lượt truy cập
- Hiển thị ở cuối trang, dùng chung số đếm toàn website qua Google Apps Script Script Properties.
- Mỗi trình duyệt chỉ tăng một lượt trong 30 phút; tải lại liên tục trong khoảng này không cộng thêm.
- Đây là bộ đếm lượt truy cập (page visits), không phải số người dùng duy nhất. Dữ liệu bắt đầu từ lúc tính năng được triển khai, không tự có số liệu lịch sử.

3. CẦN CẬP NHẬT APPS SCRIPT ĐỂ BỘ ĐẾM TOÀN CẦU HOẠT ĐỘNG
- Trong Apps Script hiện dùng cho website, cập nhật file Code.gs bằng Code.gs trong gói này.
- Lưu dự án, chọn Deploy > Manage deployments > Edit (biểu tượng bút) > Version: New version > Deploy.
- Giữ nguyên quyền triển khai và URL Web App đang dùng.
- Trong index.html, thay PASTE_PUBLIC_API_WEB_APP_EXEC_URL_HERE bằng URL /exec hiện tại (nếu website chưa cấu hình).
- Tải toàn bộ nội dung thư mục dong-thap-so-v5_2 lên GitHub Pages, ghi đè các file trùng tên.

4. Lưu ý
- Nếu chưa cấu hình URL Apps Script hoặc chưa cập nhật Code.gs và triển khai phiên bản mới, chân trang sẽ báo chưa kết nối; không hiển thị số đếm giả.
- Bộ đếm lưu số tổng trong Script Properties của dự án Apps Script, không cần tạo thêm tab Google Sheets.
- Các chức năng danh mục, quản trị và dữ liệu hiện có được giữ nguyên.
