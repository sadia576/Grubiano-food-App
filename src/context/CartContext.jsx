import React, { createContext, useContext, useReducer, useCallback } from 'react';

// ─── Initial State ────────────────────────────────────────────────────────────
const initialState = {
  items: [],
  isOpen: false,
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {

    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] };
    }

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };

    case 'INCREMENT':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };

    case 'DECREMENT': {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.qty <= 1) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload) };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty - 1 } : i
        ),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'OPEN_CART':
      return { ...state, isOpen: true };

    case 'CLOSE_CART':
      return { ...state, isOpen: false };

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Derived values
  const cartCount    = state.items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal     = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee  = state.items.length > 0 ? 150 : 0;
  const total        = subtotal + deliveryFee;

  // Actions
  const addItem      = useCallback((dish) => dispatch({ type: 'ADD_ITEM',    payload: dish }), []);
  const removeItem   = useCallback((id)   => dispatch({ type: 'REMOVE_ITEM', payload: id   }), []);
  const increment    = useCallback((id)   => dispatch({ type: 'INCREMENT',   payload: id   }), []);
  const decrement    = useCallback((id)   => dispatch({ type: 'DECREMENT',   payload: id   }), []);
  const clearCart    = useCallback(()     => dispatch({ type: 'CLEAR_CART'                 }), []);
  const openCart     = useCallback(()     => dispatch({ type: 'OPEN_CART'                  }), []);
  const closeCart    = useCallback(()     => dispatch({ type: 'CLOSE_CART'                 }), []);
  const toggleCart   = useCallback(()     => dispatch({ type: 'TOGGLE_CART'                }), []);

  return (
    <CartContext.Provider value={{
      items: state.items,
      isOpen: state.isOpen,
      cartCount,
      subtotal,
      deliveryFee,
      total,
      addItem,
      removeItem,
      increment,
      decrement,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
