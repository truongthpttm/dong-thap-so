ĐỒNG THÁP SỐ – BỘ WEBSITE V3
================================

MỤC TIÊU
- Giao diện responsive cho máy tính và điện thoại.
- Màu nhận diện: hồng sen #E83E91, xanh sông nước #087FA3.
- Các mục: Trang chủ, Giới thiệu, Du lịch, Đặc sản–OCOP, Bản đồ số, Văn hóa, Liên hệ.
- Có tìm kiếm/lọc danh mục, thẻ nội dung, liên kết Google Maps và tạo QR cho trang danh mục.
- Kèm Code.gs tùy chọn để ghi nhận sự kiện vào Google Sheets.

CẤU TRÚC
- index.html
- Code.gs
- HUONG_DAN_CAP_NHAT.md
- CHECKLIST_NOI_DUNG.csv
- assets/logo-dong-thap-so.png
- assets/banner-trang-chu.png
- assets/banner-dong-thap-so.png

CẬP NHẬT GITHUB PAGES (CÁCH ĐƠN GIẢN)
1. Tải ZIP và giải nén trên máy tính.
2. Mở repository: https://github.com/truongthpttm/dong-thap-so
3. Trước khi thay thế, tải xuống hoặc giữ bản sao các file cũ để dự phòng.
4. Trong repository, chọn Add file > Upload files.
5. Mở thư mục dong-thap-so-v3 đã giải nén, kéo toàn bộ nội dung bên trong (index.html, Code.gs, các file hướng dẫn, thư mục assets) vào vùng upload GitHub.
6. Chọn Commit changes để ghi thay đổi vào nhánh main.
7. Chờ GitHub Pages triển khai, thường vài phút; kiểm tra:
   https://truongthpttm.github.io/dong-thap-so/

LƯU Ý QUAN TRỌNG
- Gói này là giao diện V3 độc lập; chưa đọc hoặc sửa được mã nguồn hiện tại trong repository vì chưa có quyền truy cập trực tiếp vào repository từ phiên làm việc này.
- Vì vậy, không xóa file dữ liệu/backend cũ nếu chúng còn được dùng. So sánh trước khi ghi đè.
- Dữ liệu địa điểm/đặc sản đang là nội dung giới thiệu ban đầu, không gồm địa chỉ, số điện thoại, giá bán hoặc giờ mở cửa chưa được xác minh.
- Bản đồ mở kết quả tìm kiếm Google Maps theo tên địa điểm, chưa phải bản đồ tọa độ riêng của hệ thống.
- Tạo QR sử dụng dịch vụ QR bên ngoài; cần có internet khi tạo.
- Google Apps Script/Google Sheets là phần tùy chọn, cần tự triển khai và kiểm tra trước khi bật.

TÍCH HỢP GOOGLE SHEETS (TÙY CHỌN)
1. Tạo hoặc mở Google Sheet dùng cho dự án.
2. Chọn Tiện ích mở rộng > Apps Script.
3. Thay nội dung Code.gs bằng file Code.gs trong gói.
4. Chạy setupEventsSheet() một lần và cấp quyền.
5. Chọn Triển khai > Lần triển khai mới > Ứng dụng web.
6. Thực thi với tư cách: Tôi; Ai có quyền truy cập: Bất kỳ ai (nếu chính sách tài khoản cho phép).
7. Triển khai và sao chép URL kết thúc bằng /exec.
8. Phần giao diện hiện tại chưa bật ghi sự kiện tự động; cần bổ sung URL vào cấu hình và kiểm thử CORS/POST trước khi dùng số liệu báo cáo. Không dùng số liệu demo làm kết quả thực nghiệm.

DỮ LIỆU
Các tên điểm đến và sản phẩm mẫu lấy từ nội dung nhật ký dự án đã cung cấp: Tràm Chim, Xẻo Quít, Làng hoa Sa Đéc, Đồng Sen Tháp Mười, hủ tiếu Sa Đéc, nem Lai Vung, sản phẩm từ sen, xoài Cao Lãnh. Cần kiểm chứng mô tả và bổ sung dữ liệu chính thức trước khi công bố.
