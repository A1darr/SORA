import logo from '../../assets/whitepace.svg'
import { Link } from 'react-router-dom'
export default function Header() {
  return (
    <header>
      <strong>
        <img width="30" src={logo} alt="" /> whitepace
      </strong>
      <nav>
        <a href="#features">Products</a>
        <a href="#work">Solutions</a>
        <a href="#plans">Pricing</a>
      </nav>
      <Link to="/login">Login</Link>
      <Link className="wpbtn" to="/register">
        Try Whitepace free →
      </Link>
    </header>
  )
}
