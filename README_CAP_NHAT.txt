ĐỒNG THÁP SỐ – BẢN MỞ RỘNG 20 ĐIỂM ĐẾN + 30 ĐẶC SẢN

CÀI ĐẶT GITHUB PAGES
1. Giải nén ZIP. Mở thư mục dong-thap-so-v4.
2. Sao lưu index.html đang có trong repository GitHub.
3. Upload index.html mới và toàn bộ thư mục assets, data lên thư mục gốc repository.
4. Không xóa các file backend/Google Apps Script/Google Sheets hiện có.
5. Commit changes, chờ GitHub Pages cập nhật rồi mở website.

NỘI DUNG
- 20 hồ sơ điểm đến có bài giới thiệu, câu chuyện, trải nghiệm, lưu ý, đặc sản gợi ý, bản đồ và nút video YouTube.
- 30 sản phẩm/đặc sản ban đầu.
- Tìm kiếm, lọc khu vực, lọc loại hình, trang chi tiết, tạo QR theo URL trang.
- Giao diện responsive, tông hồng sen và xanh sông nước.

LƯU Ý TƯ LIỆU
Ảnh hiện dùng là ảnh minh họa tham khảo từ Unsplash, không khẳng định là ảnh chụp tại đúng địa điểm. Video hiện là liên kết tìm kiếm YouTube theo tên điểm đến, chưa nhúng một video cụ thể để tránh gắn nhầm video hoặc vi phạm quyền sử dụng. Nội dung biên tập cần được đối chiếu với đơn vị quản lý trước khi công bố. Địa chỉ hành chính sau sáp nhập, tọa độ, giờ mở cửa, phí tham quan, liên hệ, tình trạng hoạt động và chứng nhận OCOP chưa được tự suy đoán.

CÁCH THAY ẢNH SAU NÀY
- Tạo thư mục assets/diem-den/ trong repository.
- Đặt ảnh theo mã: DT001.jpg, DT002.jpg ... DT020.jpg.
- Mở index.html hoặc data/dong-thap-so-data.json, tìm mã DT001 và thay giá trị photo bằng: assets/diem-den/DT001.jpg.
- Tên file không dấu, không khoảng trắng. Nên dùng JPG/WebP, chiều ngang khoảng 1200 px, dung lượng 200–500 KB.
- Ảnh phải do nhóm tự chụp, được cấp phép, hoặc có giấy phép cho phép tái sử dụng; ghi nguồn ảnh trong nội dung nếu cần.

CÁCH THAY VIDEO SAU NÀY
- Mỗi điểm có trường videoQuery trong dữ liệu.
- Nếu có video YouTube được phép nhúng, bổ sung videoId và thay nút tìm kiếm bằng iframe: https://www.youtube-nocookie.com/embed/VIDEO_ID.
- Không tải lại hoặc đăng lại video của người khác nếu chưa có quyền. Có thể dùng liên kết tới video gốc.

CHỈNH DỮ LIỆU
File data/dong-thap-so-data.json là bản dữ liệu riêng để tham khảo/chỉnh sửa. Trong bản hiện tại, dữ liệu trang được nhúng trực tiếp trong index.html để GitHub Pages chạy ngay, không cần API hoặc Google Sheets. Khi thay ảnh/video, chỉnh mảng DATA trong index.html (tìm const DATA=) hoặc yêu cầu ChatGPT đồng bộ JSON vào HTML.
