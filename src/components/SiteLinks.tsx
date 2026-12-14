import { site } from "../content";
import type { LinkItem } from "../content";

interface Props {
  className?: string;
  includeEmail?: boolean;
}

export default function SiteLinks({
  className = "",
  includeEmail = true,
}: Props) {
  const items: LinkItem[] = [];
  if (site.resumeHref) items.push({ label: "Resume", href: site.resumeHref });
  items.push(...site.links);
  if (includeEmail)
    items.push({ label: "Email", href: `mailto:${site.email}` });

  return (
    <ul className={`link-row ${className}`.trim()}>
      {items.map((item) => (
        <li key={item.label}>
          <a href={item.href}>{item.label}</a>
        </li>
      ))}
    </ul>
  );
}
