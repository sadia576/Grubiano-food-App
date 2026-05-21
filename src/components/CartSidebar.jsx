import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

function CartItem({ item }) {
  const { increment, decrement, removeItem } = useCart();

  return (
    <div className="flex gap-3 py-4 border-b border-[#f5eeee] items-start last:border-0">
      {/* Emoji thumb */}
      <div className="w-14 h-14 bg-lightbg rounded-xl flex items-center justify-center 
                      text-3xl flex-shrink-0">
        {item.emoji}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm text-chezdark leading-snug mb-0.5 font-dm truncate">
          {item.name}
        </h4>
        <p className="text-red-brand font-bold text-sm font-dm">
          Rs. {(item.price * item.qty).toLocaleString()}
          <span className="text-chezgray font-normal text-xs ml-1">
            (Rs. {item.price.toLocaleString()} each)
          </span>
        </p>

        {/* Quantity controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => decrement(item.id)}
            className="w-7 h-7 rounded-lg border-[1.5px] border-red-brand text-red-brand 
                       font-bold text-base flex items-center justify-center 
                       hover:bg-red-brand hover:text-white transition-all duration-150 
                       active:scale-95"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="font-bold text-sm min-w-[20px] text-center text-chezdark font-dm">
            {item.qty}
          </span>
          <button
            onClick={() => increment(item.id)}
            className="w-7 h-7 rounded-lg border-[1.5px] border-red-brand text-red-brand 
                       font-bold text-base flex items-center justify-center 
                       hover:bg-red-brand hover:text-white transition-all duration-150 
                       active:scale-95"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={() => removeItem(item.id)}
        className="text-gray-300 hover:text-red-brand hover:bg-red-50 p-1.5 rounded-lg 
                   transition-all duration-150 flex-shrink-0 mt-0.5"
        aria-label={`Remove ${item.name}`}
      >
        🗑
      </button>
    </div>
  );
}

export default function CartSidebar() {
  const {
    items, isOpen, closeCart,
    subtotal, deliveryFee, total,
    clearCart, cartCount,
  } = useCart();
  const { showToast } = useToast();

  // Lock body scroll when cart open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleCheckout = () => {
    showToast('🎉 Order placed! Estimated delivery: 25-30 min');
    clearCart();
    closeCart();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[2000] backdrop-blur-sm"
        onClick={closeCart}
        aria-label="Close cart"
      />

      {/* Panel */}
      <aside
        className="fixed top-0 right-0 h-full w-[380px] max-w-[100vw] bg-white z-[2001] 
                   flex flex-col shadow-2xl animate-slide-in-right"
        role="dialog"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-chezdark border-b border-red-brand/30">
          <div>
            <h3 className="font-playfair text-xl text-white font-bold">
              Your Cart 🛒
            </h3>
            {cartCount > 0 && (
              <p className="text-xs text-gray-400 font-dm mt-0.5">
                {cartCount} item{cartCount !== 1 ? 's' : ''} selected
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-gray-400 hover:text-red-brand font-dm 
                           transition-colors px-2 py-1 rounded hover:bg-white/10"
              >
                Clear all
              </button>
            )}
            <button
              onClick={closeCart}
              className="w-8 h-8 rounded-lg flex items-center justify-center 
                         text-gray-300 hover:bg-charcoal hover:text-white 
                         transition-all duration-150 text-lg"
              aria-label="Close cart"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 cart-scroll">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full 
                            text-chezgray gap-3 py-16">
              <span className="text-6xl opacity-30">🛒</span>
              <p className="font-semibold text-[#4a3535] font-dm">Your cart is empty</p>
              <p className="text-sm font-dm text-center">
                Add your favourite dishes and we'll have them to you in no time!
              </p>
              <button
                onClick={closeCart}
                className="mt-2 btn-primary"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div>
              {items.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer / Totals */}
        {items.length > 0 && (
          <div className="border-t border-[#f0e0e0] bg-lightbg px-6 py-5">
            {/* Promo field */}
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="Promo code (try CHEZY20)"
                className="flex-1 border border-[#e0cece] rounded-lg px-3 py-2 text-sm 
                           font-dm text-chezdark placeholder:text-gray-400 outline-none 
                           focus:border-red-brand transition-colors bg-white"
              />
              <button
                className="px-3 py-2 bg-charcoal text-white text-sm font-semibold 
                           rounded-lg font-dm hover:bg-red-brand transition-colors"
              >
                Apply
              </button>
            </div>

            {/* Totals */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm font-dm text-chezgray">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-dm text-chezgray">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-green-600 font-semibold' : ''}>
                  {deliveryFee === 0 ? 'Free' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-dm text-chezgray">
                <span>Taxes (5%)</span>
                <span>Rs. {Math.round(subtotal * 0.05).toLocaleString()}</span>
              </div>
              <div
                className="flex justify-between font-bold text-base text-chezdark 
                           border-t border-[#ddd] pt-2.5 mt-1 font-dm"
              >
                <span>Total</span>
                <span className="text-red-brand font-playfair text-xl">
                  Rs. {(total + Math.round(subtotal * 0.05)).toLocaleString()}
                </span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-red-brand hover:bg-red-light text-white font-bold 
                         py-4 rounded-xl font-dm text-[15px] transition-all duration-200 
                         hover:-translate-y-0.5 active:scale-[0.98] shadow-lg shadow-red-brand/30"
            >
              Place Order →
            </button>

            <p className="text-center text-xs text-gray-400 font-dm mt-3">
              🔒 Secure checkout · Cash on delivery available
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
