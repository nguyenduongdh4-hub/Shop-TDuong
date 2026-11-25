export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

export const products: Product[] = [
  { id: 1, name: "Bánh quy bơ Đan Mạch", price: 135000, image: "/images/banh-quy-bo.jpg", category: "Bánh nướng", stock: 15 },
  { id: 2, name: "Kẹo dẻo gấu trái cây", price: 45000, image: "/images/keo-deo-trai-cay.jpg", category: "Kẹo dẻo", stock: 24 },
  { id: 3, name: "Socola tươi Truffle Bỉ", price: 165000, image: "/images/socola-tuoi.jpg", category: "Socola", stock: 0 },
  { id: 4, name: "Bánh Mochi dâu tây nhân đậu đỏ", price: 85000, image: "/images/banh-mochi-dau.jpg", category: "Bánh lạnh", stock: 12 },
  { id: 5, name: "Bánh bông lan mật ong Castella", price: 95000, image: "/images/bong-lan-kem.jpg", category: "Bánh nướng", stock: 8 },
  { id: 6, name: "Hộp Macaron Pháp nhiều vị", price: 180000, image: "/images/macaron-phap.jpg", category: "Bánh lạnh", stock: 10 },
];
