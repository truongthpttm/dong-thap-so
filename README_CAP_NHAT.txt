DONG THAP SO - GOI CAP NHAT V4.1

1. NOI DUNG BO SUNG
- 20 ho so diem den duoc giu nguyen.
- 30 san pham dac san da duoc bo sung ho so rieng: gioi thieu, cau chuyen/vung gan voi san pham, nguyen lieu va quy trinh o muc tong quan, goi y trai nghiem/thuong thuc, mua vu, san pham lien quan, video tham khao, ban do vung va QR ho so.
- Moi san pham co nut Xem ho so chi tiet va Ban do vung.
- QR san pham mo truc tiep ho so san pham tren website.
- Du lieu san pham nam trong data/dong-thap-so-data.json va cung duoc nhung trong index.html de GitHub Pages chay tinh.

2. LUU Y VE DO CHINH XAC
- Dia diem trong ho so san pham hien la vung/dia ban gan voi san pham, KHONG phai dia chi cua hang hay co so san xuat da xac minh. Nut Ban do vung mo ket qua tim kiem khu vuc tren Google Maps.
- Cac muc nhu keo dua, ruou trai cay, banh in, banh it la gai, sua sen, mat ong hoa nhan va mot so mon an dang o muc can khao sat them ve nguon goc/chu the tai Dong Thap moi.
- Khong tu dien ten co so, so dien thoai, gia ban, chung nhan OCOP hoac toa do cua hang khi chua co tai lieu xac nhan.
- Noi dung la ban bien tap nghien cuu ban dau, can phong van nha vuon/co so, doi chieu nhan san pham va co quan chuyen mon truoc khi cong bo chinh thuc.
- Anh trong website van la anh minh hoa tham khao, khong dam bao la anh dung san pham. Can thay bang anh tu chup/anh duoc phep su dung.
- Video la lien ket tim kiem YouTube theo ten san pham va dia ban, chua phai video da duoc kiem duyet.

3. CAP NHAT DU LIEU
- Sua data/dong-thap-so-data.json thi can dong bo cung du lieu vao DATA trong index.html; hien website chay tu du lieu nhung trong index.html, chua tu dong nap file JSON.
- Moi san pham co cac truong: summary, story, production, experience, locationDetail, season, relatedProducts, sourceNote, map, videoQuery, sourceLinks.
- Khi co co so xac minh, bo sung them ten chu the, dia chi, toa do, website/so lien he, ma so vung trong va chung nhan (neu co), kem nguon tai lieu.

4. DANG LEN GITHUB PAGES
- Sao luu index.html hien tai tren GitHub truoc khi ghi de.
- Tai len index.html, thu muc assets, thu muc data va README_CAP_NHAT.txt vao thu muc goc repository.
- Khong xoa cac tep Apps Script, Google Sheets, backend hoac tep quan tri khac dang co.
- Commit changes va doi GitHub Pages cap nhat.


PHIEN BAN V4.2 - KHOI PHUC BAN DO SO VA THONG KE
- Them muc Ban do so tren thanh dieu huong.
- Ban do co khung Google Maps, o tim kiem va danh sach 20 diem den + 30 san pham.
- Them muc Thong ke: tong so diem den, san pham, khong gian dia ban, nhom noi dung va bieu do phan bo.
- Cac vi tri tren ban do la ket qua tim kiem theo ten/dia ban; chua thay the toa do va dia chi co so da xac minh.


PHIEN BAN V4.3 - BAN DO TUONG TAC, GOI Y DICH VU GAN DIEM DEN, BO LOC VA QR
- Ban do dung Leaflet/OpenStreetMap; khi chon mot ho so, website thu dinh vi ten dia danh bang Nominatim.
- Nut Tim gan day truy van Overpass de tim nha hang, quan ca phe, do an nhanh va mot so loai cua hang thuc pham trong ban kinh 2/5/10/20 km; sap xep theo khoang cach duong chim bay.
- Du lieu quan an/co so la du lieu cong dong OpenStreetMap, khong phai danh sach da du an xac minh; co the thieu, sai hoac dich vu cong cong tam thoi gioi han. Can goi xac minh truoc khi dua vao danh sach chinh thuc.
- Bo loc diem den: loai hinh, dia ban Dong Thap cu/Tien Giang cu, va dia danh/huyen-thanh pho duoc ghi trong ho so. Bo loc san pham: nhom san pham, dia ban va dia danh tham chieu. Ten dia ban can duoc nhom chuan hoa theo don vi hanh chinh hien hanh.
- QR tu dong tao khi mo ho so diem den/san pham; co nut tai PNG. QR dan den URL trang chi tiet voi ma #DTxxx / #SPxxx. Can publish website tren GitHub Pages truoc khi in QR.
- Khong co Google Places API key; khong tu dong lay duoc danh sach cua hang chinh thuc co danh gia/so dien thoai. Muon co danh sach chinh xac, nhom can xac minh va them du lieu co so vao danh muc rieng.
- Ban do va tim gan day can ket noi internet va cho phep tai thu vien Leaflet, OpenStreetMap.


CAP NHAT V4.5 - TIM KIEM DIA DIEM TU NHAP
- Ban do so khong con bat buoc chon mot san pham/diem den co san.
- Nguoi dung tu nhap dia diem/khu vuc lam moc va tu nhap loai dia diem muon tim.
- Ho tro tu khoa pho bien: quan ca phe, quan nuoc/tra sua, nha hang/quan an, khach san/nha nghi, cua hang dac san, diem tham quan/di tich; tu khoa khac se thu tim theo ten tren OpenStreetMap va co lien ket tim tiep tren Google Maps.
- Chon ban kinh 2/5/10/20 km; ket qua duoc sap xep theo khoang cach duong chim bay.
- Du lieu phu thuoc OpenStreetMap va Nominatim, co the thieu; can kiem tra truoc khi su dung.

CAP NHAT V4.6 - DINH VI VI TRI HIEN TAI
- Khu vuc tim kiem co the nhap ten dia danh thu cong hoac bam nut "Dung vi tri hien tai cua toi".
- Trinh duyet se hien hop thoai xin quyen truy cap vi tri; chi lay toa do sau khi nguoi dung dong y.
- Can mo website qua HTTPS (GitHub Pages dap ung) va bat Location/GPS tren thiet bi.
- Neu tu choi quyen, khong co GPS hoac dinh vi that bai, nguoi dung van co the nhap dia danh thu cong.
- Toa do chi duoc dung trong phien trang hien tai de tim dia diem gan do; khong gui vao ho so hay luu thanh dia chi ca nhan.


CAP NHAT LOGO V4.7
- Logo header va favicon da duoc thay bang logo moi do nhom cung cap.
- File logo: assets/logo-dong-thap-so.png
- Neu muon thay logo sau nay, giu nguyen ten file va upload de ghi de.
