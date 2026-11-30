import { site } from "@/content/site";
import { TrackedLink } from "../ui/TrackedLink";

export function Footer() {
  const f = site.footer;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-4 py-8 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>{f.left}</p>
        <ul className="flex items-center gap-6">
          <li>
            <a href="/privacy/" className="inline-block py-2 hover:text-accent">{f.privacy}</a>
          </li>
          <li>
            <TrackedLink
              href={site.linkedin}
              event="contact_click"
              params={{ method: "linkedin", location: "footer" }}
              className="inline-block py-2 hover:text-accent"
            >
              {f.linkedin}
            </TrackedLink>
          </li>
          <li>
            <a href="#top" className="inline-block py-2 hover:text-accent">{f.backToTop}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
