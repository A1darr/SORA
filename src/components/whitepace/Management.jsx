import dashboard from '../../assets/dashboard.svg'
import { Link } from 'react-router-dom'
export default function Management() {
  return (
    <section id="features">
      <div>
        <h2>Project Management</h2>
        <p>
          Images, videos, PDFs and audio files are supported. Create math expressions and diagrams
          directly from the app.
        </p>
        <Link className="wpbtn" to="/profile/tasks">
          Get Started →
        </Link>
      </div>
      <div>
        <img width="100%" src={dashboard} alt="Whitepace weekly planner" />
      </div>
    </section>
  )
}
