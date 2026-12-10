DONG THAP SO V5 - TRAM DUNG BAN DIA
==================================

BAN V5 KE THUA V4.7
- Giu logo moi, giao dien, 20 ho so diem den, 30 ho so dac san.
- Giu ban do so, tim kiem tu nhap, dinh vi GPS, bo loc va thong ke.
- Them phan he Tram dung ban dia: Geo-Pairing, goi y dac san theo dia ban va tao lich trinh tham khao theo thoi luong/so thich.

CAC CHUC NANG MOI
1. Chon mot trong 20 diem den hoac dung GPS lam diem xuat phat.
2. Chon nua ngay/mot ngay, so thich va ban kinh 3/5/10/20 km.
3. He thong tim quan an, cafe, cua hang thuc pham, tiem banh, diem tham quan... tu OpenStreetMap Overpass.
4. Sap xep theo khoang cach Haversine (duong chim bay), hien thi vi tri va link mo Google Maps.
5. Goi y dac san theo dia ban tham chieu trong ho so hien co.
6. Tao chuoi lich trinh tham khao va link cung duong Google Maps.
7. Ho so diem den/san pham co QR dinh danh va nut tai PNG tu thu vien QR hien co.

LUU Y DU LIEU VA DO CHINH XAC
- Cac co so dich vu la du lieu cong dong OpenStreetMap, co the thieu, cu hoac sai. Khong dong nghia voi co so da duoc du an tham dinh.
- Khoang cach hien thi la duong chim bay, KHONG phai khoang cach duong bo hay thoi gian di chuyen.
- Google Maps duoc mo de nguoi dung xem tuyen va thoi gian theo dieu kien giao thong; website khong tu tinh/khong cam ket so phut di chuyen.
- Goi y dac san theo dia ban chi la goi y vung. Chua co toa do cua hang/xuong san xuat neu chua duoc nhom xac minh.
- Anh hien co la anh minh hoa; video la lien ket tim kiem YouTube. Thay bang tu lieu co quyen su dung truoc khi cong bo/cham thi.
- GPS chi duoc goi khi nguoi dung bam nut va cap quyen trinh duyet. Website khong luu toa do GPS vao ho so.
- Cac dich vu ban do/QR can ket noi Internet.

CAU TRUC
- index.html: giao dien va ma JavaScript chay tren GitHub Pages.
- data/dong-thap-so-data.json: ban du lieu JSON tham khao/chinh sua; ban frontend hien tai van dung DATA nhung truc tiep trong index.html. Neu sua JSON rieng, giao dien se chua tu thay doi.
- assets/: logo va banner.

CAP NHAT GITHUB PAGES
1. Sao luu index.html hien tai tren GitHub.
2. Giai nen ZIP nay.
3. Trong repository truongthpttm/dong-thap-so, upload index.html, thu muc assets va data vao thu muc goc (root).
4. Cho phep ghi de index.html va cac file trung ten. Khong xoa file Apps Script, cau hinh hoac tai nguyen khac neu chua ro chuc nang.
5. Commit changes va doi GitHub Pages cap nhat.
6. Mo website va Ctrl+F5 de tai lai bo nho dem.

DE XUAT DU LIEU CHUAN HOA CHO GIAI DOAN TIEP THEO
Moi co so/diem dung nen co cac truong:
- id, ten_co_so, loai_hinh, dia_chi_day_du
- lat, lon (toa do da xac minh)
- source_url, verified_at, verification_status
- phone, opening_hours, price_range (chi them khi co nguon xac thuc)
Moi san pham nen lien ket product_id voi facility_id; khong gan toa do cua mot xa/huyen lam toa do cua cua hang.

PHIEN BAN: V5 - TRAM DUNG BAN DIA
