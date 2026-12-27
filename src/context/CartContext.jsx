import { createContext, useContext, useCallback, useState, useEffect } from 'react'
import { useStored } from '../hooks/useStored'
const CartContext = createContext()
export const useCart = () => useContext(CartContext)
export function CartProvider({ children }) {
  const [cart, setCart] = useStored('cart', [])
  const [favorites, setFavorites] = useStored('favorites', [])
  const [notice, setNotice] = useState(null)
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 3000)
    return () => clearTimeout(timer)
  }, [notice])
  const addToCart = useCallback(
    (product, qty = 1) => {
      setCart((items) =>
        items.some((item) => item.id === product.id)
          ? items.map((item) => (item.id === product.id ? { ...item, qty: item.qty + qty } : item))
          : [...items, { ...product, qty }],
      )
      setNotice({ message: 'В корзине · ' + product.name })
    },
    [setCart],
  )
  const toggle = useCallback(
    (id) => setFavorites((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])),
    [setFavorites],
  )
  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id))
  }
  function updateQuantity(id, qty) {
    if (qty > 0) setCart(cart.map((item) => (item.id === id ? { ...item, qty } : item)))
  }
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0)
  const count = cart.reduce((sum, item) => sum + item.qty, 0)
  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart: () => setCart([]),
        favorites,
        toggle,
      }}
    >
      {children}
      {notice && (
        <div role="status" className="toast">
          {notice.message}
        </div>
      )}
    </CartContext.Provider>
  )
}
