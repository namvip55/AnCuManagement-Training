# 03. Chuyên sâu phần việc của Nguyễn Thành Nam (MSSV: 24810310230)

## 1. Phạm vi đảm nhận
- **Vai trò**: Nhóm trưởng — thiết lập bộ khung kiến trúc 3 tầng, hạ tầng kết nối CSDL, bảo mật mật khẩu và toàn bộ phân hệ **UC1: Đăng nhập, Phân quyền 3 tác nhân & Đổi mật khẩu**.
- **Các file chính do Nguyễn Thành Nam phụ trách**:
  1. [FormLogin.cs](../../QuanLyChungCuAnCu/AnCuManagement.GUI/Forms/FormLogin.cs)
  2. [FormMain.cs](../../QuanLyChungCuAnCu/AnCuManagement.GUI/Forms/FormMain.cs)
  3. [FormChangePassword.cs](../../QuanLyChungCuAnCu/AnCuManagement.GUI/Forms/FormChangePassword.cs)
  4. [TaiKhoanBLL.cs](../../QuanLyChungCuAnCu/AnCuManagement.BLL/TaiKhoanBLL.cs)
  5. [TaiKhoanDAL.cs](../../QuanLyChungCuAnCu/AnCuManagement.DAL/TaiKhoanDAL.cs)
  6. [DbHelper.cs](../../QuanLyChungCuAnCu/AnCuManagement.DAL/DbHelper.cs) & [PasswordHasher.cs](../../QuanLyChungCuAnCu/AnCuManagement.Common/PasswordHasher.cs) & [AppConstants.cs](../../QuanLyChungCuAnCu/AnCuManagement.Common/AppConstants.cs)

## 2. Cơ chế kỹ thuật cốt lõi trong từng file

### A. `DbHelper.cs` — Tự dò SQL Server & Gọi Stored Procedure an toàn
- Tự kiểm tra `App.config` trước, nếu chưa hợp lệ sẽ tự thử lần lượt 5 instance: `.\MSSQLSERVER01`, `localhost`, `.\SQLEXPRESS`, `(local)`, `.` với `Connect Timeout=2`.
- Toàn bộ truy vấn đi qua `ExecuteQuery`, `ExecuteNonQuery`, `ExecuteScalar` dùng `CommandType.StoredProcedure` + `SqlParameter[]` để chống SQL Injection.

### B. `PasswordHasher.cs` & `TaiKhoanBLL.cs` — Bảo mật & Khóa 5 lần sai
- Mỗi tài khoản có chuỗi `Salt` ngẫu nhiên 16 byte (`RandomNumberGenerator`) mã hóa Base64.
- Mật khẩu lưu dạng `SHA256(salt + password)` (Base64). Không lưu mật khẩu thô.
- Khi đăng nhập sai: `TaiKhoanBLL.DangNhap` gọi `_taiKhoanDAL.TangSoLanDangNhapSai(maTK)`. Nếu `SoLanDangNhapSai >= 5` (`AppConstants.MAX_LOGIN_ATTEMPTS`) hoặc `IsActive == false`, hệ thống chặn đăng nhập. Khi đúng, gọi `ResetSoLanDangNhapSai(maTK)`.
- Khi đổi mật khẩu (`DoiMatKhau`): kiểm tra độ dài `>= 6`, khớp xác nhận, xác thực đúng mật khẩu cũ rồi **sinh Salt mới hoàn toàn**.

### C. `FormLogin.cs` — Chu kỳ sống Đăng nhập / Đăng xuất
- Vừa khởi tạo FormLogin đã gọi `_taiKhoanBLL.KiemTraVaChuanHoaFont()`.
- Khi đăng nhập thành công: `this.Hide()` -> `using (var formMain = new FormMain(taiKhoan)) { formMain.ShowDialog(); }`.
- Khi người dùng bấm Đăng xuất trong `FormMain` (`this.Close()`), luồng quay lại ngay sau `ShowDialog()` để xóa sạch `txtMatKhau` và `this.Show()` lại `FormLogin`.

### D. `FormMain.cs` — Phân quyền Menu & Nhúng Form con (`OpenChildForm`)
- `PhanQuyenMenu()`: Ẩn 3 mục `mnuQuanLyPhong`, `mnuQuanLyKhach`, `mnuBaoCaoThongKe` khi `QuyenHan == "KhachThue"`.
- Màn hình mở đầu theo vai trò:
  - `ChuNha` -> `FormBaoCaoThongKe`
  - `KhachThue` -> `FormHoaDonThanhToan`
  - `QuanLy` -> `FormPhong`
- `OpenChildForm(Form childForm)`:
  1. Đóng & `Dispose()` form con cũ (`_activeForm`) để tránh rò rỉ bộ nhớ.
  2. Gán `TopLevel = false`, `FormBorderStyle = FormBorderStyle.None`, `Dock = DockStyle.Fill`.
  3. Áp dụng `UiPolishHelper.ApplyToChildForm` & `HighlightActiveMenu`.
  4. Xóa `pnlContent.Controls`, add form mới, `BringToFront()` và `Show()`.
