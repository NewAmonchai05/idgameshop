import React, { useEffect, useState } from "react";
import "./index.css";

import Header from "./components/HeaderModern";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AllProducts from "./pages/AllProducts";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/CheckoutModern";
import HowToOrder from "./pages/HowToOrder";
import Articles from "./pages/Articles";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import OrderSuccess from "./pages/OrderSuccess";

import { fetchProducts } from "./data/api";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [buyQuantity, setBuyQuantity] = useState(1);

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState("");

  const [cart, setCart] = useState([]);
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (e) {
        console.error(e);
        alert("โหลดสินค้าจาก json-server ไม่สำเร็จ (เช็คว่า npm run api เปิดอยู่ไหม)");
      } finally {
        setLoadingProducts(false);
      }
    })();
  }, []);

  const handleNavClick = (e, page) => {
    if (e) e.preventDefault();
    setCurrentPage(page);
    setNotice("");
    window.scrollTo(0, 0);
  };

  const handleOpenDetail = (game) => {
    setSelectedProduct(game);
    setBuyQuantity(1);
    setCurrentPage("product-detail");
    window.scrollTo(0, 0);
  };

  const login = (email, password) => {
    if (email === "demo@demo.com" && password === "demo123") {
      setIsAuthenticated(true);
      setUser({ email: "demo@demo.com", name: "Demo User" });
      setNotice("");
      setCurrentPage("home");
      return { ok: true };
    }
    return { ok: false, message: "ข้อมูลไม่ถูกต้อง" };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCart([]);
    setCurrentPage("home");
  };

  const addToCart = (product, quantity = 1) => {
    if (!isAuthenticated) {
      setNotice("เราจะไม่เก็บประวัติการสั่งซื้อของคุณ หากไม่ได้เข้าสู่ระบบ คลิกที่นี่เพื่อเข้าสู่ระบบ");
      setCurrentPage("login");
      return false;
    }
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + quantity } : p));
      }
      return [...prev, { ...product, qty: quantity }];
    });
    setNotice("");
    return true;
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleCompleteOrder = () => {
    const total = cart.length > 0
      ? (cart.reduce((s, i) => s + (Number(i.price) || 0) * i.qty, 0) + 30).toFixed(2)
      : (Number(selectedProduct?.price || 0) * buyQuantity + 30).toFixed(2);
    setOrderData({ total, items: cart.length > 0 ? cart : [selectedProduct] });
    setCart([]);
    setCurrentPage("order-success");
    window.scrollTo(0, 0);
  };

  const increaseQuantity = () => setBuyQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setBuyQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="min-h-screen text-white bg-slate-950">
      <Header
        currentPage={currentPage}
        onNav={handleNavClick}
        onLogo={(e) => handleNavClick(e, "home")}
        isAuthenticated={isAuthenticated}
        user={user}
        cartCount={cart.reduce((s, i) => s + (i.qty || 0), 0)}
        onLogout={logout}
        onOpenCart={() => setCurrentPage("cart")}
        onOpenLogin={() => setCurrentPage("login")}
      />

      <main className="container mx-auto px-4 py-8">
        {notice && (
          <div className="mb-4 p-3 neon-border rounded-md text-sm bg-opacity-5">{notice}</div>
        )}

        {loadingProducts && (
          <div className="container-max mx-auto p-4">กำลังโหลดสินค้า...</div>
        )}

        {!loadingProducts && (
          <>
            {currentPage === "home" && (
              <Home
                products={products}
                onNav={handleNavClick}
                onOpenDetail={handleOpenDetail}
                onBuy={(p) => addToCart(p, 1)}
              />
            )}

            {currentPage === "all-products" && (
              <AllProducts
                products={products}
                onOpenDetail={handleOpenDetail}
                onBuy={(p) => addToCart(p, 1)}
              />
            )}

            {currentPage === "product-detail" && (
              <ProductDetail
                selectedProduct={selectedProduct}
                buyQuantity={buyQuantity}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                onBuyNow={() => {
                  if (!isAuthenticated) {
                    setNotice("เราจะไม่เก็บประวัติการสั่งซื้อของคุณ หากไม่ได้เข้าสู่ระบบ คลิกที่นี่เพื่อเข้าสู่ระบบ");
                    setCurrentPage("login");
                    return;
                  }
                  addToCart(selectedProduct, buyQuantity);
                  setCurrentPage("checkout");
                }}
                onAddToCart={() => addToCart(selectedProduct, buyQuantity)}
              />
            )}

            {currentPage === "checkout" && (
              <Checkout
                selectedProduct={selectedProduct}
                cart={cart}
                buyQuantity={buyQuantity}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                onBackToDetail={() => setCurrentPage("product-detail")}
                isAuthenticated={isAuthenticated}
                onRequireLogin={() => setCurrentPage("login")}
                onCompleteOrder={handleCompleteOrder}
              />
            )}

            {currentPage === "how-to-order" && <HowToOrder onNav={handleNavClick} />}
            {currentPage === "articles" && <Articles />}
            {currentPage === "contact" && <Contact />}
            {currentPage === "login" && (
              <Login onLogin={login} demo={{ email: 'demo@demo.com', password: 'demo123' }} />
            )}
            {currentPage === "cart" && (
              <Cart cart={cart} removeFromCart={removeFromCart} onProceed={() => setCurrentPage('checkout')} />
            )}

            {currentPage === "order-success" && (
              <OrderSuccess onReturnHome={() => setCurrentPage('home')} orderData={orderData} />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
