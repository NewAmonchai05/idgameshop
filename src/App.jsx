import React, { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AllProducts from "./pages/AllProducts";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";
import HowToOrder from "./pages/HowToOrder";
import Articles from "./pages/Articles";
import Contact from "./pages/Contact";

import { fetchProducts } from "./data/api";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [buyQuantity, setBuyQuantity] = useState(1);
  const [cart, setCart] = useState([]);

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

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
    window.scrollTo(0, 0);
  };

  const handleOpenDetail = (game) => {
    setSelectedProduct(game);
    setBuyQuantity(1);
    setCurrentPage("product-detail");
    window.scrollTo(0, 0);
  };

  const handleBuyFromCard = (game) => {
    setSelectedProduct(game);
    setBuyQuantity(1);
    setCurrentPage("checkout");
    window.scrollTo(0, 0);
  };

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    
    const existingItem = cart.find(item => item.id === selectedProduct.id);
    
    if (existingItem) {
      // If product already in cart, add to the quantity
      setCart(cart.map(item =>
        item.id === selectedProduct.id
          ? { ...item, qty: item.qty + buyQuantity }
          : item
      ));
    } else {
      // If new product, add it to cart
      setCart([...cart, {
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        image: selectedProduct.image,
        qty: buyQuantity
      }]);
    }
    
    alert(`เพิ่มสินค้า ${selectedProduct.name} จำนวน ${buyQuantity} ชิ้นลงในตะกร้าแล้ว`);
    setBuyQuantity(1);
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      alert("กรุณาเลือกสินค้าก่อนชำระเงิน");
      return;
    }
    setCurrentPage("checkout");
    window.scrollTo(0, 0);
  };

  const handleBuyNow = () => {
    if (!selectedProduct) return;
    
    // Clear cart and add only current product
    setCart([{
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      qty: buyQuantity
    }]);
    
    setCurrentPage("checkout");
    window.scrollTo(0, 0);
  };

  const increaseQuantity = () => setBuyQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setBuyQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="app-container">
      <Header
        currentPage={currentPage}
        onNav={handleNavClick}
        onLogo={(e) => handleNavClick(e, "home")}
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
      />

      {loadingProducts && (
        <div style={{ maxWidth: 1100, margin: "30px auto", padding: "0 20px" }}>
          กำลังโหลดสินค้า...
        </div>
      )}

      {!loadingProducts && (
        <>
          {currentPage === "home" && (
            <Home
              products={products}
              onNav={handleNavClick}
              onOpenDetail={handleOpenDetail}
              onBuy={handleBuyFromCard}
            />
          )}

          {currentPage === "all-products" && (
            <AllProducts
              products={products}
              onOpenDetail={handleOpenDetail}
              onBuy={handleBuyFromCard}
            />
          )}

          {currentPage === "product-detail" && (
            <ProductDetail
              selectedProduct={selectedProduct}
              buyQuantity={buyQuantity}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              onBuyNow={handleBuyNow}
              onAddToCart={handleAddToCart}
            />
          )}

          {currentPage === "cart" && (
            <Cart
              cart={cart}
              removeFromCart={handleRemoveFromCart}
              onProceed={handleProceedToCheckout}
            />
          )}

          {currentPage === "checkout" && (
            <Checkout
              cart={cart}
              removeFromCart={handleRemoveFromCart}
              onBackToCart={() => setCurrentPage("cart")}
            />
          )}

          {currentPage === "how-to-order" && <HowToOrder onNav={handleNavClick} />}
          {currentPage === "articles" && <Articles />}
          {currentPage === "contact" && <Contact />}
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;