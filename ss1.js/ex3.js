let inputCu = prompt("Nhập số sách cũ:");
let inputMoi = prompt("Nhập số sách mới nhập:");

let soSachCu = Number(inputCu);
let soSachMoi = Number(inputMoi);

let tongSoSach = soSachCu + soSachMoi;

console.log("Thư viện hiện có " + tongSoSach + " cuốn sách.");
document.write("<h3>Tổng số sách hiện tại: " + tongSoSach + "</h3>");