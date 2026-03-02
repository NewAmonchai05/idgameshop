import React, { useEffect, useState } from "react";

export default function OrderSuccess({ onReturnHome, orderData = {} }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();
  const totalAmount = orderData.total || "0.00";

  return (
    <div className="container mx-auto py-12">
      <div className={`max-w-2xl mx-auto text-center reveal ${show ? 'show' : ''}`}>
        {/* Success Icon */}
        <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-500/20 to-green-400/10 border border-green-400/30 float-animate">
          <svg className="w-10 h-10 text-green-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>

        <h1 className="text-4xl font-display text-green-400 mb-2">การชำระเงินสำเร็จ!</h1>
        <p className="text-gray-300 text-lg mb-6">ขอบคุณที่ใช้บริการของเรา</p>

        <div className="neon-border p-6 rounded-lg mb-6 space-y-4">
          <div className="text-left">
            <div className="text-sm text-gray-400">หมายเลขคำสั่งซื้อ</div>
            <div className="text-xl font-semibold text-accent">{orderId}</div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-300">สถานะ</span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-500/10 text-green-400 border border-green-400/30">
                ✓ เสร็จสิ้น
              </span>
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-300">วิธีการชำระเงิน</span>
              <span className="text-white">โอนผ่านธนาคาร</span>
            </div>

            <div className="flex justify-between items-center text-lg font-semibold pt-3 border-t border-gray-700">
              <span>รวมทั้งหมด</span>
              <span className="text-accent">฿ {totalAmount}</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-500/5 border border-blue-400/20 rounded p-4 mb-6 text-left">
          <h3 className="font-semibold text-blue-300 mb-2">ข้อมูลเพิ่มเติม</h3>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>✓ ปลอดภัย 100% - การธุรกรรมของคุณได้รับการเข้ารหัส</li>
            <li>✓ ข้อมูลสินค้าจะถูกส่งไปยังอีเมลของคุณภายในเวลา 5 นาที</li>
            <li>✓ ติดตามสถานะคำสั่งซื้อได้ที่ "ประวัติการสั่งซื้อ"</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onReturnHome}
            className="btn-cyber px-6 py-3 inline-flex items-center justify-center"
          >
            กลับไปหน้าหลัก
          </button>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="px-6 py-3 neon-border rounded inline-flex items-center justify-center text-gray-300 hover:text-accent transition"
          >
            ดูประวัติการสั่งซื้อ
          </a>
        </div>

        <p className="text-sm text-gray-400 mt-6">หากมีคำถาม โปรดติดต่อ: support@newgamesshop.com</p>
      </div>
    </div>
  );
}
