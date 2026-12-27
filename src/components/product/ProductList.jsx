import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Plus, Eye, Star } from 'lucide-react'
import { Modal, Button, Counter } from '../common/UI'
import { useCart } from '../../context/CartContext'
import { money } from '../../utils/helpers'
function RatingStars({ score, reviewsCount }) {
  return (
    <span className="rating">
      <Star size={14} fill="currentColor" />
      {score} ({reviewsCount})
    </span>
  )
}
function Badge({ label, colorScheme }) {
  return <span className={'badge ' + colorScheme}>{label}</span>
}
export function Buy({ product, onClose }) {
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()
  return (
    <div className="row">
      <Counter value={qty} onChange={setQty} />
      <Button
        onClick={() => {
          addToCart(product, qty)
          onClose?.()
        }}
      >
        В корзину · {money(product.price * qty)}
      </Button>
    </div>
  )
}
export const ProductItem = memo(function ProductItem({ product, onAdd, liked, toggle, preview }) {
  if (import.meta.env.DEV) console.debug('ProductItem render', product.id)
  const { id, name, category, imageUrl, price, rating } = product
  const url = '/products/' + id
  return (
    <article
      onClick={(e) => {
        if (!e.target.closest('a,button')) preview(product)
      }}
    >
      <div className="photo">
        <Link to={url}>
          <img src={imageUrl} alt={name} />
        </Link>
        {id <= 2 && (
          <Badge label={id === 1 ? 'Хит' : 'Новинка'} colorScheme={id === 1 ? 'yellow' : 'green'} />
        )}
        <button
          className="like"
          aria-label={'Избранное · ' + name}
          aria-pressed={liked}
          onClick={() => toggle(id)}
        >
          <Heart size={19} fill={liked ? '#e95431' : 'none'} />
        </button>
        <button
          className="eye"
          aria-label={'Быстрый просмотр · ' + name}
          onClick={() => preview(product)}
        >
          <Eye size={18} />
        </button>
      </div>
      <div className="between meta">
        {category}
        <RatingStars score={rating} reviewsCount={30 + id} />
      </div>
      <Link to={url}>
        <strong>{name}</strong>
      </Link>
      <div className="between">
        <b>{money(price)}</b>
        <button
          className="round"
          aria-label={'Добавить в корзину · ' + name}
          onClick={() => onAdd(product)}
        >
          <Plus size={19} />
        </button>
      </div>
    </article>
  )
})
export default function ProductList({ items }) {
  const { favorites, toggle, addToCart } = useCart()
  const [selected, preview] = useState(null)
  return (
    <>
      <div className="grid">
        {items.map((item) => (
          <ProductItem
            key={item.id}
            product={item}
            liked={favorites.includes(item.id)}
            onAdd={addToCart}
            toggle={toggle}
            preview={preview}
          />
        ))}
      </div>
      <Modal isOpen={!!selected} title={selected?.name} onClose={() => preview(null)}>
        {selected && (
          <>
            <img className="quick" alt="" src={selected.imageUrl} />
            <p>{selected.description}</p>
            <Buy product={selected} onClose={() => preview(null)} />
          </>
        )}
      </Modal>
    </>
  )
}
