# 02. Thao tác chuyên sâu theo 3 Chủ thể

## 1. Ma trận phân quyền trên `FormMain`
- **Chủ nhà (`ChuNha`) & Quản lý (`QuanLy`)**: Thấy toàn bộ 8 nhóm menu (`Hệ thống`, `Quản lý phòng`, `Quản lý khách thuê`, `Hợp đồng`, `Điện nước & Dịch vụ`, `Hóa đơn & Thanh toán`, `Yêu cầu & Thông báo`, `Báo cáo thống kê`). Riêng khung **gửi yêu cầu** và **đánh giá sao** của khách bị ẩn để không thao tác thay cư dân.
- **Khách thuê (`KhachThue`)**: Ẩn 3 menu quản trị (`Quản lý phòng`, `Quản lý khách thuê`, `Báo cáo thống kê`). Các màn hình còn lại tự động lọc theo `MaKhachThue` / `MaPhong` của chính người đăng nhập và ẩn các nút thêm/sửa/thanh lý/thu tiền.

## 2. Luồng tương tác liên thông giữa các chủ thể

### Luồng A: Chuẩn bị Phòng & Thiết bị (`Quản lý` / `Chủ nhà`)
1. `Quản lý phòng -> Danh mục phòng`: thêm/sửa phòng, đổi trạng thái (`Trống`, `Đang thuê`, `Sửa chữa`, `Đặt cọc`), đổi tab `Sơ đồ thẻ trực quan (Card Grid)` để chọn nhanh phòng.
2. `Quản lý phòng -> Thiết bị & Tiện nghi`: chọn phòng ở `cboPhong` để thêm/sửa/xóa tài sản bàn giao.

### Luồng B: Hồ sơ Cư dân & Hợp đồng (`Quản lý` <-> `Khách thuê`)
1. `Quản lý khách thuê -> Hồ sơ cư dân`: nhập CCCD 12 số + SĐT 10 số; tích `Tự động tạo tài khoản cư dân` để cấp tài khoản (User = SĐT hoặc CCCD, Pass = 6 số cuối CCCD).
2. `Hợp đồng -> Hợp đồng thuê nhà`:
   - `Quản lý` lập hợp đồng (chỉ cho phòng `Trống` hoặc `Đặt cọc`) -> `sp_ThemHopDong` tự gắn `MaPhong`, `LaChuHo = 1` cho khách và chuyển phòng sang `Đang thuê`.
   - Khi trả phòng, `Thanh lý hợp đồng` kiểm tra phòng không còn hóa đơn `ChuaThanhToan` hoặc `QuaHan` mới cho thanh lý.
   - `Khách thuê` mở mục này chỉ thấy hợp đồng của mình và dùng nút `Yêu cầu gia hạn / chấm dứt HĐ` để gửi yêu cầu sang Quản lý.

### Luồng C: Chốt Điện Nước -> Hóa Đơn -> Thu Tiền (`Quản lý` <-> `Khách thuê`)
1. `Điện nước & Dịch vụ -> Chỉ số điện nước`: `Quản lý` chọn phòng/tháng -> hệ thống tự nạp chỉ số cũ từ tháng trước -> nhập chỉ số mới (`>=` chỉ số cũ) -> `Lưu chốt chỉ số`.
2. `Hóa đơn & Thanh toán -> Hóa đơn & Thu tiền` (Tab 1): `Quản lý` bấm `Tự động lập hóa đơn` -> hệ thống cộng Tiền phòng (theo hợp đồng hiệu lực) + Tiền điện 6 bậc EVN + Tiền nước + Dịch vụ đang áp dụng (loại trừ gửi xe ô tô mặc định).
3. `Khách thuê` đăng nhập thấy ngay hóa đơn phòng mình ở màn hình mặc định và kiểm tra chi tiết từng khoản ở Tab 2.
4. `Quản lý` sang Tab 2 nhập số tiền thu (`<= Còn nợ`) -> `XÁC NHẬN THU TIỀN` (nếu tổng trả `>= Tổng tiền`, CSDL tự đổi trạng thái `Đã thanh toán`) -> `In phiếu thu tiền`.

### Luồng D: Báo hỏng, Đánh giá & Thông báo (`Khách thuê` <-> `Quản lý`)
1. `Khách thuê` gửi báo hỏng ở Tab 1 `FormYeuCauThongBao` (phòng tự khóa đúng phòng của khách).
2. `Quản lý` nhận danh sách, đổi trạng thái sang `Đang xử lý` hoặc `Hoàn thành` và ghi kết quả xử lý.
3. Khi trạng thái = `Hoàn thành`, nút `Gửi đánh giá` của `Khách thuê` mới mở khóa để chấm 1–5 sao.
4. Tab 2 `Bảng tin thông báo`: `Quản lý` đăng thông báo `Toàn tòa nhà` hoặc `Theo phòng`; `Khách thuê` chỉ thấy tin chung + tin riêng của phòng mình.
