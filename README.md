# Web học từ vựng tiếng Trung - bản mẫu

## Điểm chính
- Khung 9:16
- 2 tab riêng: phản xạ từ vựng và phản xạ giao tiếp
- Hiện nghĩa tiếng Việt trước
- Đếm ngược 5 giây
- Hết 5 giây: ẩn đồng hồ, hiện Hán tự + Pinyin
- Đọc 2 lần bằng Web Speech API:
  - Lần 1 tốc độ chuẩn
  - Lần 2 tốc độ 0.7x
- Tự động chuyển mục tiếp theo
- Chọn cấp độ HSK 1-6 hoặc All
- Giao diện phong cách Trung Hoa, không kéo dài trang theo chiều dọc

## Cách chạy
Chỉ cần mở file `index.html` trong trình duyệt Chrome, Edge, Safari hoặc Brave.

## Ghi chú quan trọng
- Giọng đọc dùng `speechSynthesis` của trình duyệt. Trên điện thoại hoặc máy tính, chất lượng giọng phụ thuộc giọng tiếng Trung đã cài trong hệ điều hành.
- Font Hán tự ưu tiên `KaiTi / Kaiti SC / STKaiti`. Nếu máy chưa có font này, trình duyệt sẽ tự dùng font serif gần nhất.
- File `data.js` đang là dữ liệu mẫu để test luồng học. Bạn chỉ cần thay hoặc mở rộng mảng `vocab` và `dialog` là dùng tiếp được.

## Cấu trúc dữ liệu
Mỗi mục có dạng:
```js
{ level: 2, vi: "rẻ", zh: "便宜", pinyin: "piányi" }
```
hoặc:
```js
{ level: 3, vi: "Cuối cùng tôi cũng hiểu bài này rồi.", zh: "我终于明白这课了。", pinyin: "Wǒ zhōngyú míngbai zhè kè le." }
```

## Nâng cấp dễ làm tiếp
- Nhập full bộ từ HSK 2.0 chuẩn từ file JSON/Excel
- Thêm chế độ random theo level
- Thêm giọng nam/nữ riêng
- Thêm nút lặp lại 1 câu
- Thêm import/export dữ liệu
