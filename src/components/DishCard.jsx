import React from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const TAG_STYLES = {
  red:    'bg-red-brand text-white',
  orange: 'bg-orange-500 text-white',
  green:  'bg-green-600 text-white',
  blue:   'bg-blue-600 text-white',
  purple: 'bg-purple-600 text-white',
  gold:   'bg-gold text-chezdark',
};

const BG_ACCENTS = {
  Pizza:   'from-red-100/60',
  Burgers: 'from-amber-100/60',
  Pasta:   'from-yellow-100/60',
  Deals:   'from-green-100/60',
};

export default function DishCard({ dish }) {
  const { addItem, items } = useCart();
  const { showToast }     = useToast();

  const cartItem = items.find(i => i.id === dish.id);

  const handleAdd = () => {
    addItem(dish);
    showToast(`🛒 ${dish.name} added to cart!`);
  };

  return (
    <article
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-red-100 
                 hover:shadow-xl transition-all duration-250 hover:-translate-y-1.5 
                 border border-red-brand/5 group flex flex-col"
    >
      {/* Image area */}
      <div className="relative h-44 flex items-center justify-center overflow-hidden"
           style={{ background: `linear-gradient(to bottom right, #fff8f0, #fee2e2)` }}>

        {/* Category tint */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${BG_ACCENTS[dish.category] || 'from-red-50'} to-transparent`}
        />

        {/* Emoji */}
        <img
  src={dish.image}
  alt={dish.name}
  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
/>

        {/* Tag badge */}
        <span
          className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[11px] 
                      font-bold tracking-wide ${TAG_STYLES[dish.tagColor] || TAG_STYLES.red}`}
        >
          {dish.tag}
        </span>

        {/* Veg / Non-veg indicator */}
        <span
          className="absolute top-3 right-3 z-10 w-5 h-5 rounded border-2 
                     flex items-center justify-center text-[10px] font-bold bg-white"
          style={{ borderColor: dish.veg ? '#16a34a' : '#dc2626', color: dish.veg ? '#16a34a' : '#dc2626' }}
          title={dish.veg ? 'Vegetarian' : 'Non-Vegetarian'}
        >
          {dish.veg ? '●' : '●'}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-[15px] text-chezdark mb-1 font-dm leading-snug">
          {dish.name}
        </h3>
        <p className="text-chezgray text-xs leading-relaxed mb-3 font-dm flex-1">
          {dish.desc}
        </p>

        {/* Footer: price + rating + add */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <div className="font-playfair text-xl font-bold text-red-brand">
              Rs. {dish.price.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-gold text-xs font-semibold mt-0.5">
              ★ {dish.rating}
              <span className="text-gray-400 font-normal">({dish.reviews})</span>
            </div>
          </div>

          {/* Add button — shows quantity if already in cart */}
          {cartItem ? (
            <div className="flex items-center gap-2">
              <span className="text-xs text-chezgray font-dm font-medium">
                ×{cartItem.qty} in cart
              </span>
              <button
                onClick={handleAdd}
                className="w-8 h-8 bg-red-brand hover:bg-red-light text-white rounded-lg 
                           text-lg flex items-center justify-center transition-all 
                           duration-200 hover:scale-110 active:scale-95"
                aria-label={`Add another ${dish.name}`}
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="w-9 h-9 bg-red-brand hover:bg-red-light text-white rounded-lg 
                         text-xl flex items-center justify-center transition-all 
                         duration-200 hover:scale-110 active:scale-95 shadow-md 
                         shadow-red-brand/30"
              aria-label={`Add ${dish.name} to cart`}
            >
              +
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
