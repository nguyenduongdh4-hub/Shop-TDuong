import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import type { Product } from "../../data/products";
import type { Category } from "../../types/api";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";

const EMPTY: ProductInput = { name: "", price: 0, stock: 0, categoryId: 0, image: "", description: "" };

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductInput>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    // shortcut: tải tối đa 50 sản phẩm (giới hạn của API), đủ cho tiệm hiện tại; nhiều hơn thì thêm phân trang
    getProducts({ limit: 50 })
      .then((res) => setProducts(res.items))
      .catch((err) => setError(getErrorMessage(err)));
  };

  useEffect(() => {
    load();
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  const handleChange = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const resetForm = () => {
    setForm(EMPTY);
    setEditingId(null);
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      price: p.price,
      stock: p.stock,
      categoryId: p.categoryId ?? 0,
      image: p.image ?? "",
      description: p.description ?? "",
    });
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);
    try {
      if (editingId) {
        await updateProduct(editingId, form);
        setMessage("Đã cập nhật sản phẩm");
      } else {
        await createProduct(form);
        setMessage("Đã thêm sản phẩm");
      }
      resetForm();
      load(); // tải lại danh sách
    } catch (err) {
      setError(getErrorMessage(err)); // lỗi zod, 401, 403... đều hiện ra đây
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Xóa "${p.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteProduct(p.id);
      setMessage("Đã xóa sản phẩm");
      if (editingId === p.id) resetForm();
      load();
    } catch (err) {
      setError(getErrorMessage(err)); // sản phẩm đã có trong đơn hàng: 409
    }
  };

  return (
    <div className="container page-block admin-page">
      <div className="section-head-row">
        <h2 className="section-title">Quản trị sản phẩm</h2>
        <Link to="/admin/orders" className="back-link">
          Quản trị đơn hàng →
        </Link>
      </div>

      <form className="form admin-form" onSubmit={handleSubmit} noValidate>
        <h3>{editingId ? `Sửa sản phẩm #${editingId}` : "Thêm sản phẩm mới"}</h3>
        <div className="admin-form-grid">
          <label>
            Tên sản phẩm
            <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
          </label>
          <label>
            Danh mục
            <select value={form.categoryId} onChange={(e) => handleChange("categoryId", Number(e.target.value))}>
              <option value={0}>-- Chọn danh mục --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Giá (đ)
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => handleChange("price", Number(e.target.value))}
            />
          </label>
          <label>
            Tồn kho
            <input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => handleChange("stock", Number(e.target.value))}
            />
          </label>
          <label className="admin-form-wide">
            Đường dẫn ảnh
            <input
              value={form.image}
              placeholder="/images/banh-quy-bo.jpg"
              onChange={(e) => handleChange("image", e.target.value)}
            />
          </label>
          <label className="admin-form-wide">
            Mô tả
            <textarea rows={3} value={form.description} onChange={(e) => handleChange("description", e.target.value)} />
          </label>
        </div>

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

        <div className="admin-form-actions">
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Đang lưu..." : editingId ? "Lưu thay đổi" : "Thêm sản phẩm"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={resetForm}>
              Hủy sửa
            </button>
          )}
        </div>
      </form>

      {!products ? (
        <p className="status">Đang tải sản phẩm...</p>
      ) : products.length === 0 ? (
        <p className="empty">Chưa có sản phẩm nào.</p>
      ) : (
        <div className="cart-table-wrap">
          <table className="cart-table admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className={editingId === p.id ? "row-editing" : ""}>
                  <td>{p.id}</td>
                  <td>
                    <Link to={`/products/${p.id}`} className="table-link">
                      {p.name}
                    </Link>
                  </td>
                  <td>{p.category}</td>
                  <td>{formatPrice(p.price)}</td>
                  <td>{p.stock}</td>
                  <td className="admin-row-actions">
                    <button type="button" className="link-btn" onClick={() => startEdit(p)}>
                      Sửa
                    </button>
                    <button type="button" className="link-btn danger" onClick={() => handleDelete(p)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
