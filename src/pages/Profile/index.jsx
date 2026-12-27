import { useState } from 'react'
import { Outlet, NavLink, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { useStored } from '../../hooks/useStored'
import { money } from '../../utils/helpers'
import { productsUrl } from '../../services/api'
import { Tabs, Toggle, DataLoader, withLoading } from '../../components/common/Patterns'
import { Button, Card, Modal, ErrorMessage } from '../../components/common/UI'
import ProductList from '../../components/product/ProductList'
import Tasks from '../Tasks'
const Picks = withLoading(ProductList)
export default function Profile() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="between">
        <h1>Кабинет</h1>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Выйти
        </Button>
      </div>
      <nav className="row profile">
        {['', 'orders', 'settings', 'tasks', 'builder'].map((path, i) => (
          <NavLink end key={path} to={path || '.'}>
            {['Профиль', 'Заказы', 'Настройки', 'Задачи', 'Конструктор форм'][i]}
          </NavLink>
        ))}
      </nav>
      <Outlet context={user} />
      <Modal title="Выйти из аккаунта?" isOpen={open} onClose={() => setOpen(false)}>
        <Button variant="danger" onClick={logout}>
          Выйти
        </Button>
      </Modal>
    </>
  )
}
export function Dashboard() {
  const { user } = useAuth()
  return (
    <Card title={'Привет, ' + user.name + '!'}>
      <Tabs>
        <Tabs.List>
          <Tabs.Tab index={0}>Мои данные</Tabs.Tab>
          <Tabs.Tab index={1}>Подборка</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel index={0}>
          <p>
            {user.email} · {user.country}
          </p>
          <Toggle>
            <Toggle.Button>Интересы</Toggle.Button>
            <Toggle.Content>
              <p>
                {user.skills.join(', ')} · {user.about}
              </p>
            </Toggle.Content>
          </Toggle>
        </Tabs.Panel>
        <Tabs.Panel index={1}>
          <DataLoader url={productsUrl}>
            {(data, loading, error) =>
              error ? (
                <ErrorMessage message={error} />
              ) : (
                <Picks loading={loading} items={data?.slice(4, 8)} />
              )
            }
          </DataLoader>
        </Tabs.Panel>
      </Tabs>
    </Card>
  )
}
export function Planner() {
  const { user } = useAuth()
  return <Tasks email={user.email} />
}
export function Orders() {
  const { user } = useAuth()
  const [orders] = useStored('orders:' + user.email, [])
  return (
    <>
      <h2>Мои заказы</h2>
      {!orders.length && <Link to="/products">Заказов пока нет. В каталог →</Link>}
      {orders.map((order) => (
        <Card key={order.id} title={order.date}>
          {order.items.map((item) => (
            <p key={item.id}>
              {item.name} · {item.qty} шт.
            </p>
          ))}
          <b>{money(order.total)}</b>
        </Card>
      ))}
    </>
  )
}
export function Settings() {
  const { auto, toggleTheme } = useTheme()
  return (
    <>
      <h2>Оформление</h2>
      <div className="row">
        <Button onClick={toggleTheme}>Сменить тему</Button>
        <Button variant="secondary" onClick={auto}>
          Как в системе
        </Button>
      </div>
    </>
  )
}
