import React, { useMemo, useState } from "react";
import { TagIcon } from "../components/Icons";

export default function Checkout({
  selectedProduct,
  cart = [],
  buyQuantity,
  increaseQuantity,
  decreaseQuantity,
  onBackToDetail,
  isAuthenticated,
  onRequireLogin,
  onCompleteOrder,
}) {
  const items = useMemo(() => {
    if (selectedProduct) return [{ ...selectedProduct, qty: buyQuantity }];
    return cart;
  }, [selectedProduct, cart, buyQuantity]);

  const subtotal = items.reduce((s, i) => s + (Number(i.price) || 0) * (i.qty || 1), 0);
  const total = subtotal.toFixed(2);

  if (items.length === 0) return (
    <div className="max-w-3xl mx-auto p-6 neon-border rounded text-center">ตะกร้าว่าง</div>
  );

  const [method, setMethod] = useState("bank");

  return (
    <div className="max-w-5xl mx-auto neon-border p-6 rounded-lg">
      <div className="text-sm text-gray-400 mb-4">ตะกร้า &gt; <strong>ข้อมูลการจัดส่ง</strong> &gt; ชำระเงิน</div>

      <div className="grid desktop-grid gap-6">
        <div>
          <div className="mb-4">
            <h3 className="text-lg font-semibold">ข้อมูลสำหรับจัดส่งสินค้า</h3>
            <input type="email" placeholder="อีเมล *" className="w-full p-3 mt-2 input-ghost" />
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-semibold">ข้อมูลเพิ่มเติม</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
              <input type="text" placeholder="ชื่อจริง *" className="p-3 input-ghost" />
              <input type="text" placeholder="นามสกุล *" className="p-3 input-ghost" />
            </div>
            <input type="text" placeholder="Facebook , ID:Line หรือ เบอร์โทรศัพทร์ *" className="w-full p-3 mt-3 input-ghost" />
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-semibold">วิธีการชำระเงิน</h3>
            <div className="flex gap-3 mt-3">
              <button onClick={() => setMethod("bank")} className={`px-4 py-2 rounded ${method==='bank'? 'neon-border':'bg-gray-900/20'}`}>โอนผ่านธนาคาร</button>
              <button onClick={() => setMethod("qr")} className={`px-4 py-2 rounded ${method==='qr'? 'neon-border':'bg-gray-900/20'}`}>จ่ายด้วย QR</button>
            </div>

            <div className="mt-4">
              {method === 'bank' && (
                <div className="p-4 neon-border rounded">ธนาคาร : กรุงไทย บัญชีเลขที่ : 701-380-7370 ( ชื่อบัญชี : นาย อมรชัย จำปาเงิน )</div>
              
              )}

              {method === 'qr' && (
                <div className="p-4 neon-border rounded text-center">
                  <img src="/images/QRCode.jpg" alt="QR Code" className="w-full max-w-xs mx-auto rounded" />
                  <p className="text-sm text-gray-400 mt-3">สแกน QR Code เพื่อชำระเงิน</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between mt-6">
            <a href="#" className="text-sm text-gray-300" onClick={(e)=>{e.preventDefault(); onBackToDetail && onBackToDetail();}}>&lt; กลับไปยังตะกร้า</a>
            {isAuthenticated ? (
              <button onClick={onCompleteOrder} className="btn-cyber">ยืนยันและชำระเงิน ฿ {total}</button>
            ) : (
              <div className="text-right">
                <div className="text-sm text-yellow-300 mb-2">เราจะไม่เก็บประวัติการสั่งซื้อของคุณ หากไม่ได้เข้าสู่ระบบ</div>
                <button onClick={onRequireLogin} className="btn-cyber">เข้าสู่ระบบเพื่อชำระเงิน</button>
              </div>
            )}
          </div>
        </div>

        <aside>
          <div className="neon-border p-4 rounded space-y-4">
            <h4 className="font-semibold">สรุปคำสั่งซื้อ</h4>
            {items.map((it) => (
              <div key={it.id} className="flex items-center gap-3">
                <img src={it.image} className="w-16 h-16 object-cover rounded" alt={it.name} />
                <div className="flex-1">
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-gray-400">จำนวน: {it.qty || 1}</div>
                </div>
                <div className="font-semibold">฿ {(Number(it.price) * (it.qty || 1)).toFixed(2)}</div>
              </div>
            ))}

            <div className="border-t border-gray-700 pt-3 text-sm">
              <div className="flex justify-between mt-3 font-semibold text-lg"><span>รวมทั้งหมด</span><span>฿ {total}</span></div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
