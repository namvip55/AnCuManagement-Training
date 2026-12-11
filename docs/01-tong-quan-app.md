# 01. Tổng quan Phần mềm Quản lý Chung cư An Cư

## 1. Công dụng chính
Hệ thống **Quản lý Chung cư An Cư** là ứng dụng WinForms (.NET 10 / C#) kết nối SQL Server giúp số hóa toàn bộ nghiệp vụ vận hành chung cư:
- Quản lý danh mục tòa nhà, phòng (bảng + sơ đồ thẻ trực quan) và trang thiết bị bàn giao từng phòng.
- Quản lý hồ sơ cư dân (kiểm tra CCCD 12 số không trùng, SĐT 10 số, tối đa 1 chủ hộ/phòng, tự cấp tài khoản cư dân).
- Quản lý vòng đời hợp đồng thuê nhà (lập mới tự đổi trạng thái phòng, gia hạn, thanh lý chặn nợ, in hợp đồng PDF).
- Ghi chốt chỉ số điện nước hàng tháng, tính tiền điện **lũy tiến 6 bậc EVN** và nước **15.000 đ/m³**.
- Tự động lập hóa đơn tháng, thu tiền từng phần/toàn phần, cập nhật trạng thái tất toán và in phiếu thu PDF.
- Tiếp nhận phản ánh/báo hỏng 2 chiều giữa Khách thuê và Quản lý, đánh giá chất lượng 1–5 sao và bảng tin thông báo.
- Dashboard tổng quan (4 KPI, biểu đồ doanh thu 12 tháng) và xuất báo cáo Excel (`.xlsx` qua ClosedXML).

## 2. Kiến trúc 3 tầng & 5 Project trong Solution
```text
AnCuManagement.sln
├── AnCuManagement.GUI     # Form WinForms, UserControls, UiPolishHelper
├── AnCuManagement.BLL     # Nghiệp vụ, validate, tính EVN, kiểm tra điều kiện
├── AnCuManagement.DAL     # DbHelper, DbInitializer, gọi Stored Procedure ADO.NET
├── AnCuManagement.DTO     # 13 thực thể truyền dữ liệu giữa các tầng
└── AnCuManagement.Common  # AppConstants, PasswordHasher, ValidationHelper, FormatHelper, ExcelExportHelper
```

## 3. Tài khoản demo mặc định
| Vai trò | Tên đăng nhập | Mật khẩu | Màn hình mở đầu |
| :--- | :--- | :--- | :--- |
| Chủ chung cư (`ChuNha`) | `admin` | `admin123` | Dashboard & Báo cáo |
| Quản lý tòa nhà (`QuanLy`) | `quanly01` | `quanly123` | Danh mục phòng |
| Cư dân / Khách thuê (`KhachThue`) | `khachthue01` | `khach123` | Hóa đơn & Thu tiền |
