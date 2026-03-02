import React from "react";

export default function Header({ currentPage, onNav, onLogo, isAuthenticated, user, cartCount, onLogout, onOpenCart, onOpenLogin }) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-slate-900 to-slate-900/95 border-b border-slate-700 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-8">
          <div onClick={onLogo} className="cursor-pointer h-10 flex items-center glow-pulse">
            <div className="text-2xl font-bold h1-neon">ID Game Shop</div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" onClick={(e)=>onNav(e,'home')} className={`transition ${currentPage==='home'? 'text-accent':'text-slate-300 hover:text-white'}`}>หน้าหลัก</a>
            <a href="#" onClick={(e)=>onNav(e,'all-products')} className={`transition ${currentPage==='all-products'? 'text-accent':'text-slate-300 hover:text-white'}`}>สินค้าทั้งหมด</a>
            <a href="#" onClick={(e)=>onNav(e,'how-to-order')} className={`transition ${currentPage==='how-to-order'? 'text-accent':'text-slate-300 hover:text-white'}`}>วิธีการสั่งซื้อ</a>
            <a href="#" onClick={(e)=>onNav(e,'articles')} className={`transition ${currentPage==='articles'? 'text-accent':'text-slate-300 hover:text-white'}`}>บทความ</a>
            <a href="#" onClick={(e)=>onNav(e,'contact')} className={`transition ${currentPage==='contact'? 'text-accent':'text-slate-300 hover:text-white'}`}>ติดต่อเรา</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-slate-800/50 py-2 px-3 rounded-lg border border-slate-700">
            <span className="text-slate-400 mr-2">🔍</span>
            <input placeholder="ค้นหา" className="bg-transparent outline-none text-sm text-slate-200 placeholder-slate-500" />
          </div>

          <button onClick={onOpenCart} className="relative inline-flex items-center px-4 py-2 rounded-lg btn-cyber font-medium">
            <span className="mr-2">🛒</span>
            <span className="text-sm">ตะกร้า</span>
            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">{cartCount}</span>}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3 ml-2">
              <div className="text-sm text-slate-300">สวัสดี, {user?.name}</div>
              <button onClick={onLogout} className="text-sm text-accent hover:text-blue-300 transition">ออกจากระบบ</button>
            </div>
          ) : (
            <button onClick={onOpenLogin} className="text-sm text-accent hover:text-blue-300 transition font-medium">เข้าสู่ระบบ</button>
          )}
        </div>
      </div>
    </header>
  );
}
