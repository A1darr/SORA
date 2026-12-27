import Header from './Header'
import Hero from './Hero'
import Management from './Management'
import Together from './Together'
import Extension from './Extension'
import Customise from './Customise'
import Pricing from './Pricing'
import Anywhere from './Anywhere'
import Footer from './Footer'
import '@fontsource-variable/inter'
import './whitepace.css'
export default function Whitepace() {
  return (
    <div className="wp">
      <Header />
      <Hero />
      <Management />
      <Together />
      <Extension />
      <Customise />
      <Pricing />
      <Anywhere />
      <Footer />
    </div>
  )
}
