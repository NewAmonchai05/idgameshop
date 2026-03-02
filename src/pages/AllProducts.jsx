import React, { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function AllProducts({ products, onOpenDetail, onBuy }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const text = q.trim().toLowerCase();
    if (!text) return products;
    return products.filter((p) => String(p.name).toLowerCase().includes(text));
  }, [q, products]);

  return (
    <div className="container mx-auto py-8">
      <h2 className="text-3xl font-semibold text-accent mb-6">สินค้าทั้งหมด</h2>

      <div className="flex flex-col md:flex-row gap-6">
        <aside className="md:w-1/4 bg-gray-900/20 neon-border p-4 rounded">
          <h3 className="text-lg mb-3">ค้นหา</h3>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="ค้นหาสินค้า..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="flex-1 p-2 bg-transparent neon-border rounded"
            />
            <button
              type="button"
              className="btn-cyber px-3 py-2"
              onClick={() => {}}
            >
              ค้นหา
            </button>
          </div>
        </aside>

        <main className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((game) => (
              <ProductCard
                key={`all-${game.id}`}
                game={game}
                onOpenDetail={onOpenDetail}
                onBuy={onBuy}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}