# Bài 6: Nhật ký giao agent dọn src/pricing.js từng bước

- Họ tên: Phạm Phương Anh
- Lớp: HN-KS24-CNTT1
- Mô hình agent hiển thị trong ô trò chuyện của Antigravity (ghi "không thấy" nếu không có, ghi "tự dọn tay" nếu hết lượt): Gemini Hydrogen (Medium)
- Mô hình quyền đang chọn (Request Review, Auto hay Turbo): Auto

Mức AI: AI-2 (agent viết mã dọn; em đọc diff, chạy điểm dừng, tự commit).

Mỗi lần giao một bước là một dòng, kể cả bước đỏ phải `git restore`. Cột "Điểm dừng" ghi lệnh em tự chạy (trong dấu backtick) và điều thấy. Cột "Quyết định" ghi Commit hoặc Restore.

| Bước | Việc giao agent | `npm test` sau bước (tests, pass, fail) | Điểm dừng | Quyết định | Mã commit hoặc lệnh restore |
|---|---|---|---|---|---|
| 1 | Cho `invoiceLine` dùng chung `KG_PRICE_TABLE` (không dọn cả tệp) | 15, 15, 0 | `npm test` xanh 15/15; `git diff` chỉ thêm `label` vào `KG_PRICE_TABLE` và gộp 3 nhánh kg trong `invoiceLine` | Commit | `d2cd000` |
| 2 | Tách `normalizeKg` và `applyAdjustments` dùng chung trong `src/pricing.js` | 15, 15, 0 | `npm test` xanh 15/15; `git status --short` chỉ có `M src/pricing.js`, diff giữ nguyên hành vi | Commit | `19a9314` |

- Hộp hỏi xin quyền nào đã hiện ra, em chọn gì: Không (chạy thẳng theo mô hình quyền Auto)
- Agent có sửa `test/`, sửa tệp khác, hay tự commit không? Em kiểm bằng lệnh nào: Không; kiểm bằng `git status --short` và `git diff --name-only cd58303 HEAD` (chỉ có `src/pricing.js`)
