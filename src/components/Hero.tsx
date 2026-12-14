import { site } from "../content";
import SiteLinks from "./SiteLinks";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="fix" aria-hidden="true">
        <svg className="fix-ring" viewBox="0 0 100 100" focusable="false">
          <path
            className="fix-gear"
            pathLength={1}
            d="M51.81 14.05 L56.34 4.44 L62.00 5.59 L62.41 16.21 L72.60 21.98 L81.91 16.87 L85.81 21.13 L79.90 29.95 L84.75 40.61 L95.29 41.95 L95.94 47.69 L85.97 51.36 L83.64 62.83 L91.37 70.11 L88.53 75.13 L78.31 72.24 L69.67 80.15 L71.65 90.59 L66.39 92.98 L59.83 84.63 L48.19 85.95 L43.66 95.56 L38.00 94.41 L37.59 83.79 L27.40 78.02 L18.09 83.13 L14.19 78.87 L20.10 70.05 L15.25 59.39 L4.71 58.05 L4.06 52.31 L14.03 48.64 L16.36 37.17 L8.63 29.89 L11.47 24.87 L21.69 27.76 L30.33 19.85 L28.35 9.41 L33.61 7.02 L40.17 15.37 Z"
          />
          <circle className="fix-hole" cx="50" cy="50" r="13" />
        </svg>
      </div>
      <div className="wrap">
        <h1 className="hero-title" id="hero-title">
          {site.name}
        </h1>
        <p className="hero-role">{site.role}</p>
        <p className="hero-intro">{site.intro}</p>
        <SiteLinks className="hero-links" />
      </div>
    </section>
  );
}
