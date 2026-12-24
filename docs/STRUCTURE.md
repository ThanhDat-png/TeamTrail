# Cấu trúc TeamTrail

## Phần hoạt động

Frontend đã tách thành HTML, CSS, JavaScript và feature Tài liệu. Script gốc vẫn giữ các chức năng giao diện hiện có; chưa tách từng trang cũ để tránh thay đổi hành vi trong cùng lần bổ sung folder.

Feature documents có `store.js` (IndexedDB + kiểm tra tên/cây thư mục), `ui.js` (render, form, chọn file, preview, tải xuống) và `documents.css` (sáng/tối, desktop/mobile).

## Phần nền cho backend

`backend/src/app.mjs` chỉ xử lý GET /health. `server.mjs` mở server local. Các module bên dưới có README ghi trách nhiệm và trạng thái; chưa giả lập API hoặc tạo hàm rỗng để báo đã xong.

| Module | Trách nhiệm cần triển khai |
| --- | --- |
| auth | Đăng ký, đăng nhập, đăng xuất, phiên đăng nhập |
| users | Hồ sơ, avatar, đổi mật khẩu |
| projects | Dự án, trạng thái, thành viên và quyền |
| tasks | Công việc, trạng thái, giao việc, bình luận |
| discussions | Phòng chat, tin nhắn, realtime |
| documents | Folder, file metadata, object storage, tải file |
| notifications | Sự kiện và trạng thái đã đọc |

Mỗi module khi triển khai sẽ có routes, controller, service, repository, validation; chỉ tạo file thực thi khi có logic tương ứng. Database adapter nằm trong config; migrations theo thứ tự trong database/migrations.

## Thứ tự tiếp theo

1. Kết nối PostgreSQL, migration users/projects/project_members.
2. Hoàn thành tài khoản và kiểm tra thành viên dự án.
3. Viết API dự án/công việc rồi thay dữ liệu mẫu.
4. Nối documents vào API và object storage; thay key prototype bằng UUID ổn định.
5. Chat realtime và thông báo.
