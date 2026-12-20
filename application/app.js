const STORAGE_KEY = "th04-cart";
const products = [
  { name: "Laptop Air 14", price: 18990000, category: "Laptop", desc: "Mỏng nhẹ · 14 inch", image: "item-1.svg" },
  { name: "Chuột không dây M2", price: 390000, category: "Phụ kiện", desc: "Pin 12 tháng", image: "item-2.svg" },
  { name: "Bàn phím cơ K87", price: 1290000, category: "Phụ kiện", desc: "Switch tactile", image: "item-3.svg" },
  { name: "Màn hình View 27", price: 5490000, category: "Màn hình", desc: "2K · 100 Hz", image: "item-4.svg" },
  { name: "Tai nghe Studio", price: 2190000, category: "Âm thanh", desc: "Chống ồn chủ động", image: "item-5.svg" },
  { name: "Webcam Full HD", price: 890000, category: "Phụ kiện", desc: "1080p · mic kép", image: "item-6.svg" }
];
const catalog = document.querySelector("#catalog");
const query = document.querySelector("#query");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const empty = document.querySelector("#empty");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const clearCartBtn = document.querySelector("#clearCart");
const contactForm = document.querySelector("#contact");
const formStatus = document.querySelector("#formStatus");

let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
const money = (n) => new Intl.NumberFormat("vi-VN").format(n) + " ₫";

console.log({ catalog, query, category, sort, empty, cartCount, cartTotal, clearCartBtn, contactForm, formStatus, cart });
// --- KHỐI 2: GIỎ HÀNG ---

// 1. Đếm số lượng, tính tổng tiền, hiện lên web & lưu vào localStorage
function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = count;
  cartTotalEl.textContent = money(total);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

// 2. Thêm sản phẩm vào giỏ theo id
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }

  updateCartUI();
}

// 3. Bấm nút "Xóa giỏ" thì làm trống
clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCartUI();
});
// --- KHỐI 3: LỌC, SẮP XẾP & VẼ DANH SÁCH SẢN PHẨM ---

function createProductCard(product) {
  const col = document.createElement("div");
  col.className = "col";

  const card = document.createElement("div");
  card.className = "card h-100 shadow-sm";

  const img = document.createElement("img");
  img.src = product.img;
  img.alt = product.name;
  img.className = "card-img-top p-3";

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column";

  const title = document.createElement("h5");
  title.className = "card-title";
  title.textContent = product.name;

  const meta = document.createElement("p");
  meta.className = "card-text text-secondary small mb-2";
  meta.textContent = product.category;

  const price = document.createElement("p");
  price.className = "card-text fw-bold mt-auto mb-3";
  price.textContent = money(product.price);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-primary w-100";
  btn.textContent = "Thêm vào giỏ";
  btn.addEventListener("click", () => addToCart(product.id));

  body.append(title, meta, price, btn);
  card.append(img, body);
  col.append(card);
  return col;
}

function render() {
  const q = (queryInput?.value || "").trim().toLowerCase();
  const cat = categorySelect?.value || "all";
  const sortMode = sortSelect?.value || "default";

  const filtered = products.filter((p) => {
    const matchQuery = !q || p.name.toLowerCase().includes(q);
    const matchCat = cat === "all" || p.category === cat;
    return matchQuery && matchCat;
  });

  const rows = [...filtered];
  if (sortMode === "price-asc") {
    rows.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    rows.sort((a, b) => b.price - a.price);
  }

  emptyEl?.classList.toggle("d-none", rows.length > 0);

  const cards = rows.map(createProductCard);
  catalog?.replaceChildren(...cards);
}

// Gắn sự kiện cho ô tìm kiếm, danh mục và sắp xếp
queryInput?.addEventListener("input", render);
categorySelect?.addEventListener("change", render);
sortSelect?.addEventListener("change", render);
// --- KHỐI 4: VALIDATE FORM LIÊN HỆ & KHỞI TẠO TRANG ---

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  contactForm.classList.add("was-validated");

  if (!contactForm.checkValidity()) {
    formStatusEl.textContent = "Vui lòng kiểm tra lại các trường thông tin bắt buộc.";
    formStatusEl.className = "small mt-2 text-danger";
    return;
  }

  formStatusEl.textContent = "Gửi liên hệ thành công!";
  formStatusEl.className = "small mt-2 text-success";
  contactForm.reset();
  contactForm.classList.remove("was-validated");
});

// Khởi chạy lần đầu khi mở trang
render();
updateCartUI();