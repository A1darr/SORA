import { Link } from 'react-router-dom'
export default function Anywhere() {
  return (
    <section className="blue">
      <div>
        <h2>Your work, everywhere you are</h2>
        <p>Access your notes from your computer, phone or tablet.</p>
        <Link to="/profile/tasks" className="wpbtn">
          Try Taskey →
        </Link>
      </div>
    </section>
  )
}
