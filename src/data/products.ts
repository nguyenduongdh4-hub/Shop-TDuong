export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  categoryId?: number;
  stock: number;
  description?: string;
  avgRating?: number | null; // làm thêm: điểm đánh giá trung bình (1 chữ số thập phân), null khi chưa có
  reviewCount?: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Bánh quy bơ Đan Mạch",
    price: 135000,
    image: "/images/banh-quy-bo.jpg",
    category: "Bánh nướng",
    stock: 15,
    description:
      "Hộp bánh quy bơ giòn tan nướng theo công thức Đan Mạch truyền thống, thơm lừng vị bơ sữa nguyên chất.",
  },
  {
    id: 2,
    name: "Kẹo dẻo gấu trái cây",
    price: 45000,
    image: "/images/keo-deo-trai-cay.jpg",
    category: "Kẹo dẻo",
    stock: 24,
    description:
      "Kẹo dẻo hình gấu nhiều màu sắc với hương nước ép cam, dâu, táo và chanh tươi mát, dẻo mềm vui miệng.",
  },
  {
    id: 3,
    name: "Socola tươi Truffle Bỉ",
    price: 165000,
    image: "/images/socola-tuoi.jpg",
    category: "Socola",
    stock: 0,
    description:
      "Viên socola tươi thủ công phủ socola đen nguyên chất kiểu Bỉ, nhân ganache mềm tan ngay đầu lưỡi.",
  },
  {
    id: 4,
    name: "Bánh Mochi dâu tây nhân đậu đỏ",
    price: 85000,
    image: "/images/banh-mochi-dau.jpg",
    category: "Bánh lạnh",
    stock: 12,
    description:
      "Vỏ bánh nếp Nhật dẻo mịn ôm trọn nhân đậu đỏ ngọt dịu cùng trái dâu tây tươi mọng nước bên trong.",
  },
  {
    id: 5,
    name: "Bánh bông lan mật ong Castella",
    price: 95000,
    image: "/images/bong-lan-kem.jpg",
    category: "Bánh nướng",
    stock: 4,
    description:
      "Bánh bông lan Castella nướng vàng ươm, cốt bánh xốp mềm ẩm mịn quyện hương mật ong tự nhiên.",
  },
  {
    id: 6,
    name: "Hộp Macaron Pháp nhiều vị",
    price: 180000,
    image: "/images/macaron-phap.jpg",
    category: "Bánh lạnh",
    stock: 3,
    description:
      "Bộ sưu tập bánh Macaron Pháp vỏ hạnh nhân giòn nhẹ kết hợp nhân kem chanh vàng, dâu rừng và trà xanh.",
  },
];
