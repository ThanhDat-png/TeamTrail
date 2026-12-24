# API dự kiến — chưa phải API đã triển khai

Chỉ GET /health hiện hoạt động ở backend local. Sites đang triển khai frontend tĩnh, không triển khai backend scaffold này.

| Nghiệp vụ | Endpoint dự kiến |
| --- | --- |
| Thư mục/tài liệu theo dự án | GET /api/projects/:projectId/documents?parentId=&q= |
| Tạo thư mục | POST /api/projects/:projectId/folders |
| Đổi tên / di chuyển thư mục | PATCH /api/projects/:projectId/folders/:id |
| Xóa cây thư mục | DELETE /api/projects/:projectId/folders/:id |
| Upload file | POST /api/projects/:projectId/documents |
| Đổi tên / di chuyển file | PATCH /api/projects/:projectId/documents/:id |
| Tải file | GET /api/projects/:projectId/documents/:id/download |
| Xóa file | DELETE /api/projects/:projectId/documents/:id |

Mọi API cần kiểm tra người dùng là thành viên dự án. Đích di chuyển phải cùng dự án, là folder, không phải chính nó hoặc con của nó. Khi upload, giới hạn dung lượng/số file, chuẩn hóa tên, lưu nội dung ở object storage và metadata trong PostgreSQL. Không dùng đường dẫn do client gửi để đọc file tùy ý. Preview các loại nội dung chủ động cần sandbox; prototype chỉ xem ảnh raster và text đã escape.
