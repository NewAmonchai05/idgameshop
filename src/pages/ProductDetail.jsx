import React, { useEffect, useState } from "react";

export default function ProductDetail({
  selectedProduct,
  buyQuantity,
  increaseQuantity,
  decreaseQuantity,
  onBuyNow,
  onAddToCart,
}) {
  if (!selectedProduct) return null;

  const price = Number(selectedProduct.price).toFixed(2);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div className="grid desktop-grid gap-8">
        <div>
          <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full rounded neon-border float-animate" />
          <div className="flex gap-2 mt-2">
            {[...Array(3)].map((_, i) => (
              <img
                key={i}
                src={selectedProduct.image}
                alt={`thumb${i}`}
                className="w-16 h-16 object-cover rounded neon-border"
              />
            ))}
          </div>
        </div>

        <div className="text-white">
          <h1 className="text-3xl font-semibold mb-2">ไอดีเกม {selectedProduct.name}</h1>
          <p className="text-2xl text-accent font-bold mb-4">฿ {price}</p>

          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={decreaseQuantity}
              className="px-3 py-1 neon-border rounded"
            >
              -
            </button>
            <span className="text-lg">{buyQuantity}</span>
            <button
              onClick={increaseQuantity}
              className="px-3 py-1 neon-border rounded"
            >
              +
            </button>
          </div>

          <div className="flex gap-4 flex-wrap">
            <button onClick={onAddToCart} className="btn-cyber px-6 py-3">
              หยิบใส่ตะกร้า
            </button>
            <button onClick={onBuyNow} className="btn-cyber px-6 py-3">
              ซื้อเลย
            </button>
          </div>

          <div className={`mt-8 reveal ${show? 'show':''}`}>
            <h2 className="text-xl font-semibold mb-2">รายละเอียด</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>ไอดี : {selectedProduct.name}</li>
              <li>เซิร์ฟเวอร์ : เอเชีย</li>
              <li>ล็อกอิน : อีเมล</li>
              <li>อื่น ฯลฯ : ตัวละคร , เพชร , เงินในเกม</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
