import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { products } from "./data/products";
import { filterProducts } from "./utils/product";
import "./App.css";

function App() {
  const cheapProducts = filterProducts(products, {
    maxPrice: 100000,
    sort: "asc",
  });
  const bakedCakes = filterProducts(products, { category: "Bánh nướng" });
  const lowStockProducts = products.filter(
    (p) => p.stock >= 1 && p.stock <= 5
  );

  return (
    <>
      <Header />
      <main>
        <Banner />
        <CategoryList items={products} />
        <div id="products" className="product-sections">
          <ProductList title="Sản phẩm nổi bật" items={products} />
          <ProductList
            title="Bánh kẹo giá dưới 100.000 đ"
            items={cheapProducts}
          />
          <ProductList title="Bánh nướng thơm ngon" items={bakedCakes} />
          <ProductList
            title="Sản phẩm sắp hết hàng"
            items={lowStockProducts}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
