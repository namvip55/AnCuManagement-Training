# 02. Quản lý thao tác gì ↔ Hệ thống xử lý & Khách thấy gì?

1. **Đăng nhập & Đổi mật khẩu (`FormLogin`, `FormMain`, `FormChangePassword`)**:
   - Sai mật khẩu **5 lần liên tiếp** → tự khóa tài khoản. Đúng → mở giao diện theo đúng vai trò.
2. **Quản lý Phòng & Thiết bị (`FormPhong`, `FormThietBiPhong`)**:
   - Thêm/sửa phòng, đổi trạng thái (`Trống / Đang thuê / Sửa chữa / Đặt cọc`), đổi tab Sơ đồ thẻ, gắn thiết bị từng phòng.
   - Khách thuê **không thấy** 2 màn hình này.
3. **Thêm Khách thuê (`FormKhachThue`)**:
   - Nhập CCCD 12 số (không trùng), SĐT 10 số; tối đa **1 Chủ hộ/phòng**.
   - Tích `Tự động tạo tài khoản cư dân` → khách có ngay tài khoản đăng nhập (**User = SĐT/CCCD, Pass = 6 số cuối CCCD**).
4. **Hợp đồng thuê ↔ Yêu cầu của Khách (`FormHopDong`)**:
   - Quản lý lập HĐ (chỉ phòng `Trống / Đặt cọc`) → phòng tự chuyển **Đang thuê**, khách được gắn vào phòng.
   - Thanh lý HĐ bị chặn nếu phòng còn hóa đơn chưa trả; sạch nợ mới trả phòng về `Trống`.
   - Khách thuê chỉ thấy HĐ của mình, bấm nút `Yêu cầu gia hạn / chấm dứt HĐ` để gửi sang Ban Quản lý, hoặc in PDF.
5. **Chỉ số Điện Nước & Dịch vụ (`FormChiSoDienNuoc`, `FormDichVu`)**:
   - Quản lý chốt số (tự lấy số cũ tháng trước, chặn số mới < số cũ, tính điện 6 bậc EVN & nước 15.000đ/m³).
   - Khách thuê **chỉ xem** chỉ số riêng phòng mình & biểu giá công khai.
6. **Hóa đơn & Thu tiền (`FormHoaDonThanhToan`)**:
   - Quản lý bấm `Tự động lập hóa đơn` (bắt buộc đã chốt điện nước kỳ đó) → gom Tiền phòng + Điện + Nước + Dịch vụ.
   - Thu đủ tiền → trạng thái tự đổi **Đã thanh toán**.
   - Khách thuê vừa đăng nhập là thấy hóa đơn mới ngay, bấm sang Tab 2 soi chi tiết & in biên nhận PDF.
7. **Báo hỏng ↔ Xử lý ↔ Đánh giá & Thông báo (`FormYeuCauThongBao`)**:
   - Khách gửi báo hỏng → Quản lý đổi `Đang xử lý / Hoàn thành` + ghi kết quả → chỉ khi **Hoàn thành**, nút `Gửi đánh giá` (1–5 sao) của khách mới mở khóa.
   - Thông báo: Quản lý đăng `Toàn tòa nhà` hoặc `Theo phòng`; khách chỉ nhận tin chung + tin phòng mình.
8. **Dashboard & Xuất Excel (`FormBaoCaoThongKe`)**:
   - Chủ nhà / Quản lý xem 4 KPI, biểu đồ 12 tháng, báo cáo doanh thu / công nợ và xuất file `.xlsx`. Khách thuê bị ẩn màn hình này.
