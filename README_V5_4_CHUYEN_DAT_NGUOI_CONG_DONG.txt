ĐỒNG THÁP SỐ – V5.4 BỔ SUNG KỂ CHUYỆN VÀ CỘNG ĐỒNG

BẢN NÂNG CẤP NÀY GIỮ NGUYÊN CÁC TÍNH NĂNG V5.3 VÀ BỔ SUNG:
1. Chuyện đất và người: khung kể chuyện 4 nhịp (vùng đất/mùa vụ; con người/nghề; bí quyết/sản phẩm; trải nghiệm/kết nối) và 4 chủ đề liên kết trực tiếp tới hồ sơ DT001, DT003, SP003, SP004. Nội dung không giả lập nhân vật; phỏng vấn thật cần bổ sung sau.
2. Mùa vụ và sự kiện: bổ sung bộ lọc nhóm mùa (nước nổi, sen, hoa, trái cây, Tết, lễ hội) kết hợp tìm từ khóa; kết quả có trạng thái cần xác minh. Dữ liệu mùa chưa phải lịch cập nhật trực tiếp.
3. Đại sứ Đất Sen Hồng: biểu mẫu đóng góp câu chuyện/tư liệu; bản V5.4 lưu cục bộ trên trình duyệt để trình diễn quy trình, chưa gửi lên máy chủ và chưa đồng bộ nhiều thiết bị.
4. Đánh giá trải nghiệm: biểu mẫu ghi nhóm người dùng, nhiệm vụ, mức độ dễ sử dụng và góp ý; xuất CSV để tổng hợp thử nghiệm. Dữ liệu được lưu cục bộ trên trình duyệt.
5. Giữ nguyên QR tạo theo URL hồ sơ, đọc nội dung tự động, video tham khảo, trường audioUrl/vr360Url nếu hồ sơ được cấu hình, bản đồ và trạm dừng bản địa.

LƯU Ý QUAN TRỌNG TRƯỚC KHI BÁO CÁO:
- Chưa có kết nối máy chủ cho form cộng đồng/phản hồi. CSV chỉ xuất dữ liệu trên đúng trình duyệt đã nhập.
- Chưa tự tạo tour VR360. Chỉ hiển thị liên kết 360 khi trường vr360Url có URL thực.
- Chức năng audioUrl cần file âm thanh thực; nút nghe nội dung dùng giọng đọc tự động của trình duyệt.
- Ảnh minh họa vẫn cần thay bằng ảnh có nguồn và quyền sử dụng phù hợp.
- QR phải được quét thử trên điện thoại sau khi website đã cập nhật GitHub Pages; mã QR mở URL hiện tại kèm mã hồ sơ.
- Apps Script/Google Sheets vẫn giữ nguyên cấu hình hiện tại. Chỉ công bố quản trị nhiều giáo viên đã hoạt động sau khi triển khai Apps Script, cấp quyền và thử thêm/sửa/xóa thành công.

CÁCH CẬP NHẬT GITHUB PAGES:
1. Giải nén ZIP. Mở thư mục dong-thap-so-v5_2.
2. Sao lưu repository hiện tại.
3. Chép toàn bộ nội dung bên trong thư mục dong-thap-so-v5_2 vào thư mục gốc repository dong-thap-so, cho phép ghi đè index.html và các file cùng tên.
4. Commit và push lên nhánh đang dùng cho GitHub Pages (thường là main).
5. Chờ GitHub Pages cập nhật, mở website bằng Ctrl+F5.
6. Kiểm tra: Chuyện đất & người, lọc mùa vụ, gửi thử form Đại sứ, gửi thử đánh giá, xuất CSV, mở QR từ một hồ sơ.

Kiểm tra kỹ thuật đã thực hiện: node --check trên JavaScript nội tuyến; xác nhận dữ liệu nhúng có 20 địa điểm và 30 đặc sản. Chưa thể xác nhận tải ảnh, gọi API ngoài, GPS, Apps Script hay hành vi thực tế trên thiết bị của người dùng từ môi trường đóng gói này.
