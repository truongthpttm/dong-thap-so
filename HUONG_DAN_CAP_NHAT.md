# HƯỚNG DẪN CẬP NHẬT ĐỒNG THÁP SỐ V3

## Cách cập nhật ít thao tác nhất
1. Tải file ZIP.
2. Giải nén.
3. Mở https://github.com/truongthpttm/dong-thap-so
4. Chọn **Add file → Upload files**.
5. Kéo thả toàn bộ nội dung trong thư mục `dong-thap-so-v3` vào GitHub (không kéo riêng thư mục cha).
6. Chọn **Commit changes**.
7. Đợi GitHub Pages cập nhật rồi mở https://truongthpttm.github.io/dong-thap-so/

## Rất quan trọng trước khi thay thế
Đây là bộ giao diện V3 mới được chuẩn bị dựa trên các yêu cầu và chức năng dự án đã mô tả. Phiên làm việc này chưa có quyền đọc trực tiếp toàn bộ repository hiện tại, vì vậy:
- Tải bản sao repository cũ trước khi thay thế.
- Không xóa các file backend, dữ liệu hoặc cấu hình cũ nếu chưa xác định chúng không còn dùng.
- Nếu GitHub báo trùng file, chỉ thay thế `index.html` và thêm thư mục `assets` sau khi đã sao lưu file cũ.

## Nội dung đã có
- Trang chủ, giới thiệu, du lịch, đặc sản–OCOP, bản đồ, văn hóa, liên hệ.
- Tìm kiếm và lọc danh mục.
- Mở Google Maps theo tên địa điểm.
- Tạo QR cho đường dẫn trang danh mục.
- Responsive cho điện thoại và máy tính.

## Nội dung cần bổ sung/kiểm chứng
- Ảnh thực tế có quyền sử dụng.
- Địa chỉ, tọa độ, số điện thoại, giờ mở cửa, giá tham khảo.
- Danh sách cơ sở đặc sản và trạng thái OCOP còn hiệu lực.
- Dữ liệu Google Sheets và URL Apps Script chính thức.

## Apps Script
File `Code.gs` có hàm tự tạo tab `Events` nếu chưa có, khắc phục lỗi thiếu tab. Hãy triển khai và kiểm thử riêng trước khi kết nối vào website. Gói hiện tại chưa tự động gửi thống kê từ giao diện để tránh báo cáo sai khi endpoint chưa được xác minh.

## Thay ảnh minh họa bằng ảnh do nhóm tải lên
1. Tải ảnh vào thư mục `assets` (ví dụ: `tram-chim.jpg`).
2. Trong `index.html`, tìm mảng `places` hoặc `foods`.
3. Thay `image:commonsImage("...")` bằng `image:"assets/tram-chim.jpg"`.
4. Với ảnh ở trang Văn hóa, thay URL trong thẻ `<img src="...">` bằng đường dẫn `assets/ten-anh.jpg`.
5. Commit thay đổi lên GitHub Pages.
6. Xem `NGUON_ANH_VA_GHI_CONG.txt` để biết nguồn ảnh hiện tại.
