import React from "react";

export default function Footer() {
  return (
    <footer className="mt-16 py-8 text-center text-gray-400 text-sm border-t border-gray-700 bg-gradient-to-t from-black/50 to-transparent">
      <div className="container mx-auto">
        <h2 className="font-bold text-lg bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent mb-2">ID Game Shop</h2>
        <p className="mb-3">© 2026 ID Game Shop. All Rights Reserved.</p>
        <p className="text-xs text-gray-600">✓ ปลอดภัย  •  ✓ รับประกัน  •  ✓ ตอบกลับ 24/7</p>
      </div>
    </footer>
  );
}