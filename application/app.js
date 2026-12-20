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
