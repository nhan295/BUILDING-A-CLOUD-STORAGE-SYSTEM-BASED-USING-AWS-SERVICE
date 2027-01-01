# Cấu hình môi trường

Chạy từ thư mục gốc để kiểm tra cả ba mẫu mà không khởi động container.

```sh
docker compose -f compose.config-check.yaml config --quiet
```

File này chỉ dùng với lệnh config. AWS-009 sẽ thêm môi trường phát triển và AWS-017 sẽ thêm dịch vụ PostgreSQL. Backend chưa mở kết nối DB.

Khi chạy local, sao chép từng file .env.example thành .env trong cùng thư mục nếu chưa có. Nếu đã có .env, cập nhật các biến tương ứng và bỏ KEYSTONE_URL, SWIFT_URL.

| Thư mục | Cách dùng |
| --- | --- |
| frontend | VITE_API_URL=http://localhost:5001 cho trình duyệt. Các lệnh gọi đã thêm /api. Mọi biến VITE_* đều công khai. |
| backend | API nghe cổng 5001. Trong mạng Compose, PGHOST=db và PGPORT=5432. |
| postgres | POSTGRES_DB, POSTGRES_USER và POSTGRES_PASSWORD phải khớp PGDATABASE, PGUSER và PGPASSWORD của backend. Thay mật khẩu mẫu ở cả hai file .env trước khi chạy. |

Khi triển khai AWS, dùng backend/.env.aws.example làm danh sách biến cho runtime backend. Cấp quyền qua IAM role. Giữ thông tin xác thực ngoài Git, Docker build và frontend. Không đưa cấu hình AWS vào Compose local.

Trong thời gian chuyển đổi, các nhóm API phụ thuộc OpenStack trả HTTP 503. Gỡ chặn từng nhóm khi đã có xác thực và dịch vụ thay thế. Chạy `npm --prefix backend test` để kiểm tra.
