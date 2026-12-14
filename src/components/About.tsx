import { Fragment } from "react";
import { about, skills } from "../content";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap section-grid">
        <h2 className="section-title" id="about-title">
          About
        </h2>
        <div className="prose">
          {about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <dl className="facts">
            {skills.map((skill) => (
              <Fragment key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>{skill.items.join(", ")}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
