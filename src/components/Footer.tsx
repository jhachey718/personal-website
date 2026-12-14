import { site } from "../content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <p>Built with React and Vite.</p>
      </div>
    </footer>
  );
}
