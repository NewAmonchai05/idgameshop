import React from "react";
import ProductCard from "../components/ProductCard";
import Banner from "../components/Banner";

export default function Home({ products, onNav, onOpenDetail, onBuy }) {
  const recommendedGames = products.slice(4, 10);

  return (
    <>
      <section className="py-8">
        <Banner
          title="ไอดีเกมสดใหม่ทุกวัน"
          subtitle="ปลอดภัย รับประกัน ให้บริการรวดเร็ว"
          ctaText="ดูสินค้าทั้งหมด"
          onCTAClick={(e) => onNav(e, "all-products")}
        />

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-display h1-neon mb-2 glow-pulse">ไอดีเกมใหม่มากมาย รับประกันปลอดภัย</h1>
          <p className="text-lg text-gray-300">Line Ranger, Rov, FIFA Mobile, Steam, Pokamon, Call of Duty</p>
        </div>
      </section>

      <main className="container mx-auto">
        <h2 className="text-2xl font-semibold text-accent mb-6">ไอดีเกมแนะนำ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recommendedGames.map((game) => (
            <ProductCard
              key={`rec-${game.id}`}
              game={game}
              onOpenDetail={onOpenDetail}
              onBuy={onBuy}
            />
          ))}
        </div>
      </main>
    </>
  );
}
