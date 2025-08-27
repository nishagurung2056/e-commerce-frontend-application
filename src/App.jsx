import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {
  const [page, setPage] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="App">
      <Header setPage={setPage} />
      {page === "products" && <ProductList setPage={setPage} setSelectedProduct={setSelectedProduct} />}
      {page === "productDetail" && <ProductDetail product={selectedProduct} />}
      {page === "cart" && <Cart />}
      {page === "checkout" && <Checkout />}
    </div>
  );
}

export default App;

