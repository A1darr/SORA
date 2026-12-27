import { useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { productsUrl } from '../../services/api'
import { useCart } from '../../context/CartContext'
import { Status, Button } from '../../components/common/UI'
import { Buy } from '../../components/product/ProductList'
import { money } from '../../utils/helpers'
export function NotFound() {
  return (
    <>
      <h1>404</h1>
      <p>Страница не найдена</p>
      <Link to="/">На главную →</Link>
    </>
  )
}
export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { favorites, toggle } = useCart()
  const query = useFetch(productsUrl)
  const product = query.data?.find((item) => String(item.id) === id)
  useEffect(() => {
    if (product) document.title = product.name + ' · SORA'
  }, [product])
  return (
    <Status query={query}>
      {() =>
        product ? (
          <>
            <button
              onClick={() => (window.history.state?.idx ? navigate(-1) : navigate('/products'))}
            >
              ← Назад
            </button>
            <div className="split">
              <img className="full" src={product.imageUrl} alt={product.name} />
              <div>
                <Link to={'/products?category=' + product.category}>{product.category}</Link>
                <h1>{product.name}</h1>
                <h3>{money(product.price)}</h3>
                <p>{product.description}</p>
                <Buy product={product} />
                <Button variant="outline" onClick={() => toggle(product.id)}>
                  {favorites.includes(product.id) ? 'Убрать из избранного' : 'В избранное'}
                </Button>
                <p>
                  <Link to="/delivery">Условия доставки →</Link>
                </p>
              </div>
            </div>
          </>
        ) : (
          <NotFound />
        )
      }
    </Status>
  )
}
