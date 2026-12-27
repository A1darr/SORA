import { useState, useRef, forwardRef } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { usersUrl } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import { useDebounce } from '../hooks/useDebounce'
import { Card, Input, Select, Button, Status, EmptyState } from '../components/common/UI'
export const SearchInput = forwardRef(function SearchInput(props, ref) {
  return <Input ref={ref} {...props} />
})
function UserCard({ user, local }) {
  return (
    <Card title={user.name}>
      <p>
        @{user.username} · {user.company.name}
      </p>
      <p>
        {user.email}
        <br />
        {user.phone}
      </p>
      <Link to={'/users/' + user.id + (local ? '?local=1' : '')}>Публикации →</Link>
    </Card>
  )
}
function UserList({ users, local }) {
  const [search, setSearch] = useState('')
  const [company, setCompany] = useState('Все компании')
  const ref = useRef(null)
  const term = useDebounce(search, 500)
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(term.toLowerCase()) &&
      (company === 'Все компании' || company === u.company.name),
  )
  return (
    <>
      <div className="row filters">
        <SearchInput
          ref={ref}
          placeholder="Поиск по имени"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          aria-label="Компания"
          options={['Все компании', ...new Set(users.map((u) => u.company.name))]}
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <Button onClick={() => ref.current.focus()}>К поиску</Button>
        <Button
          variant="secondary"
          onClick={() => {
            setSearch('')
            setCompany('Все компании')
          }}
        >
          Очистить поиск
        </Button>
      </div>
      {filtered.length ? (
        <div className="grid users">
          {filtered.map((u) => (
            <UserCard key={u.id} user={u} local={local} />
          ))}
        </div>
      ) : (
        <EmptyState message="Пользователи не найдены" />
      )}
    </>
  )
}
export default function UsersPage() {
  const location = useLocation()
  const [local, setLocal] = useState(location.search.includes('local=1'))
  const query = useFetch(local ? 'api/users.json' : usersUrl)
  return (
    <>
      <h1>Сообщество</h1>
      <div className="row">
        <button onClick={() => setLocal(!local)}>
          {local ? 'Перейти к API' : 'Открыть локальную копию'}
        </button>
        {!query.error && <button onClick={query.refetch}>Повторить запрос</button>}
      </div>
      <Status query={query}>{(users) => <UserList users={users} local={local} />}</Status>
    </>
  )
}
export function UserDetails() {
  const { id } = useParams()
  const local = useLocation().search.includes('local=1')
  const url = (local ? 'api/users/' : usersUrl + '/') + id
  const query = useFetch(url + (local ? '.json' : ''))
  const posts = useFetch(url + (local ? '-posts.json' : '/posts'))
  return (
    <>
      <Link to={local ? '/users?local=1' : '/users'}>← Назад</Link>
      <Status query={query}>{(user) => <h1>{user.name}</h1>}</Status>
      <Status query={posts}>
        {(list) =>
          list.map((post) => (
            <Card key={post.id} title={post.title}>
              {post.body}
            </Card>
          ))
        }
      </Status>
    </>
  )
}
