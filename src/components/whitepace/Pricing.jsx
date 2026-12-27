import { Link } from 'react-router-dom'
export default function Pricing() {
  return (
    <div id="plans">
      <h2>Choose Your Plan</h2>
      <section>
        {['Free', 'Personal', 'Organization'].map((plan, i) => (
          <article key={plan}>
            <h3>{plan}</h3>
            <h2>{['$0', '$11.99', '$49.99'][i]}</h2>
            <p>✓ Sync unlimited devices</p>
            <p>✓ Clip web pages</p>
            <p>✓ Organize your home and work</p>
            <Link className="wpbtn" to="/register">
              Get Started
            </Link>
          </article>
        ))}
      </section>
    </div>
  )
}
