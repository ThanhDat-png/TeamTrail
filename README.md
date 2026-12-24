# TeamTrail — Đồng Hành


Ứng dụng web quản lý dự án dành cho nhóm sinh viên: phân công công việc, theo dõi hạn, tiến độ và trao đổi theo việc.

## Trạng thái

Đã viết nền tảng backend TypeScript + Express, kết nối PostgreSQL, migration schema ban đầu và kiểm thử HTTP cho health/readiness. Chưa có đăng nhập, API nghiệp vụ hay frontend. **Chưa thể sử dụng như ứng dụng quản lý dự án hoàn chỉnh.**

M0 vẫn chưa hoàn thành: chưa có dữ liệu khảo sát thực tế. Việc bắt đầu code theo yêu cầu của người dùng không có nghĩa các giả thuyết MVP đã được xác nhận. Xem [quyết định triển khai tạm thời](docs/Implementation.md).

## Chạy backend

Yêu cầu Node.js >=22 và PostgreSQL >=16. Tạo database riêng cho dự án trước khi chạy migration. Có thể chạy health API khi database chưa sẵn sàng; readiness sẽ trả 503.

```bash
npm ci
cp .env.example .env
```

Chỉnh `DATABASE_URL` trong `.env` theo database của bạn; không đưa `.env` vào Git.

```bash
npm run db:migrate
npm run dev
```

API mặc định tại `http://localhost:3000`:

| Endpoint | Ý nghĩa |
| --- | --- |
| GET /api/health | Process đang hoạt động; không truy vấn database |
| GET /api/ready | SELECT 1 thành công: 200; không kết nối được database: 503 |

Readiness hiện chỉ xác nhận kết nối database, chưa xác nhận schema đã được migrate.

```bash
npm run typecheck
npm test
npm run build
npm start
```

`npm start` chạy bản trong `dist/` sau build. Test HTTP dùng database giả lập qua dependency injection. Test database tự bỏ qua nếu chưa đặt TEST_DATABASE_URL. Đã chạy cả 4 kiểm thử với PostgreSQL 16.16 và kiểm tra health/readiness trả 200.

Để chạy kiểm thử ràng buộc PostgreSQL, tạo database riêng `teamtrail_test`, chạy migration vào database đó, rồi chạy test (cú pháp Bash):

```bash
DATABASE_URL='postgresql://USER:PASSWORD@localhost:5432/teamtrail_test' npm run db:migrate
TEST_DATABASE_URL='postgresql://USER:PASSWORD@localhost:5432/teamtrail_test' npm test
```

Thay USER/PASSWORD bằng thông tin local. Fixture test chạy trong transaction và được rollback; không dùng database có dữ liệu thật để kiểm thử.

## Cấu trúc

- `src/app.ts`: Express app, health/readiness và lỗi JSON.
- `src/server.ts`: khởi động HTTP và đóng kết nối khi dừng.
- `src/config/env.ts`: kiểm tra cấu hình môi trường.
- `src/db/`: connection pool và migration runner.
- `migrations/`: schema SQL có đánh số; migration đã chạy được ghi lại, chạy trong transaction.
- `tests/`: kiểm thử HTTP.
- `docs/`: yêu cầu dự thảo và quyết định triển khai.

## Tài liệu và bước tiếp theo

- [Discovery](docs/Discovery.md): câu hỏi và mẫu khảo sát chưa điền.
- [MVP](docs/MVP.md): phạm vi và tiêu chí nghiệm thu dự thảo.
- [Implementation](docs/Implementation.md): giả định, schema và giới hạn hiện tại.

Mốc tiếp theo: đăng ký/đăng nhập/đăng xuất, tạo nhóm và thêm thành viên; kiểm thử quyền truy cập chéo nhóm trên PostgreSQL thật. Chưa có chat thời gian thực, tải tệp, email thật, thanh toán, AI hoặc ứng dụng mobile.

Giao diện quản lý dự án, công việc, thảo luận và tài liệu. Đây là prototype: dữ liệu công việc/chat là mẫu; chưa có xác thực, phân quyền hoặc đồng bộ đa người dùng.

## Chạy và kiểm tra

Node.js 22 trở lên, không cần cài thư viện cho bản hiện tại.

- `npm run build`: sao chép mã nguồn frontend vào `dist/` để triển khai.
- `npm run check`: kiểm tra cú pháp JavaScript và đường dẫn tài nguyên.
- `npm test`: kiểm tra quy tắc thư mục và nền backend.
- `npm run backend`: chạy backend nền tại `http://127.0.0.1:3001/health`. Chưa có API nghiệp vụ.
- Để xem frontend cục bộ: chạy `python -m http.server 4173 --directory dist`, mở `http://localhost:4173`.

## Mã nguồn

| Thư mục | Nội dung |
| --- | --- |
| `frontend/index.html` | Khung trang |
| `frontend/styles/app.css` | Giao diện, responsive, chế độ sáng/tối |
| `frontend/scripts/app.js` | Chức năng prototype hiện có |
| `frontend/features/documents/` | Giao diện và lưu trữ thư mục/tài liệu |
| `backend/src/` | Nền server và phân chia module nghiệp vụ |
| `database/migrations/` | Nơi bổ sung migration PostgreSQL |
| `tests/` | Kiểm thử quy tắc dữ liệu và health handler |
| `scripts/` | Build và kiểm tra |
| `docs/` | Cấu trúc, trạng thái triển khai và hợp đồng API dự kiến |
| `dist/` | Kết quả build được Sites triển khai; sửa frontend rồi build lại |

## Tài liệu trong giao diện

Mở mục **Tài liệu** ở thanh bên hoặc trong từng dự án. Có thư mục con, tìm kiếm toàn bộ dự án, upload/kéo thả file, xem ảnh/text, tải xuống, đổi tên, di chuyển và xóa có xác nhận. File tối đa 20 MB, tối đa 10 file/lần. File được lưu trong IndexedDB của trình duyệt hiện tại, chưa gửi lên server; hạn mức lưu phụ thuộc trình duyệt.

Danh sách dự án hiện vẫn là dữ liệu phiên prototype. Tài liệu gắn với tên và vị trí dự án trong danh sách mẫu; cần thay bằng UUID từ backend trước khi dùng thật. Không dùng bản mẫu làm nơi lưu duy nhất cho file quan trọng.

Xem `docs/STRUCTURE.md` và `docs/API-PLAN.md` để tiếp tục backend.

## Tải mã nguồn

`python scripts/export-source.py` tạo `dist/downloads/teamtrail-source.zip`, không chứa thông tin Git, biến môi trường hoặc dữ liệu người dùng. Bản này là mã nguồn của prototype Sites và nền backend mới, chưa ghép với repository TeamTrail trên máy của bạn; giữ lại các hàm backend bạn đã tự viết khi tích hợp.

