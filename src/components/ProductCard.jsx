import React from "react";

export default function ProductCard({ game, onOpenDetail, onBuy }) {
  return (
    <div
      className="bg-gray-900/30 neon-border rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200 relative group"
      onClick={() => onOpenDetail(game)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-48">
        <img 
          src={game.image} 
          alt={game.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
        />
        
        {/* Badge */}
        <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
          ใหม่
        </div>
        
        {/* Discount Badge (optional) */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-2 py-1 rounded text-xs font-bold">
          -10%
        </div>
      </div>

      {/* Content */}
      <div className="p-4 bg-gray-950">
        <h3 className="font-semibold text-base line-clamp-2 text-white mb-2">{game.name}</h3>
        
        {/* Price Section */}
        <div className="mb-3">
          <div className="flex items-center gap-2">
            <p className="text-gray-500 line-through text-sm">฿ {(Number(game.price) * 1.1).toFixed(2)}</p>
            <p className="text-lg font-bold text-blue-400">฿ {Number(game.price).toFixed(2)}</p>
          </div>
          <p className="text-xs text-green-400 font-semibold">ประหยัด ฿ {(Number(game.price) * 0.1).toFixed(2)}</p>
        </div>

        {/* Button */}
        <button
          className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-2 px-3 rounded transition-all duration-200 text-sm"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(game);
          }}
        >
          สั่งสินค้า
        </button>
      </div>
    </div>
  );
}
