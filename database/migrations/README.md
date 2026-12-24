# Migration PostgreSQL — chưa triển khai

Thêm các migration có thứ tự khi đã chốt schema, ví dụ 001_create_users.sql, 002_create_projects.sql. Chưa tạo bảng hoặc kết nối cơ sở dữ liệu trong lần bổ sung cấu trúc này.

Những thực thể cần thiết: users, projects, project_members, tasks, task_comments, discussion_rooms, messages, document_folders, documents, notifications.

folders: id, project_id, parent_id, name, created_by, created_at, updated_at.
documents: id, project_id, folder_id, name, storage_key, mime_type, size, uploaded_by, created_at.

Cần khóa ngoại, chỉ mục theo project_id/parent_id, kiểm tra thành viên dự án ở API, và kiểm tra chống vòng lặp khi di chuyển folder. File thật lưu ở object storage; database lưu metadata.
