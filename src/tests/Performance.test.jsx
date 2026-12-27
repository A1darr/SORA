import { memo, useState, useMemo, useCallback } from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import products from '../../public/api/products.json'
// Эксперимент из №9. Не загружается в магазин.
const items = Array.from({ length: 1000 }, (_, id) => ({ ...products[id % products.length], id }))
function Item({ product, onAdd }) {
  console.debug('render', product.id)
  return <button onClick={onAdd}>{product.name}</button>
}
const FastItem = memo(Item)
function filter(search, asc) {
  console.debug('filter')
  return items
    .filter((p) => p.name.includes(search))
    .sort((a, b) => (asc ? a.price - b.price : b.price - a.price))
}
function ProductList({ optimized }) {
  const [count, setCount] = useState(0)
  const [search, setSearch] = useState('')
  const [asc, setAsc] = useState(true)
  const cached = useMemo(() => (optimized ? filter(search, asc) : null), [optimized, search, asc])
  const list = optimized ? cached : filter(search, asc)
  const Row = optimized ? FastItem : Item
  const add = useCallback(() => setCount((n) => n + 1), [])
  return (
    <>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={() => setAsc(!asc)}>Сортировка</button>
      <button onClick={add}>Счётчик {count}</button>
      {list.map((p) => (
        <Row key={p.id} product={p} onAdd={optimized ? add : () => add()} />
      ))}
    </>
  )
}
test.each([false, true])('1000 товаров · оптимизация %s', (optimized) => {
  const log = vi.spyOn(console, 'debug').mockImplementation(() => {})
  render(<ProductList optimized={optimized} />)
  log.mockClear()
  fireEvent.click(screen.getByText('Счётчик 0'))
  const renders = log.mock.calls.filter(([label]) => label === 'render').length
  console.log('Повторных отрисовок', renders)
  expect(renders).toBe(optimized ? 0 : 1000)
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Midori' } })
  expect(screen.queryByText('Пенал Aoi')).toBeNull()
  fireEvent.click(screen.getByText('Сортировка'))
  expect(screen.getAllByText(/Midori/).length).toBeGreaterThan(0)
})
