# 📚 HƯỚNG DẪN CHỈNH SỬA WEBSITE - HUÂN TRẦN AI

> Đây là hướng dẫn chi tiết để bạn tự chỉnh sửa website mà không cần biết code.

---

## 🔧 CÁC FILE CẦN BIẾT

| File | Chức năng |
|------|-----------|
| `index.html` | Trang chủ |
| `review.html` | Trang bài viết mẫu |
| `style.css` | Màu sắc, font chữ, bố cục |
| `script.js` | Hiệu ứng (không cần sửa) |
| `huan-tran.jpg` | Ảnh đại diện của bạn |

---

## 1️⃣ THAY ẢNH ĐẠI DIỆN

**Cách làm:**

1. Lưu ảnh mới vào thư mục website (cùng chỗ với index.html)
2. Đổi tên ảnh thành `huan-tran.jpg` (ghi đè ảnh cũ)
3. Refresh trình duyệt (F5)

**Hoặc dùng ảnh tên khác:**

1. Mở `index.html` bằng Notepad hoặc VS Code
2. Tìm `huan-tran.jpg` (có 3 chỗ)
3. Thay bằng tên ảnh mới của bạn, ví dụ: `avatar-moi.png`
4. Lưu file (Ctrl+S) và refresh trình duyệt

---

## 2️⃣ ĐỔI TÊN / THÔNG TIN CÁ NHÂN

**Trong file `index.html`:**

- Tìm "Huân Trần" → Thay bằng tên của bạn
- Tìm "Người chia sẻ AI miễn phí" → Thay bằng slogan của bạn
- Tìm các đoạn mô tả và chỉnh theo ý

**Công cụ tìm kiếm nhanh:** Ctrl+F (trong Notepad hoặc VS Code)

---

## 3️⃣ ĐỔI MÀU SẮC

**Mở file `style.css`, tìm phần đầu tiên:**

```css
:root {
    --bg-dark: #0a0a0a;           /* Màu nền đen */
    --accent-primary: #f97316;     /* Màu cam chính */
    --accent-secondary: #fb923c;   /* Màu cam phụ */
}
```

**Một số gợi ý màu:**

- Xanh dương: `#3b82f6`
- Xanh lá: `#22c55e`
- Hồng: `#ec4899`
- Tím: `#8b5cf6`
- Đỏ: `#ef4444`

---

## 4️⃣ THÊM BÀI VIẾT MỚI

**Bước 1:** Mở `index.html`

**Bước 2:** Tìm đoạn `<article class="post-card">` (có 3 cái)

**Bước 3:** Copy nguyên 1 khối như này:

```html
<article class="post-card">
    <div class="post-image-wrapper">
        <img src="ảnh-bài-viết.jpg" alt="..." class="post-image" loading="lazy">
        <span class="post-badge free">MIỄN PHÍ</span>
    </div>
    <div class="post-content">
        <span class="post-tag">DANH MỤC</span>
        <h3><a href="link-bài-viết.html">Tiêu đề bài viết</a></h3>
        <p>Mô tả ngắn về bài viết...</p>
        <div class="post-meta">
            <span><i class="fa-regular fa-clock"></i> Ngày đăng</span>
            <span><i class="fa-regular fa-heart"></i> xx thích</span>
        </div>
    </div>
</article>
```

**Bước 4:** Dán vào bên dưới các bài viết cũ và chỉnh sửa nội dung

---

## 5️⃣ TẠO TRANG BÀI VIẾT MỚI

1. Copy file `review.html`
2. Đổi tên thành `bai-viet-moi.html`
3. Mở file và chỉnh sửa nội dung bên trong
4. Quay lại `index.html`, thêm link vào bài viết tương ứng

---

## 6️⃣ THÊM LINK MẠNG XÃ HỘI

**Tìm trong `index.html` phần footer:**

```html
<div class="social-links">
    <a href="#" title="Facebook">...</a>
    <a href="#" title="YouTube">...</a>
</div>
```

**Thay `#` bằng link thật:**

```html
<a href="https://facebook.com/huantran" title="Facebook">...</a>
```

---

## 7️⃣ XEM TRƯỚC THAY ĐỔI

1. Lưu file (Ctrl+S)
2. Mở file `index.html` bằng trình duyệt (Chrome, Firefox...)
3. Hoặc nếu đang mở: bấm F5 để refresh

---

## 🚀 ĐƯA LÊN INTERNET (DEPLOY)

**Cách đơn giản nhất - GitHub Pages:**

1. Vào <https://github.com> và đăng ký tài khoản (miễn phí)
2. Tạo Repository mới, đặt tên: `huantran-ai`
3. Upload tất cả file trong thư mục website
4. Vào Settings → Pages → Branch: main → Save
5. Chờ 2-3 phút, website sẽ live tại:
   `https://tên-tài-khoản.github.io/huantran-ai`

---

## ❓ CẦN HỖ TRỢ?

Nếu gặp lỗi hoặc không hiểu, bạn có thể:

- Chụp màn hình lỗi và hỏi lại mình
- Tìm kiếm trên Google với từ khóa lỗi
- Xem video hướng dẫn HTML/CSS cơ bản trên YouTube

---

*Chúc bạn thành công! 💪*
