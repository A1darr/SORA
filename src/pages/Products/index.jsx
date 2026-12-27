import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch'
import { useDebounce } from '../../hooks/useDebounce'
import { productsUrl } from '../../services/api'
import { money } from '../../utils/helpers'
import ProductList from '../../components/product/ProductList'
import { useCart } from '../../context/CartContext'
import { Button, Input, Select, Counter, Status, EmptyState } from '../../components/common/UI'
function StatCard({ title, value, change, isPositive }) {
  return (
    <span>
      {title} <b>{value}</b>{' '}
      {change != null && (
        <small>
          {isPositive ? '+' : '−'}
          {change}%
        </small>
      )}
    </span>
  )
}
function ProductStats({ items, price }) {
  const rating = useMemo(
    () => (items.reduce((sum, p) => sum + p.rating, 0) / items.length).toFixed(1),
    [items],
  )
  return (
    <div className="row stats">
      <StatCard title="Найдено" value={items.length} />
      <StatCard title="Средняя цена" value={money(price)} />
      <StatCard title="Средняя оценка" value={rating} />
    </div>
  )
}
function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <Select
      aria-label="Категория"
      options={categories}
      value={activeCategory}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
function Results({ items, category, sort, search, page, change }) {
  const [copies, setCopies] = useState(1)
  const filtered = useMemo(() => {
    const list = items.filter(
      (p) =>
        (category === 'Все категории' || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase().trim()),
    )
    if (sort === 'Сначала дешевле') list.sort((a, b) => a.price - b.price)
    if (sort === 'Сначала дороже') list.sort((a, b) => b.price - a.price)
    if (sort === 'По рейтингу') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [items, category, sort, search])
  const average = useMemo(() => {
    console.debug('Средняя цена')
    return filtered.length ? filtered.reduce((s, p) => s + p.price, 0) / filtered.length : 0
  }, [filtered])
  const pages = Math.ceil(filtered.length / 8)
  const current = Math.min(page, pages)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [current])
  if (!pages) return <EmptyState message="Товары не найдены" />
  return (
    <>
      <ProductStats items={filtered} price={Math.round(average)} />
      <ProductList items={filtered.slice((current - 1) * 8, current * 8)} />
      {pages > 1 && (
        <div className="row center">
          <Button
            variant="secondary"
            disabled={current === 1}
            onClick={() => change('page', current - 1)}
          >
            Назад
          </Button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} aria-pressed={current === i + 1} onClick={() => change('page', i + 1)}>
              {i + 1}
            </button>
          ))}
          <Button disabled={current === pages} onClick={() => change('page', current + 1)}>
            Вперёд
          </Button>
        </div>
      )}
      <details>
        <summary>Расчёт бюджета для группы</summary>
        <div className="row">
          Человек <Counter value={copies} onChange={setCopies} />
          По одному товару средней цены на каждого · {money(Math.round(average * copies))}
        </div>
      </details>
    </>
  )
}
export default function Products() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'Все категории'
  const sort = params.get('sort') || 'По умолчанию'
  const page = Math.max(1, parseInt(params.get('page')) || 1)
  const search = params.get('q') || ''
  const delayed = useDebounce(search)
  const query = useFetch(
    productsUrl +
      '?category=' +
      encodeURIComponent(category) +
      '&page=' +
      page +
      '&q=' +
      encodeURIComponent(delayed),
  )
  function change(key, value) {
    const next = new URLSearchParams(params)
    next.delete('page')
    next.delete('focus')
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: key === 'q' })
  }
  useEffect(() => {
    document.title = category + ' · SORA'
  }, [category])
  return (
    <>
      <h1>Каталог</h1>
      <div className="row filters">
        <Input
          aria-label="Поиск товара"
          placeholder="Найти товар"
          autoFocus={params.has('focus')}
          value={search}
          onChange={(e) => change('q', e.target.value)}
        />
        <CategoryFilter
          categories={['Все категории', 'Бумага', 'Письмо', 'Для стола', 'Декор']}
          activeCategory={category}
          onChange={(value) => change('category', value)}
        />
        <Select
          aria-label="Сортировка"
          options={['По умолчанию', 'Сначала дешевле', 'Сначала дороже', 'По рейтингу']}
          value={sort}
          onChange={(e) => change('sort', e.target.value)}
        />
        <Button variant="secondary" onClick={() => setParams({})}>
          Сбросить
        </Button>
      </div>
      <div className="row categories">
        {['Все категории', 'Бумага', 'Письмо', 'Для стола', 'Декор'].map((name) => (
          <button
            key={name}
            aria-pressed={category === name}
            onClick={() => change('category', name)}
          >
            {name}
          </button>
        ))}
      </div>
      <Status query={query}>
        {(items) => (
          <Results
            items={items}
            category={category}
            sort={sort}
            page={page}
            search={delayed}
            change={change}
          />
        )}
      </Status>
    </>
  )
}
export function Favorites() {
  const { favorites } = useCart()
  const query = useFetch(productsUrl)
  return (
    <>
      <h1>Избранное</h1>
      <Status query={query}>
        {(items) =>
          favorites.length ? (
            <ProductList items={items.filter((p) => favorites.includes(p.id))} />
          ) : (
            <EmptyState message="Здесь появятся товары с сердечком">
              <Link to="/products">В каталог →</Link>
            </EmptyState>
          )
        }
      </Status>
    </>
  )
}
