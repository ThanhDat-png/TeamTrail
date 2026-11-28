# TeamTrail

TeamTrail là ứng dụng quản lý dự án dành cho các nhóm sinh viên.

## Mục tiêu dự án

Hỗ trợ các nhóm sinh viên quản lý dự án thông qua phân công công việc, theo dõi tiến độ, cộng tác và kiểm soát quyền truy cập theo vai trò. Mục tiêu này được kế thừa từ mô tả trong README ban đầu của repository.

Định hướng bổ sung từ `TeamTrail_Development.md` (28/11/2026, người dùng cung cấp ngoài repository): phát triển ứng dụng web cho nhóm sinh viên, đồng thời học quy trình Software Engineering. Phạm vi và tiêu chí nghiệm thu hiện là dự thảo, chưa được khảo sát xác nhận.

## Trạng thái phát triển

Dự án đang ở bước khởi tạo cấu trúc repository và tài liệu. Chưa có mã nguồn ứng dụng, cấu hình cài đặt/chạy hoặc kiểm thử. Hiện chưa thể chạy ứng dụng.

Đã làm: cấu trúc thư mục ban đầu, bộ câu hỏi và mẫu ghi khảo sát, bản dự thảo phạm vi MVP. Còn dự kiến: khảo sát 3–5 sinh viên, xác nhận nhu cầu và phạm vi, thiết kế và triển khai ứng dụng. **M0 chưa hoàn thành vì chưa có khảo sát thực tế.**

## Tài liệu M0

- [Discovery — câu hỏi khảo sát và mẫu ghi nhận](docs/Discovery.md): kết quả để trống, chưa có người tham gia hay kết luận.
- [MVP — phạm vi và tiêu chí nghiệm thu dự thảo](docs/MVP.md): luồng chính, chức năng đề xuất, ngoài phạm vi và quyết định còn mở.

## Chức năng dự kiến

Các chức năng dưới đây được nêu trong mô tả ban đầu và **chưa được triển khai**:

- Phân công công việc.
- Theo dõi tiến độ.
- Cộng tác trong nhóm.
- Kiểm soát quyền truy cập theo vai trò.

Chức năng đã triển khai: **Chưa có**.

Luồng sử dụng và phạm vi đề xuất được mô tả trong tài liệu MVP. Mức độ ưu tiên và nhu cầu thực tế: **Cần bổ sung sau khảo sát**.

## Cấu trúc thư mục

```text
TeamTrail/
├── README.md       # Tổng quan và trạng thái dự án
├── src/            # Mã nguồn ứng dụng về sau
│   └── .gitkeep
├── docs/           # Tài liệu dự án
│   ├── Discovery.md # Chuẩn bị khảo sát, mẫu ghi nhận trống
│   ├── MVP.md       # Phạm vi MVP dự thảo
│   └── .gitkeep
└── tests/          # Kiểm thử về sau
    └── .gitkeep
```

Các tệp `.gitkeep` giúp Git theo dõi những thư mục hiện chưa có nội dung.

## Công nghệ

Repository chưa có cấu hình xác nhận công nghệ ứng dụng.

Tài liệu định hướng đề xuất TypeScript, Express và PostgreSQL; đây chưa phải quyết định công nghệ chính thức. Frontend chưa chốt.

| Hạng mục | Trạng thái |
| --- | --- |
| Ngôn ngữ lập trình | Chưa chốt |
| Framework và kiến trúc ứng dụng | Chưa chốt |
| Cơ sở dữ liệu | Chưa chốt |
| Công cụ quản lý dependency, build và chạy | Chưa chốt |
| Công cụ kiểm thử | Chưa chốt |
| Môi trường triển khai | Chưa chốt |

## Cài đặt và chạy

Dự án đang ở bước khởi tạo. Chưa có cấu hình thực tế hỗ trợ cài đặt hoặc chạy ứng dụng nên chưa có hướng dẫn hay lệnh chạy. Phần này sẽ được cập nhật khi công nghệ và cấu hình được xác nhận.

## Các bước phát triển tiếp theo

Dựa trên mô tả hiện có, các bước cần làm rõ trước khi triển khai gồm:

1. Khảo sát 3–5 sinh viên theo `docs/Discovery.md`, ghi câu trả lời thực tế và tổng hợp bằng chứng.
2. Cập nhật vấn đề, use case, ưu tiên, phạm vi và tiêu chí nghiệm thu trong `docs/MVP.md`; giải quyết các quyết định còn mở trước khi triển khai.
3. Sau khi xác nhận M0, chuẩn bị M1: ERD, ma trận quyền, API contract và wireframe; xác nhận công nghệ dựa trên nhu cầu và môi trường.
4. Sau khi chốt công nghệ, bổ sung mã nguồn trong `src/`, cấu hình cài đặt/chạy và kiểm thử trong `tests/`; cập nhật README theo cấu hình thực tế.

Kế hoạch thời gian và phân công thực hiện: **Cần bổ sung**.
