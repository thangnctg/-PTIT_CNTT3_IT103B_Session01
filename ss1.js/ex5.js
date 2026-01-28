// Bước 1: Nhập dữ liệu
let tenSach = prompt("Nhập tên sách:");
let namXuatBanChu = prompt("Nhập năm xuất bản của sách:");

// Bước 2: Xử lý dữ liệu
// Chuyển năm xuất bản sang kiểu Number
let namXuatBan = Number(namXuatBanChu);

// Lấy năm hiện tại (người dùng tự nhập hoặc lấy từ hệ thống)
// Ở đây mình lấy theo đề bài là cho phép nhập từ bàn phím:
let namHienTai = Number(prompt("Nhập năm hiện tại:"));

// Tính tuổi sách
let tuoiSach = namHienTai - namXuatBan;

// Bước 3: Xuất kết quả ra màn hình console
console.log("--- KẾT QUẢ ---");
console.log("Sách: " + tenSach);
console.log("Năm xuất bản: " + namXuatBan);
console.log("Tuổi của sách: " + tuoiSach + " năm");