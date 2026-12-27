import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useFetch } from '../../hooks/useFetch'
import { productsUrl } from '../../services/api'
import { Status, SectionHeader } from '../../components/common/UI'
import ProductList from '../../components/product/ProductList'
function HeroSection({ heading, subheading, buttonText }) {
  return (
    <section className="hero">
      <div>
        <span className="kicker">文 房 具　 /　 SORA STATIONERY</span>
        <h1>{heading}</h1>
        <p>{subheading}</p>
        <Link className="btn" to="/products">
          {buttonText}
          <ArrowUpRight size={21} />
        </Link>
      </div>
    </section>
  )
}
export default function Home() {
  const query = useFetch(productsUrl)
  return (
    <>
      <HeroSection
        heading={
          <>
            Японская
            <br />
            канцелярия
          </>
        }
        subheading="Для заметок на полях, больших планов и маленьких радостей."
        buttonText="В каталог"
      />
      <div className="between heading">
        <SectionHeader title="Выбор SORA" />
        <Link className="row all" to="/products">
          Все товары <ArrowRight size={20} />
        </Link>
      </div>
      <Status query={query}>{(items) => <ProductList items={items.slice(0, 4)} />}</Status>
      <div className="collections">
        {['Бумага', 'Письмо', 'Для стола', 'Декор'].map((name) => (
          <Link key={name} to={'/products?category=' + name}>
            {name}
            <ArrowUpRight />
          </Link>
        ))}
      </div>
    </>
  )
}
