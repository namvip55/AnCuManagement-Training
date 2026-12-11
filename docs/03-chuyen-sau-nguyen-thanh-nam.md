# 03. Phần chấm riêng của Nguyễn Thành Nam (MSSV: 24810310230)

## 1. Vị trí 3 Form trực tiếp phụ trách trong Source Code
Tất cả nằm trong project `AnCuManagement.GUI\Forms\`:
1. `FormLogin.cs` — Màn hình Đăng nhập (xác thực 3 vai trò, khóa khi sai 5 lần liên tiếp).
2. `FormMain.cs` — Khung chính (ẩn/hiện Menu theo vai trò, mở màn hình đầu tiên phù hợp, nhúng các Form con vào vùng giữa, hiển thị thanh trạng thái dưới đáy).
3. `FormChangePassword.cs` — Hộp thoại Đổi mật khẩu (kiểm tra đúng mật khẩu cũ, mật khẩu mới >= 6 ký tự).

## 2. Cách phần của Nam lấy & ghi dữ liệu Database (Từ SQL Server lên Form)
1. **Bước 1 — Cấu hình & Mở kết nối SQL (`AnCuManagement.GUI\App.config` → `AnCuManagement.DAL\DbHelper.cs`)**:
   - `App.config` giữ chuỗi kết nối tới `.\MSSQLSERVER01`, database `QuanLyChungCuAnCu`.
   - `DbHelper.cs` (do Nam viết) đọc chuỗi đó trước; nếu sang máy khác tên SQL Server, nó tự dò lần lượt `.\MSSQLSERVER01`, `localhost`, `.\SQLEXPRESS`, `(local)`, `.`.
2. **Bước 2 — Tầng DAL gọi Stored Procedure bằng ADO.NET (`AnCuManagement.DAL\TaiKhoanDAL.cs`)**:
   - Dùng `SqlConnection`, `SqlCommand` (`CommandType.StoredProcedure`) và `SqlDataAdapter` đổ về `DataTable`:
     - `sp_DangNhap`: tìm tài khoản trong bảng `TaiKhoan` theo `TenDangNhap` hoặc `SoDienThoai`, lấy ra `HoTen`, `QuyenHan`, `MatKhauHash`, `SaltHash`, `IsActive`, `SoLanDangNhapSai`, `MaKhachThue`.
     - `sp_TangSoLanDangNhapSai` / `sp_ResetSoLanDangNhapSai`: cộng thêm 1 lần sai (đến lần thứ 5 tự đặt `IsActive = 0` khóa tài khoản) hoặc xóa số lần sai về 0 khi đăng nhập đúng.
     - `sp_DoiMatKhau`: ghi `MatKhauHash` và `SaltHash` mới xuống bảng `TaiKhoan`.
3. **Bước 3 — Tầng BLL kiểm tra & đóng gói đối tượng (`AnCuManagement.BLL\TaiKhoanBLL.cs` + `AnCuManagement.Common\PasswordHasher.cs`)**:
   - Kiểm tra tài khoản có bị khóa không, ghép `SaltHash` + mật khẩu vừa nhập rồi băm `SHA-256` để so khớp với `MatKhauHash`.
   - Nếu đúng, đóng gói dòng dữ liệu thành đối tượng `TaiKhoanDTO` đưa lên Form.
4. **Bước 4 — Đẩy lên 3 Form của Nam (`FormLogin.cs` → `FormMain.cs` → `FormChangePassword.cs`)**:
   - `FormLogin` truyền `TaiKhoanDTO` vào `FormMain`.
   - `FormMain` dựa vào `QuyenHan` để ẩn 3 menu của Khách thuê, hiện Họ tên & Vai trò ở thanh trạng thái dưới đáy, mở màn hình đầu tiên tương ứng và truyền tiếp thông tin người dùng xuống các Form con hoặc sang `FormChangePassword`.

## 3. Cách giải thích tự nhiên khi thầy cô chỉ vào màn hình của Nam
- **Chỉ vào ô User/Pass & nút Đăng nhập**: Kiểm tra đúng tài khoản & mật khẩu mã hóa SHA-256 + Salt; sai liên tiếp 5 lần sẽ tự khóa; đúng thì đưa thông tin vai trò sang màn hình chính.
- **Chỉ vào thanh Menu trên cùng**: Tùy vai trò mà ẩn bớt menu — Chủ nhà & Quản lý thấy đủ 8 menu, Khách thuê bị ẩn 3 menu (Quản lý phòng, Khách thuê, Báo cáo) để chỉ xem phần của mình.
- **Chỉ vào vùng trắng ở giữa khi chuyển menu**: Bấm menu nào thì đóng màn hình cũ và gắn màn hình mới gọn vào vùng giữa của cùng một cửa sổ chính.
- **Chỉ vào góc dưới đáy màn hình**: Luôn hiển thị Họ tên, Vai trò đang đăng nhập và Đồng hồ thời gian thực.
