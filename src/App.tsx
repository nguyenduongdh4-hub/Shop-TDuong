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
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
