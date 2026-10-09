import { footerGroups, personalInfo } from "../data/portfolioData.js";
import { BrandMark } from "./Visuals.jsx";
import SocialIcons from "./SocialIcons.jsx";

export default function Footer() {
  return (
    <footer className="mt-[70px] border-t border-line py-[60px] pb-10">
      <div className="mx-auto w-[min(100%-40px,1180px)]">
        <div className="grid grid-cols-2 gap-[30px] min-[761px]:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 flex max-w-[320px] flex-col gap-[14px] min-[761px]:col-span-1">
            <BrandMark className="h-10 w-10" />
            <p className="text-[.9rem] text-muted">{personalInfo.summary}</p>
            <SocialIcons className="mt-2 justify-start" />
          </div>
          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h2 className="mb-[14px] font-mono text-[.7rem] font-normal uppercase tracking-[.16em] text-faint">
                {group.heading}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-[9px] p-0">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[.92rem] text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[46px] flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-[.8rem] text-faint">
          <span>© 2026 Yash Tupkar. All rights reserved.</span>
          <nav aria-label="Legal" className="flex gap-4">
            <a href="#" className="hover:text-ink">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-ink">
              Terms of Use
            </a>
            <a href="#" className="hover:text-ink">
              Sitemap
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
