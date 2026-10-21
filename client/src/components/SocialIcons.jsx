import { Icon } from "@iconify/react";
import { socialLinks } from "../data/portfolioData.js";

export default function SocialIcons({ className = "justify-center" }) {
  return (
    <div className={`flex gap-2.5 sm:gap-3.5 items-center ${className}`} aria-label="Social links">
      {socialLinks.map((social) => {
        const iconName = social.icon.replace(/\.svg$/, "");
        return (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-[44px] w-[44px] sm:h-[48px] sm:w-[48px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] text-white/90 transition-all duration-500 hover:translate-y-[-5px] hover:border-custom-accent hover:text-custom-accent hover:shadow-[0_10px_20px_rgba(0,0,0,0.3),0_0_15px_rgba(122,242,152,0.2)]"
            aria-label={social.label}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-custom-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <Icon
              icon={iconName}
              width={social.size || 22}
              height={social.size || 22}
              className="relative z-10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-[8deg] brightness-110"
            />
          </a>
        );
      })}
    </div>
  );
}
