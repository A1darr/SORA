import dashboard from '../../assets/dashboard.svg'
export default function Extension() {
  return (
    <section className="blue">
      <div>
        <h2>Use as Extension</h2>
        <p>Save web pages and screenshots as notes with the web clipper extension.</p>
        <a className="wpbtn" href="#plans">
          Let's Go →
        </a>
      </div>
      <div>
        <img width="100%" src={dashboard} alt="Whitepace weekly planner" />
      </div>
    </section>
  )
}
