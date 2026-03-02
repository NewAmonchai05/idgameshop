import React from "react";

export default function Cart({ cart = [], removeFromCart, onProceed }) {
  const total = cart.reduce((s, i) => s + (Number(i.price) || 0) * i.qty, 0).toFixed(2);

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-2xl font-semibold text-accent mb-6">ตะกร้าสินค้า</h2>
      
      {cart.length === 0 ? (
        <div className="neon-border p-6 rounded-lg text-center text-gray-400">
          ตะกร้าว่าง - <a href="#" className="text-primary hover:text-primary/80">กลับไปเลือกสินค้า</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="neon-border p-4 rounded-lg flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{item.name}</h3>
                  <p className="text-sm text-gray-400">ราคา: ฿ {Number(item.price).toFixed(2)}</p>
                  <p className="text-sm text-primary font-bold mt-1">จำนวน: {item.qty} ชิ้น</p>
                </div>
                
                <div className="text-right">
                  <div className="font-semibold text-lg text-accent">฿ {(item.price * item.qty).toFixed(2)}</div>
                  <button 
                    className="mt-2 text-sm text-red-500 hover:text-red-400 transition" 
                    onClick={() => removeFromCart(item.id)}
                  >
                    ลบออก
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="neon-border p-4 rounded-lg h-fit bg-gradient-to-br from-gray-800/50 to-gray-900/50">
            <h3 className="text-lg font-semibold text-white mb-4">สรุปการสั่งซื้อ</h3>
            
            <div className="space-y-2 mb-4 border-t border-gray-700 pt-3">
              <div className="flex justify-between text-gray-300">
                <span>จำนวนสินค้า:</span>
                <span className="font-semibold">{cart.reduce((sum, item) => sum + item.qty, 0)} ชิ้น</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>จำนวนรายการ:</span>
                <span className="font-semibold">{cart.length} รายการ</span>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-3 mb-4">
              <div className="flex justify-between text-lg font-bold text-white">
                <span>รวมทั้งหมด:</span>
                <span className="text-accent">฿ {total}</span>
              </div>
            </div>

            <button 
              onClick={onProceed}
              className="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition"
            >
              ไปชำระเงิน
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
