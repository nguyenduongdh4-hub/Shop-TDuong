import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import type { Review } from "../types/api";
import { getReviews, saveReview } from "../services/reviewService";
import { getErrorMessage } from "../services/api";
import { useAuth } from "../hooks/useAuth";
import { formatRating } from "../utils/format";
import RatingStars from "./RatingStars";

type Props = {
  productId: number;
  avgRating?: number | null;
  reviewCount?: number;
  onSaved: () => void; // tải lại sản phẩm để cập nhật điểm trung bình
};

// Làm thêm: danh sách đánh giá + form viết đánh giá (chỉ hiện khi đã đăng nhập)
export default function ProductReviews({ productId, avgRating, reviewCount = 0, onSaved }: Props) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0); // tăng lên để tải lại danh sách sau khi gửi

  // Trang chi tiết gắn key={productId}: đổi sản phẩm thì component tạo mới, state tự về mặc định
  useEffect(() => {
    getReviews(productId)
      .then((data) => {
        setReviews(data);
        setLoadError("");
      })
      .catch((err) => setLoadError(getErrorMessage(err)));
  }, [productId, reloadKey]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setMessage("");
    try {
      await saveReview(productId, rating, comment);
      setMessage("Cảm ơn bạn, đánh giá đã được lưu");
      setComment("");
      setReloadKey((k) => k + 1);
      onSaved();
    } catch (err) {
      setError(getErrorMessage(err)); // chưa nhận hàng: 403 từ server
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container reviews" aria-labelledby="reviews-title">
      <div className="reviews-head">
        <h2 id="reviews-title" className="section-title">
          Khách nói gì về món này
        </h2>
        {reviewCount > 0 && avgRating ? (
          <p className="reviews-score">
            <strong>{formatRating(avgRating)}</strong>
            <RatingStars value={avgRating} />
            <span>{reviewCount} đánh giá</span>
          </p>
        ) : null}
      </div>

      <div className="reviews-layout">
        {user ? (
          <form className="form review-form" onSubmit={handleSubmit} noValidate>
            <h3>Viết đánh giá</h3>
            <fieldset className="star-picker">
              <legend>Bạn chấm mấy sao?</legend>
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className={n <= rating ? "on" : ""}>
                  <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
                  <span aria-hidden="true">★</span>
                  <span className="sr-only">{n} sao</span>
                </label>
              ))}
            </fieldset>
            <label>
              Nhận xét
              <textarea
                rows={4}
                maxLength={500}
                value={comment}
                placeholder="Bánh có ngon không, giao có đúng hẹn không..."
                onChange={(e) => setComment(e.target.value)}
              />
              <small className="hint">{comment.length}/500 ký tự. Gửi lại sẽ thay đánh giá cũ của bạn.</small>
            </label>
            {error && (
              <p className="error form-server-error" role="alert">
                {error}
              </p>
            )}
            {message && (
              <p className="form-success" role="status">
                {message}
              </p>
            )}
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? "Đang gửi..." : "Gửi đánh giá"}
            </button>
          </form>
        ) : (
          <p className="review-login">
            <Link to="/login" className="table-link">
              Đăng nhập
            </Link>{" "}
            để đánh giá món bạn đã mua và nhận hàng.
          </p>
        )}

        <div className="review-list">
          {loadError && <p className="error">{loadError}</p>}
          {!reviews ? (
            !loadError && <p className="review-empty">Đang tải đánh giá...</p>
          ) : reviews.length === 0 ? (
            <p className="review-empty">Chưa có đánh giá nào. Khách mua đầu tiên hãy chấm điểm nhé.</p>
          ) : (
            reviews.map((r) => (
              <article key={r.id} className="review-item">
                <div className="review-item-head">
                  <strong>{r.fullName}</strong>
                  <RatingStars value={r.rating} />
                  <time dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleDateString("vi-VN")}</time>
                </div>
                {r.comment && <p>{r.comment}</p>}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
