import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

import { money } from '../../utils/helpers'
import { Button, Counter, EmptyState } from '../../components/common/UI'
function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart()
  return (
    <div className="between line">
      <img width="82" src={item.imageUrl} alt="" />
      <Link to={'/products/' + item.id}>{item.name}</Link>
      <Counter value={item.qty} onChange={(n) => updateQuantity(item.id, n)} />
      <b>{money(item.price * item.qty)}</b>
      <button onClick={() => removeFromCart(item.id)}>Удалить</button>
    </div>
  )
}
function Checkout({ user }) {
  const { cart, total, clearCart } = useCart()
  const key = 'sora:orders:' + user.email
  const navigate = useNavigate()
  function submit() {
    const orders = JSON.parse(localStorage.getItem(key) || '[]')
    const order = {
      id: crypto.randomUUID(),
      items: cart,
      total,
      date: new Date().toLocaleString('ru-RU'),
    }
    localStorage.setItem(key, JSON.stringify([order, ...orders]))
    clearCart()
    navigate('/profile/orders')
  }
  return (
    <>
      <p>Самовывоз в Алматы · Учебный заказ без оплаты</p>
      <Button onClick={submit}>Оформить заказ</Button>
    </>
  )
}
export default function Cart() {
  const { cart, total, clearCart } = useCart()
  const { user } = useAuth()
  return (
    <>
      <h1>Корзина</h1>
      {cart.length ? (
        <>
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <div className="between">
            <h2>Итого {money(total)}</h2>
            <button onClick={clearCart}>Очистить корзину</button>
          </div>
          {user ? (
            <Checkout user={user} />
          ) : (
            <Link className="btn" to="/login">
              Войти для заказа
            </Link>
          )}
        </>
      ) : (
        <EmptyState message="Корзина пуста">
          <Link to="/products">В каталог →</Link>
        </EmptyState>
      )}
    </>
  )
}
