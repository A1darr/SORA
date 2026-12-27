import dashboard from '../../assets/dashboard.svg'
import { Link } from 'react-router-dom'
export default function Hero() {
  return (
    <section className="blue">
      <div>
        <h1>Get More Done with whitepace</h1>
        <p>
          Project management software that enables your teams to collaborate, plan, analyze and
          manage everyday tasks.
        </p>
        <Link className="wpbtn" to="/profile/tasks">
          Try Whitepace free →
        </Link>
      </div>
      <div>
        <img width="100%" src={dashboard} alt="Whitepace weekly planner" />
      </div>
    </section>
  )
}
