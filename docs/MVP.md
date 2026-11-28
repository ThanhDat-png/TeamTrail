# TeamTrail — Phạm vi MVP

**Bản dự thảo M0, chưa được khảo sát xác nhận.** Chưa có chức năng ứng dụng được triển khai hoặc tiêu chí nào được kiểm thử đạt.

Nguồn: `TeamTrail_Development.md` (28/11/2026), do người dùng cung cấp ngoài repository. Nội dung sau là phạm vi đề xuất từ tài liệu định hướng, cần đối chiếu kết quả [khảo sát 3–5 sinh viên](Discovery.md) trước khi chốt.

## Vấn đề và người dùng

Giả thuyết vấn đề: nhóm sinh viên cần biết ai phụ trách việc gì, hạn khi nào và tiến độ ra sao, đồng thời giữ trao đổi gắn với công việc. Mức độ thường gặp và tác động thực tế cần khảo sát xác minh.

Người dùng mục tiêu là sinh viên làm dự án nhóm. Hai vai trò đề xuất: chủ nhóm quản lý nhóm, thành viên và dự án; thành viên xem nội dung nhóm, tạo việc, bình luận và cập nhật việc mình phụ trách theo quyền sẽ chốt. Một người có thể thuộc nhiều nhóm với vai trò khác nhau.

## Luồng chính đề xuất

1. Người dùng đăng ký nếu chưa có tài khoản, sau đó đăng nhập.
2. Tạo nhóm, thêm thành viên đã có tài khoản và xem danh sách vai trò.
3. Tạo dự án trong nhóm; tạo việc với tiêu đề, mô tả, hạn và người phụ trách thuộc nhóm.
4. Người phụ trách xem bảng việc, lọc theo người hoặc hạn, cập nhật trạng thái bằng nút và bình luận theo công việc.
5. Chuyển qua các trạng thái đề xuất `Todo → InProgress → InReview → Done`; người có quyền kiểm tra và xác nhận hoàn thành theo quy tắc duyệt còn mở.
6. Xem tổng quan số việc theo trạng thái, quá hạn và việc của mình; đăng xuất khi kết thúc phiên.

## Chức năng đề xuất cho bản đầu

- Tài khoản: đăng ký, đăng nhập, đăng xuất; băm mật khẩu bằng hàm dành cho mật khẩu.
- Nhóm và thành viên: tạo nhóm, thêm tài khoản hiện có, xem thành viên và vai trò; phân quyền theo từng nhóm và từng tài nguyên ở backend.
- Dự án: tạo, xem tên, mô tả và trạng thái trong nhóm; quyền sửa/xóa/lưu trữ cần chốt.
- Công việc: tạo, giao người thuộc nhóm, ghi hạn, cập nhật trạng thái; bảng bốn cột và bộ lọc theo người/hạn.
- Bình luận: nội dung gắn với việc, tác giả và thời điểm, chỉ truy cập khi có quyền xem việc.
- Tổng quan: số việc theo trạng thái, quá hạn và việc của tôi; không dùng số việc hoàn thành để đánh giá hiệu suất cá nhân.
- Xử lý lỗi: dữ liệu sai, thiếu quyền, mất phiên, tài nguyên đã xóa và cập nhật cũ; báo lỗi cập nhật và giữ nội dung đang nhập, hoàn tác hiển thị khi cần.

## Ngoài phạm vi bản đầu

Chat thời gian thực, tải tệp, gửi email thật, thanh toán, AI, ứng dụng mobile, tích hợp game, admin toàn hệ thống, kéo-thả bảng việc và workflow phức tạp. Chưa thêm Redis hoặc microservices; không xây lại toàn bộ Trello/Jira.

## Tiêu chí nghiệm thu dự thảo

Đây là tiêu chí cho triển khai sau này, không phải kết quả kiểm thử hiện tại. Các mục phụ thuộc quyết định mở chỉ được chốt khi có quy tắc cụ thể.

| Mã | Tình huống và kết quả cần kiểm tra |
| --- | --- |
| AC01 | Tài khoản hợp lệ đăng nhập được; sai thông tin bị từ chối; sau đăng xuất, phiên đã kết thúc không truy cập được tài nguyên cần đăng nhập. Mật khẩu lưu dưới dạng băm, không phải văn bản thường. |
| AC02 | Chủ nhóm tạo nhóm, thêm tài khoản hiện có và xem được thành viên/vai trò; cùng một người có thể có vai trò khác nhau ở hai nhóm. |
| AC03 | Với tài khoản chỉ thuộc nhóm A, gọi trực tiếp API bằng ID dự án, việc hoặc bình luận của nhóm B bị từ chối đọc/sửa và không làm đổi dữ liệu nhóm B. |
| AC04 | Tạo dự án và việc hợp lệ rồi tải lại vẫn thấy dữ liệu; giao việc cho người ngoài nhóm bị từ chối, dữ liệu cũ được giữ nguyên. |
| AC05 | Người được phép đổi trạng thái bằng nút, tải lại thấy trạng thái được lưu và việc nằm đúng cột; chuyển trạng thái trái quy tắc đã chốt bị từ chối ở backend. |
| AC06 | Bộ lọc người phụ trách/hạn trả đúng tập việc; số đếm trạng thái, việc của tôi và quá hạn khớp bộ dữ liệu mẫu theo quy tắc thời gian đã chốt. |
| AC07 | Bình luận hợp lệ hiển thị đúng tác giả/thời điểm; người không có quyền xem việc không thể đọc hoặc thêm bình luận; nội dung được hiển thị an toàn. |
| AC08 | Đầu vào sai được báo rõ; mất phiên, tài nguyên bị xóa hoặc cập nhật thất bại không bị báo thành công, không âm thầm mất nội dung đang nhập hay để giao diện giữ trạng thái sai. |
| AC09 | Rời/xóa thành viên và chuyển quyền chủ nhóm tuân theo quy tắc sẽ chốt; không có việc mồ côi hoặc cập nhật nhiều bước bị lưu dở khi thao tác thất bại. |
| AC10 | Khi hai người cập nhật cùng tài nguyên, hành vi xử lý cập nhật cũ được kiểm tra theo chính sách đã chốt; nếu dùng version/updatedAt thì cập nhật cũ được phát hiện và báo để xử lý. |

## Các quyết định còn mở

| Chủ đề | Cần thống nhất trước khi triển khai |
| --- | --- |
| Sửa/xóa/lưu trữ | Ai được sửa hoặc xóa nhóm, dự án, việc, bình luận? Xóa mềm hay cứng; xử lý dữ liệu liên quan và chuyển quyền chủ nhóm ra sao? |
| Duyệt công việc | Ai chuyển từng bước, ai duyệt InReview thành Done, có được bỏ bước hoặc mở lại việc không? |
| Thành viên rời nhóm | Ai được cho rời/xóa; việc đang giao được chuyển người hay bỏ giao; giữ lịch sử tác giả thế nào? Chủ nhóm phải chuyển quyền hoặc xử lý dữ liệu phù hợp trước khi rời/xóa. |
| Hạn và múi giờ | Hạn là ngày hay thời điểm; múi giờ hiển thị, ranh giới quá hạn, việc không có hạn và việc Done được tính thế nào? |
| Phiên và xung đột | Session hay token; chính sách mất phiên, cập nhật cũ và có cần version/updatedAt sau thử nghiệm không? |
| Nhu cầu ưu tiên | Vấn đề nào được khảo sát xác nhận; chức năng nào cần giữ, giảm hoặc hoãn? |

## Công nghệ và bước tiếp theo

TypeScript, Express và PostgreSQL là **đề xuất, chưa chốt**; frontend và cơ chế session/token chưa chốt. Kiến trúc đề xuất là một backend, một database; mô hình dữ liệu gồm User, Team, Membership, Project, Task, Comment. Chọn công nghệ sau khi kiểm tra môi trường và nhu cầu.

Tiếp theo: thực hiện khảo sát, tổng hợp bằng chứng và chỉnh phạm vi M0; sau đó ở M1 mới chi tiết hóa ERD, ma trận quyền, API contract và wireframe luồng chính. **M0 chưa hoàn thành.**
