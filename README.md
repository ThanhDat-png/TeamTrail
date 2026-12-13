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
