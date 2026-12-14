import { site } from "../content";
import SiteLinks from "./SiteLinks";

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap section-grid">
        <h2 className="section-title" id="contact-title">
          Contact
        </h2>
        <div>
          <p className="contact-note">{site.contactNote}</p>
          <p className="contact-email-row">
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <SiteLinks className="contact-links" includeEmail={false} />
        </div>
      </div>
    </section>
  );
}
