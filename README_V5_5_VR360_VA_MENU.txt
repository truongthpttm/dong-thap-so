DONG THAP SO – V5.5
===================

CAC DIEM MOI
1. Lam gon thanh dieu huong chinh thanh cac nhom:
   - Trang chu
   - Kham pha: 20 diem den, 30 dac san, Mua vu & su kien, Chuyen dat & nguoi
   - Trai nghiem: Ban do so, Tram dung ban dia, Khong gian VR360
   - Cong dong: Dai su Dat Sen Hong, Thong ke & danh gia
   - Gioi thieu va Quan tri (Quan tri chi hien khi da cau hinh URL Apps Script)
2. Menu desktop dung cac nhom mo rong; menu dien thoai dung nut Danh muc va danh sach thu gon.
3. Them phan VR360 rieng tren trang chu tai #vr360.
4. Moi ho so dia diem va dac san deu co muc "Trai nghiem khong gian 360°". Khi chua co duong dan, website hien thong bao dang cap nhat; khi co URL HTTPS, website hien khung iframe va nut mo tour o tab moi.
5. Danh sach VR360 tu dong liet ke cac ho so co truong vr360Url hop le. Du lieu dong bo tu Apps Script cung duoc cap nhat lai danh sach nay.

CAP NHAT TU LIEU VR360
- Mo trang Quan tri, chon ho so dia diem/san pham. Truong "Duong dan tour VR360 (HTTPS)" da duoc bo sung; dan URL tour vao day va bam Luu thay doi.
- Truong nay duoc hien thi cho ca ho so cu va ho so moi. Cac truong videoUrl va audioUrl cung duoc bo sung de quan tri tuong tu.
- Neu quan tri bang Google Sheets truc tiep, them truong vr360Url vao data_json cua ho so; khong can tao cot moi trong sheet Catalog.
- Chi dung duong dan tour/panorama HTTPS co quyen nhung (embed) tren website.
- Mot so nha cung cap chan hien thi iframe tu website khac. Neu gap truong hop nay, nut "Mo tour 360° o tab moi" van duoc hien thi de nguoi xem mo truc tiep.
- Khong dien URL mau hoac tour gia. Hien tai chua co tour VR360 thuc te duoc gan.

CAP NHAT LEN GITHUB PAGES
1. Giai nen ZIP.
2. Mo thu muc dong-thap-so-v5_2.
3. Upload cac tep va thu muc ben trong vao repository dong-thap-so, ghi de tep cu khi GitHub hoi.
4. Commit changes.
5. Mo https://truongthpttm.github.io/dong-thap-so/ va nhan Ctrl + F5.

KIEM TRA SAU KHI CAP NHAT
- Thu menu tren may tinh: Kham pha, Trai nghiem, Cong dong.
- Thu nut Danh muc tren dien thoai va chon mot muc con.
- Chon mot ho so dia diem va mot ho so dac san; kiem tra muc VR360 dang cap nhat.
- Khi da them URL VR360 that, kiem tra khung xem, nut mo tab moi va danh sach o muc #vr360.

GHI CHU
- Da kiem tra cu phap JavaScript inline bang node --check va kiem tra cau truc ZIP.
- Chua the xac nhan giao dien tren website cong khai vi ban V5.5 chua duoc upload/deploy len GitHub Pages.
- Cac chuc nang cu duoc giu lai; thay doi tap trung vao dieu huong va phan VR360.
