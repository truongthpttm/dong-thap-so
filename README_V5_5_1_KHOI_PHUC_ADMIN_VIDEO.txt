DONG THAP SO V5.5.1 – KHÔI PHỤC MENU ADMIN & BỔ SUNG VIDEO

1. Menu Quản trị được hiển thị trở lại trên index.
2. Do URL Web App /exec thực tế chưa được lưu trong mã nguồn, lần đầu nhấn Quản trị sẽ yêu cầu dán URL Apps Script Web App (kết thúc /exec). URL hợp lệ được lưu trong localStorage của trình duyệt đang dùng và mở trang Admin. Để cấu hình cố định cho mọi người dùng, thay giá trị DONG_THAP_SO_ADMIN_URL trong index.html bằng URL /exec thực tế trước khi đưa lên GitHub.
3. Apps Script doGet hiện trả giao diện Admin theo mặc định; quyền truy cập vẫn do requireUser_ kiểm tra bằng tài khoản Google và danh sách Users. Không thay đổi cơ chế phân quyền.
4. Đã thêm videoUrl vào dữ liệu dự phòng và data/dong-thap-so-data.json:
   - SP004 Trà sen: https://youtu.be/mv9E-RUpzhw
   - TG009 Đền thờ Trương Định: https://youtu.be/t-lW5F1Rmq4
   - DT005 Khu di tích Gò Tháp: https://youtu.be/9IXUG-cTKbQ
5. Trang chi tiết nhúng video YouTube trực tiếp bằng youtube-nocookie iframe và vẫn có nút mở YouTube.
6. Nếu website đã kết nối Google Sheets, dữ liệu trực tuyến từ Catalog sẽ ghi đè dữ liệu dự phòng trong index. Khi đó cần cập nhật trường videoUrl cho đúng 3 hồ sơ trong Google Sheets/Admin để video hiển thị trên website live.
7. Giữ nguyên các tính năng còn lại, bao gồm VR360 và menu responsive.
