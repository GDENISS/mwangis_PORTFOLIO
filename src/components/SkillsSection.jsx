import FadeIn from './FadeIn'
import { SKILLS_DATA } from '../data'

export default function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="section-header">
        <h2 className="section-title">Competencies</h2>
        <hr className="section-rule" />
      </div>
      <FadeIn>
        <table className="skills-table">
          <thead>
            <tr>
              <th>Discipline</th>
              <th>Tools & Technologies</th>
            </tr>
          </thead>
          <tbody>
            {SKILLS_DATA.map((s, i) => (
              <tr key={i}>
                <td>{s.area}</td>
                <td>{s.tools}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </FadeIn>
    </section>
  )
}
