import React from "react";

export default function Articles() {
  const articleData = [
    { id: 1, category: "ข่าวสาร", title: "เสียงแห่งโชคชะตาได้ดังก้องทั่วทั้งอาณาจักร เมื่อ Ragnarok: The New World เปิดตัวอย่างเป็นทางการ 15 มกราคม พ.ศ. 2569...", author: "Addmin", date: "15 มกราคม 2569", image: "/images/ragnarok.jpg" },
    { id: 2, category: "ข่าวสาร", title: "มหากาพย์บทใหม่กำลังจะถูกเปิดผนึก เมื่อโลกแห่ง Teyvat สั่นสะเทือน Genshin Impact เวอร์ชัน 4.6 ...", author: "Addmin", date: "23 เมษายน 2567", image: "/images/genshinimpact.jpg" },
    { id: 3, category: "วิธีใช้งาน", title: "Blue Archive (Global) – วิธีเข้าสู่ระบบด้วย Nexon ID วิธีเปลี่ยนอีเมล และรหัสผ่าน", author: "Addmin", date: "27 มกราคม 2565", image: "/images/bluearchive.jpg" }
  ];

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-3xl font-semibold text-accent mb-6">บทความ</h2>
      <div className="flex flex-col md:flex-row gap-6">
        <aside className="md:w-1/4 bg-gray-900/20 neon-border p-4 rounded">
          <div className="mb-6">
            <h3 className="text-lg mb-2">ค้นหา</h3>
            <div className="flex gap-2">
              <input type="text" placeholder="ค้นหา.." className="flex-1 p-2 bg-transparent neon-border rounded" />
              <button type="button" className="btn-cyber px-3">🔍</button>
            </div>
          </div>
          <div>
            <h3 className="text-lg mb-2">หมวดหมู่</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-accent rounded-full"></span> ข่าวสาร 📰 <span className="ml-auto">(99+)</span></li>
              <li className="flex items-center gap-2"><span className="w-2 h-2 bg-accent rounded-full"></span> วิธีใช้งานสินค้า 📄 <span className="ml-auto">(34)</span></li>
            </ul>
          </div>
        </aside>
        <main className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articleData.map((article) => (
              <div key={article.id} className="bg-gray-900/30 neon-border rounded overflow-hidden">
                <img src={article.image} alt="article cover" className="w-full h-40 object-cover" />
                <div className="p-4">
                  <span className="text-xs text-accent">{article.category}</span>
                  <h4 className="font-semibold text-lg mt-1">{article.title}</h4>
                  <div className="text-sm text-gray-400 flex gap-2 mt-1">
                    <span>👤 {article.author}</span>
                    <span>📅 {article.date}</span>
                  </div>
                  <a href="#" className="mt-3 inline-block text-accent text-sm" onClick={(e)=>e.preventDefault()}>อ่านเพิ่มเติม 📌</a>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}