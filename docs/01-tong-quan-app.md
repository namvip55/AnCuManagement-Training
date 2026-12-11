# 01. Tổng quan nhanh & Vị trí 12 Form trong Source Code

## 1. Phần mềm dùng để làm gì?
Quản lý trọn vẹn tòa chung cư trên cùng 1 CSDL SQL Server (`QuanLyChungCuAnCu`) cho 3 đối tượng:
- **Chủ chung cư (`admin / admin123`)**: Vào thẳng **Dashboard & Báo cáo**, thấy đủ 8 menu, xem doanh thu, tỷ lệ lấp đầy, công nợ, xuất Excel.
- **Quản lý tòa nhà (`quanly01 / quanly123`)**: Vào thẳng **Danh mục phòng**, thấy đủ 8 menu, thực hiện toàn bộ nghiệp vụ hàng ngày (phòng, thiết bị, khách thuê, hợp đồng, điện nước, hóa đơn, thu tiền, xử lý báo hỏng, đăng thông báo).
- **Cư dân / Khách thuê (`khachthue01 / khach123`)**: Vào thẳng **Hóa đơn & Thu tiền** của riêng phòng mình, chỉ thấy **5 menu** (ẩn 3 menu: Quản lý phòng, Quản lý khách thuê, Báo cáo thống kê).

## 2. Bản đồ vị trí 12 Form trong Visual Studio (`AnCuManagement.GUI\Forms\`)
| Menu / Màn hình | File Form trong Source Code | Phụ trách |
| :--- | :--- | :--- |
| Màn hình Đăng nhập | `AnCuManagement.GUI\Forms\FormLogin.cs` | Nguyễn Thành Nam |
| Khung chính (Menu + Thanh trạng thái) | `AnCuManagement.GUI\Forms\FormMain.cs` | Nguyễn Thành Nam |
| Hệ thống → Đổi mật khẩu | `AnCuManagement.GUI\Forms\FormChangePassword.cs` | Nguyễn Thành Nam |
| Quản lý phòng → Danh mục phòng | `AnCuManagement.GUI\Forms\FormPhong.cs` | Phan Công Thành Đạt |
| Quản lý phòng → Thiết bị & Tiện nghi | `AnCuManagement.GUI\Forms\FormThietBiPhong.cs` | Phan Công Thành Đạt |
| Quản lý khách thuê → Hồ sơ cư dân | `AnCuManagement.GUI\Forms\FormKhachThue.cs` | Phan Công Thành Đạt |
| Hợp đồng → Hợp đồng thuê nhà | `AnCuManagement.GUI\Forms\FormHopDong.cs` | Lê Ngọc Quyền |
| Điện nước & Dịch vụ → Chỉ số điện nước | `AnCuManagement.GUI\Forms\FormChiSoDienNuoc.cs` | Lê Ngọc Quyền |
| Điện nước & Dịch vụ → Bảng giá dịch vụ | `AnCuManagement.GUI\Forms\FormDichVu.cs` | Lê Ngọc Quyền |
| Hóa đơn & Thanh toán → Hóa đơn & Thu tiền | `AnCuManagement.GUI\Forms\FormHoaDonThanhToan.cs` | Nguyễn Văn Tiến |
| Yêu cầu & Thông báo → Báo hỏng & Thông báo | `AnCuManagement.GUI\Forms\FormYeuCauThongBao.cs` | Nguyễn Văn Tiến |
| Báo cáo thống kê → Dashboard & Báo cáo | `AnCuManagement.GUI\Forms\FormBaoCaoThongKe.cs` | Nguyễn Văn Tiến |
