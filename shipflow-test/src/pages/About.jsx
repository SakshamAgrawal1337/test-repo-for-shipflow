import './About.css'

export default function About() {
  return (
    <section className="about">
      <h1>About shipflow-test</h1>
      <p className="lead">
        This is a sample About page added to the Vite + React project.
      </p>

      <div className="about-card">
        <h2>What this sample includes</h2>
        <ul>
          <li>A simple page layout</li>
          <li>Reusable styling hooks via CSS</li>
          <li>A Home/About switch in the app (no routing dependency)</li>
        </ul>
      </div>

      <p className="note">
        Tip: Edit this file to customize the About content.
      </p>
    </section>
  )
}

