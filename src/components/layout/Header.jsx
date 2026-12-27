import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, ShoppingBag, Sun, Moon, UserRound, Search } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { money } from '../../utils/helpers'
function MenuBar({ children }) {
  const [mobile, setMobile] = useState(window.innerWidth < 768)
  const [open, setOpen] = useState(false)
  const panel = useRef()
  useEffect(() => {
    function resize() {
      setMobile(window.innerWidth < 768)
      setOpen(false)
    }
    function outside(e) {
      if (!panel.current?.contains(e.target)) setOpen(false)
    }
    function escape(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('resize', resize)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  if (!mobile) return children
  return (
    <div className="mobile" ref={panel}>
      <button aria-label="Меню" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      {open && <div onClick={() => setOpen(false)}>{children}</div>}
    </div>
  )
}
export function Logo({ src, altText, width, height }) {
  return (
    <Link className="logo" to="/">
      <img src={src} alt={altText} width={width} height={height} />
      SORA
    </Link>
  )
}
export function Navigation({ navItems }) {
  return (
    <nav>
      {navItems.map((item) => (
        <NavLink end key={item.id} to={item.link}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
export function UserProfile({ user }) {
  return (
    <Link
      aria-label={user ? 'Профиль' : 'Войти'}
      title={user ? user.name + ' · ' + user.role + ' · ' + user.email : 'Войти'}
      to={user ? '/profile' : '/login'}
    >
      {user ? <img width="25" src={user.avatarUrl} alt={user.name} /> : <UserRound />}
    </Link>
  )
}
export default function Header() {
  const { dark, toggleTheme } = useTheme()
  const { count, total, favorites } = useCart()
  const { user } = useAuth()
  return (
    <header>
      <Logo src="sun.svg" altText="" width={36} height={36} />
      <MenuBar>
        <Navigation
          navItems={[
            { id: 1, label: 'Главная', link: '/' },
            { id: 2, label: 'Каталог', link: '/products' },
            { id: 3, label: 'О нас', link: '/about' },
            { id: 4, label: 'Доставка', link: '/delivery' },
          ]}
        />
      </MenuBar>
      <div className="icons">
        <Link aria-label="Поиск" to="/products?focus=1">
          <Search />
        </Link>
        <button aria-label="Сменить тему" onClick={toggleTheme}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <UserProfile user={user} />
        <Link aria-label="Избранное" to="/favorites">
          <Heart />
          {favorites.length > 0 && <b>{favorites.length}</b>}
        </Link>
        <Link aria-label="Корзина" title={money(total)} to="/cart">
          <ShoppingBag />
          <b>{count}</b>
          {count > 0 && <span className="subtotal">{money(total)}</span>}
        </Link>
      </div>
    </header>
  )
}
