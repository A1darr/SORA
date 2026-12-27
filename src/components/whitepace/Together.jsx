import { Link } from 'react-router-dom'
export default function Together() {
  return (
    <section id="work">
      <div className="orbit">◩</div>
      <div>
        <h2>Work together</h2>
        <p>With whitepace, share your notes with your colleagues and collaborate on them.</p>
        <Link className="wpbtn" to="/users">
          Try it now →
        </Link>
      </div>
    </section>
  )
}
