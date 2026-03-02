import React from "react";

export default function Header({ currentPage, onNav, onLogo, cartCount = 0 }) {
  return (
    <>
      <div className="top-bar">
        <div className="top-bar-content">
          <a href="#" onClick={(e) => e.preventDefault()}>เข้าสู่ระบบ / สมัครสมาชิก</a>
        </div>
      </div>

      <header className="main-header">
        <div className="header-content">
          <div className="logo" onClick={onLogo} style={{ cursor: "pointer" }}>
            🎮 ID Game Shop
          </div>

          <nav className="main-nav">
            <a href="#" className={currentPage === "home" ? "active" : ""} onClick={(e) => onNav(e, "home")}>หน้าหลัก</a>
            <a href="#" className={currentPage === "all-products" ? "active" : ""} onClick={(e) => onNav(e, "all-products")}>สินค้าทั้งหมด</a>
            <a href="#" className={currentPage === "how-to-order" ? "active" : ""} onClick={(e) => onNav(e, "how-to-order")}>วิธีการสั่งซื้อ</a>
            <a href="#" className={currentPage === "articles" ? "active" : ""} onClick={(e) => onNav(e, "articles")}>บทความ</a>
            <a href="#" className={currentPage === "contact" ? "active" : ""} onClick={(e) => onNav(e, "contact")}>ติดต่อเรา</a>
          </nav>

          <div className="header-actions">
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="ค้นหาสินค้า..." />
            </div>
            <div className="icons">
              <span className="icon" title="ตั้งค่า">⚙️</span>
              <span className="icon relative" title="ตะกร้าสินค้า" onClick={(e) => onNav(e, "cart")} style={{ cursor: "pointer" }}>
                🛒
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}