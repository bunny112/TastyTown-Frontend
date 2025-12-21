import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart(prev => {
      const exist = prev.find(p => p._id === item._id);
      if (exist) {
        return prev.map(p =>
          p._id === item._id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const increaseQty = id =>
    setCart(cart.map(i => i._id === id ? { ...i, quantity: i.quantity + 1 } : i));

  const decreaseQty = id =>
    setCart(cart.map(i =>
      i._id === id ? { ...i, quantity: i.quantity - 1 } : i
    ).filter(i => i.quantity > 0));

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, increaseQty, decreaseQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
