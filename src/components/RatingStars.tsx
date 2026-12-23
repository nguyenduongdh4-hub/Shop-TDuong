type Props = {
  value: number; // 0 - 5, làm tròn tới sao gần nhất
};

// Làm thêm: 5 ngôi sao chỉ để xem; trình đọc màn hình đọc "4,5 trên 5 sao"
export default function RatingStars({ value }: Props) {
  const filled = Math.round(value);
  return (
    <span className="stars" role="img" aria-label={`${value.toLocaleString("vi-VN")} trên 5 sao`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= filled ? "star on" : "star"} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
