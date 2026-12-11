DONG THAP SO - PHIEN BAN V5.3
Nang cap tren nen V5.2, giu lai cac phan he va du lieu cu.

1. CAC CHUC NANG DUOC BO SUNG
- Them muc "Dong Thap qua mua vu va su kien" tren menu.
- Tim kiem theo mua vu/thoi diem tren 20 ho so dia diem va 30 ho so dac san, su dung noi dung truong best/season hien co; khong tu tao mua vu moi.
- Hien thi 3 vi du su kien/mua hoa duoc neu trong bao cao: Le gio Truong Dinh (20/8), Le hoi Go Thap (thang 11 am lich), Lang hoa Sa Dec (dip Tet). Moi muc co canh bao phai xac nhan lich hang nam.
- Them chuc nang doc noi dung ho so bang giong doc tu dong Tieng Viet cua trinh duyet (khong phai ban thu am giong mien Tay).
- Ho tro truong tuy chon de quan tri bo sung media cho tung ho so: gallery (mang URL anh), audioUrl (URL tep am thanh), videoUrl (URL video da chon), vr360Url (URL tour 360). Neu chua co cac truong nay, website van dung anh va lien ket tim video nhu cu.
- Giữ nguyên Google Sheets/Apps Script CRUD, phan quyen, ban do, tim gan day, GPS, tram dung ban dia, thong ke va QR.

2. DOI CHIEU BAO CAO KHKT
- Tap trung hoa va chuan hoa du lieu: tiep tuc dung DATA va Catalog/Google Sheets nhu V5.2.
- Ke chuyen da phuong tien: ho so da co cac truong tong quan/cau chuyen/trai nghiem; V5.3 them doc noi dung va ho tro URL audio/video/anh/VR360 de quan tri dien day khi co tu lieu.
- Ban do theo mua va thoi diem: them muc tim kiem theo thong tin mua vu dang co; cac su kien trong bao cao duoc hien thi nhu vi du can xac minh lich hang nam.
- QR: giu nguyen QR ho so dia diem va dac san.
- Cong dong/dai su: chua tu dong hoa gui bai/kiem duyet/diem thuong trong V5.3; can xay dung backend va quy trinh kiem duyet rieng truoc khi mo cong dong.

3. THEM MEDIA CHO HO SO TRONG GOOGLE SHEETS/ADMIN
Mo ho so trong trang quan tri, bo sung cac truong sau neu co tu lieu that:
- gallery: mang JSON cac URL anh, vi du ["https://.../anh-1.jpg","https://.../anh-2.jpg"]
- audioUrl: URL tep MP3/M4A cong khai
- videoUrl: URL video YouTube/nguon video da duoc chon va kiem duyet
- vr360Url: URL tour/anh 360 tu nen tang ho tro
Luu y: URL phai truy cap cong khai. Chi su dung anh/video/audio duoc nhom tu quay, tu tao hoac duoc phep su dung. Khong gan noi dung 360 neu chua co tu lieu 360 that.

4. CAC NOI DUNG CHUA DUOC COI LA HOAN THANH
- Chua co ban thu am thuyet minh chinh thuc; doc tu dong la giai phap tam thoi.
- Chua co bo anh/video that dong bo cho ca 50 ho so; can bo sung va xac minh nguon/quyen su dung.
- Chua co tour VR360 neu chua dien vr360Url.
- Chua co cong dong gui bai/anh va quy trinh duyet; khong nen nhan la da hoat dong.
- Lich su kien la vi du tu bao cao, can doi chieu thong bao chinh thuc tung nam.
- Thong tin chu the san xuat, dia chi ban, gia, OCOP, so lien he chi cong bo sau khi xac minh.

5. KIEM TRA KY THUAT
- Da kiem tra cu phap JavaScript bang node --check.
- Website van la trang tinh GitHub Pages; API Apps Script van can duoc cau hinh bang URL /exec da deploy trong hai hang DONG_THAP_SO_API va DONG_THAP_SO_ADMIN_URL neu chua dien.
- Khong tu dong thay doi du an Apps Script dang chay tren tai khoan Google cua nhom.

6. CAP NHAT GITHUB PAGES
- Sao luu repository hien tai.
- Giai nen ZIP, tai len noi dung ben trong thu muc dong-thap-so-v5_2 vao thu muc goc repository (index.html, assets/, data/, apps-script/, cac README).
- Giu lai cac file khac cua repository neu khong co trong goi nay; khong xoa cau hinh GitHub Pages.
- Commit changes, cho GitHub Pages cap nhat, sau do mo trang va Ctrl+F5.


CAP NHAT BANNER (V5.3 - 11/12/2026)
- Banner trang chu da duoc thay bang anh toan canh thanh pho moi, chi giu logo Dong Thap So o goc phai.
- Da bo lop chu chen len tren anh banner; tieu de va mo ta duoc dua xuong ben duoi banner.
- Anh banner nam tai assets/banner-trang-chu.png va assets/banner-dong-thap-so.png.
