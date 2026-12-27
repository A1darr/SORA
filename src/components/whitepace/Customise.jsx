import dashboard from '../../assets/dashboard.svg'
import { Link } from 'react-router-dom'
export default function Customise() {
  return (
    <section>
      <div>
        <img width="100%" src={dashboard} alt="Whitepace weekly planner" />
      </div>
      <div>
        <h2>Customise it to your needs</h2>
        <p>Customise the app with plugins, themes and multiple text editors.</p>
        <Link className="wpbtn" to="/profile/settings">
          Let's Go →
        </Link>
      </div>
    </section>
  )
}
