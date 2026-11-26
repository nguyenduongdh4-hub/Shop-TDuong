// Chạy: node playground/test-cart.ts
import { products } from "../src/data/products.ts";
import {
  addToCart,
  updateQuantity,
  removeFromCart,
  countItems,
  calcTotal,
} from "../src/utils/cart.ts";
import type { CartItem } from "../src/utils/cart.ts";
import { formatPrice } from "../src/utils/format.ts";
import {
  filterProducts,
  getCategories,
  searchByPriceRange,
  groupByCategory,
} from "../src/utils/product.ts";

let cart: CartItem[] = [];
cart = addToCart(cart, products[0]);    // Bánh quy bơ Đan Mạch x1
cart = addToCart(cart, products[0], 2); // Bánh quy bơ Đan Mạch x3
cart = addToCart(cart, products[3]);    // Bánh Mochi dâu tây nhân đậu đỏ x1

console.log("Số sản phẩm:", countItems(cart));           // 4
console.log("Tổng tiền:", formatPrice(calcTotal(cart))); // 490.000 đ

cart = updateQuantity(cart, products[0].id, 1);
cart = removeFromCart(cart, products[3].id);
console.log(cart.map((i) => `${i.product.name} x${i.quantity}`));

console.log("Danh mục:", getCategories(products));
console.log(
  "Bánh nướng, giá tăng dần:",
  filterProducts(products, { category: "Bánh nướng", sort: "asc" }).map(
    (p) => p.name
  )
);
console.log(
  "Tìm 'bánh', tối đa 100k:",
  filterProducts(products, { keyword: "bánh", maxPrice: 100000 }).map(
    (p) => p.name
  )
);

// Bài tập về nhà Lab 2
console.log(
  "Khoảng giá 80k - 150k:",
  searchByPriceRange(products, 80000, 150000).map((p) => p.name)
);
console.log("Số sản phẩm theo danh mục:", groupByCategory(products));
