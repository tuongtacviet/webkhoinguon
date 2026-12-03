# Website Điện lạnh Bình Lan

## Cấu trúc
- `index.html`: Trang chủ
- `dich-vu/sua-dieu-hoa.html`: Sửa chữa và bảo dưỡng điều hòa
- `dich-vu/sua-tu-lanh.html`: Sửa chữa tủ lạnh
- `dich-vu/sua-may-giat.html`: Sửa chữa máy giặt
- `dich-vu/sua-may-loc-nuoc-ro.html`: Sửa máy lọc nước RO
- `mua-ban-dien-lanh.html`: Mua bán thiết bị điện lạnh
- `khu-vuc-phuc-vu.html`: Khu vực phục vụ
- `quy-trinh-bao-gia.html`: Quy trình và thông tin báo giá
- `gioi-thieu.html`: Giới thiệu thương hiệu
- `lien-he.html`: Liên hệ
- `assets/styles.css`: CSS dùng chung
- `assets/script.js`: Menu di động và năm ở chân trang
- `assets/icons.svg`: Bộ biểu tượng SVG
- `assets/favicon.svg`: Biểu tượng website

## Cách xem trên máy tính
1. Giải nén gói ZIP.
2. Mở `index.html` bằng Chrome, Edge hoặc Firefox.
3. Có thể sửa nội dung bằng Visual Studio Code hoặc Notepad++.

Để kiểm tra đường dẫn tương đối và hành vi gần giống hosting, có thể chạy máy chủ tĩnh trong thư mục website:
- Python: `python -m http.server 8000`
- Sau đó mở `http://localhost:8000`

## Đưa website lên hosting
1. Tải toàn bộ nội dung bên trong thư mục website lên thư mục gốc hosting (thường là `public_html`).
2. Giữ nguyên cấu trúc thư mục `assets/` và `dich-vu/`.
3. Đảm bảo `index.html` nằm ở thư mục gốc.
4. Sau khi có tên miền chính thức, cấu hình HTTPS, canonical URL, sitemap.xml và khai báo tên miền trong Google Search Console.

## Những điểm cần hoàn thiện trước khi công khai
- Thay logo chữ bằng logo chính thức nếu Bình Lan đã có.
- Bổ sung ảnh thật của cửa hàng, người thợ, thiết bị và công việc đã thực hiện.
- Chỉ đăng đánh giá khách hàng có thật và được khách đồng ý; hiện website không sử dụng lời chứng thực giả.
- Xác nhận phạm vi phục vụ chi tiết, lịch làm việc, chính sách bảo hành và bảng giá nếu muốn công bố.
- Kiểm tra lại địa chỉ hiển thị và đường dẫn Google Maps trước khi sử dụng chính thức.

## Thông tin đã dùng
- Thương hiệu: Điện lạnh Bình Lan
- Địa chỉ: Chợ Trung tâm, xã Bảo Thắng, Lào Cai
- Hotline: 0989.684.199
- Màu xanh: #164E91
- Màu đỏ CTA: #D62839
- Xanh đậm: #10345E
- Xanh nền: #EAF2FC

## Ghi chú về dữ liệu
Không tự thêm giờ mở cửa, giá sửa chữa, cam kết có mặt, thời gian hoàn thành, số năm kinh nghiệm hoặc điều kiện bảo hành khi chưa được Bình Lan xác nhận. Dữ liệu LocalBusiness JSON-LD ở trang chủ chỉ dùng thông tin hiện có; bổ sung URL và các thuộc tính khác sau khi có thông tin chính thức.
