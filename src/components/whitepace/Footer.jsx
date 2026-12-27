import logo from '../../assets/whitepace.svg'
import { Link } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="blue">
      <strong>
        <img width="30" src={logo} alt="" /> whitepace
      </strong>
      <a href="#features">Product</a>
      <a href="#plans">Pricing</a>
      <Link to="/">← SORA</Link>
      <span>© Whitepace LLC.</span>
    </footer>
  )
}
