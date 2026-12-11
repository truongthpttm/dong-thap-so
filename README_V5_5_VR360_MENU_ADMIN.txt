ĐỒNG THÁP SỐ – V5.5 | VR360 & MENU ĐIỀU HƯỚNG

NÂNG CẤP GIAO DIỆN
- Thêm mục “Trải nghiệm 360°” trên menu chính và một khu vực thư viện VR360 riêng.
- Menu được làm gọn theo dạng chip, có thể cuộn ngang trên desktop; trên điện thoại dùng nút Menu và danh sách dọc.
- Giữ nguyên các mục và chức năng cũ: điểm đến, đặc sản, mùa vụ, chuyện đất & người, cộng đồng, trạm dừng, bản đồ, thống kê, giới thiệu và quản trị.

VR360 TRÊN WEBSITE
- Khu vực #vr360 liệt kê các hồ sơ đã được cấu hình vr360Url.
- Từng hồ sơ địa điểm/đặc sản có khung “Trải nghiệm không gian 360°”. Nếu chưa có URL, website hiển thị trạng thái đang cập nhật; không dựng tour giả.
- Khi có URL HTTPS, website thử hiển thị trong iframe và cung cấp liên kết mở ở cửa sổ mới. Một số nhà cung cấp có thể chặn nhúng; khi đó người xem vẫn có thể mở URL bên ngoài.

CẤU HÌNH TRONG TRANG QUẢN TRỊ
1. Mở trang Quản trị từ menu (sau khi đã cấu hình DONG_THAP_SO_ADMIN_URL).
2. Chọn Địa điểm hoặc Sản phẩm.
3. Chọn hồ sơ cần cập nhật.
4. Tại các trường cuối biểu mẫu, điền:
   - Đường dẫn trải nghiệm VR360: URL HTTPS dạng embed/trình xem panorama do nhà cung cấp cung cấp.
   - Tên không gian VR360: tên ngắn để quản trị, ví dụ “Toàn cảnh vườn sen”.
   - Nguồn tư liệu VR360 / quyền sử dụng: ghi nguồn và tình trạng được phép sử dụng.
5. Nhấn “Lưu thay đổi”. Dữ liệu lưu trong trường data_json của sheet Catalog; không cần thêm cột mới.
6. Sau khi dữ liệu công khai được đồng bộ từ Apps Script, thư viện VR360 trên website sẽ tự cập nhật.

LƯU Ý KỸ THUẬT
- Ưu tiên URL nhúng (embed) chính thức; link chia sẻ thông thường có thể không chạy trong iframe.
- Chỉ nhập tư liệu do nhóm tự tạo, chủ thể cung cấp hoặc đã có quyền sử dụng.
- Đường dẫn phải dùng HTTPS. Không nhập mã HTML/iframe; chỉ nhập URL.
- Không cần thay đổi cấu trúc Google Sheets hoặc chạy lại setup() chỉ để thêm VR360.
- Nếu đang dùng Apps Script phiên bản cũ, cần cập nhật file Admin.html trong Apps Script project rồi Deploy > Manage deployments > Edit > New version.
- Frontend GitHub Pages: tải nội dung bên trong thư mục dong-thap-so-v5_2 lên repository, commit/push; sau đó tải lại trang bằng Ctrl+F5.

KIỂM TRA
- Đã rà soát sự hiện diện của mục VR360, hàm hiển thị trong hồ sơ và trường quản trị.
- Cần kiểm tra thực tế sau khi triển khai Apps Script/GitHub Pages bằng một URL VR360 hợp lệ; hiện chưa có URL tư liệu thật nên chưa thể xác nhận iframe của nhà cung cấp cụ thể.
