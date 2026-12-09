# AGENTS.md

Backend NestJS và TypeScript cho hệ thống tư vấn sức khỏe. Dùng Node 20 theo `.nvmrc`, npm và PostgreSQL qua Prisma. Chạy các lệnh từ thư mục repo này.

## Điểm vào và quy ước

- `src/main.ts` cấu hình prefix REST `/api`, Swagger `/api/docs` và validation. Nghiệp vụ nằm trong `src/modules/<domain>/`. Giữ controller phụ trách HTTP, DTO phụ trách validation và service phụ trách nghiệp vụ. Dùng `src/prisma/` để truy cập DB và `src/common/` cho guards, filters và xử lý dữ liệu nhạy cảm.
- Kiểm tra vai trò và quyền sở hữu ở backend, kể cả khi frontend đã chặn route. Với thay đổi xác thực, rà JWT, refresh cookie HttpOnly và client API của frontend. Với chat realtime, kiểm tra namespace `/consultations` và quyền tham gia phiên tư vấn.
- Khi sửa đặt hoặc đổi lịch, giữ kiểm tra trùng lịch của cả bác sĩ lẫn bệnh nhân trong transaction hiện có. Với thay đổi schema, thêm migration vào `prisma/migrations/` và giữ nguyên các migration đã áp dụng.
- Đọc [README](README.md) để cài đặt, [kiến trúc](docs/architecture/system-architecture.md) để tìm ranh giới module và [báo cáo tốt nghiệp](docs/report/BAO_CAO_TOT_NGHIEP.md) để đối chiếu nội dung đồ án.

## Chạy và kiểm tra

- Cài bằng `npm ci`. Tạo `.env` từ `.env.example` nếu chưa có. Với DB local, chạy `docker compose up -d`, `npm run prisma:generate`, `npm run prisma:migrate:deploy` rồi `npm run dev`. API mặc định ở cổng `4000`.
- Chạy `npm run type-check` và `npm test` cho thay đổi backend. Có thể chạy một nhóm Jest bằng `npm test -- --runInBand --testPathPatterns=<tên-file>`.
- Dùng `npm run prisma:seed` cho demo hoặc `npm run e2e:prepare` để chuẩn bị dữ liệu Playwright. Demo seed xóa dữ liệu hiện có. Xác nhận `DATABASE_URL` trỏ tới DB local/test có thể xóa trước khi seed hoặc reset.
