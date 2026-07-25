import { Heart } from "lucide-react"
import { SITE } from "@/lib/constants"
import { footerLinks } from "@/data/site"

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] pt-16 pb-8 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="container-premium relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm">SM</span>
              </div>
              <div>
                <span className="text-white font-heading font-semibold text-lg tracking-tight">
                  {SITE.name}
                </span>
                <span className="text-paragraph text-xs block leading-tight">
                  {SITE.tagline}
                </span>
              </div>
            </a>
            <p className="text-sm text-paragraph leading-relaxed max-w-xs">
              {SITE.description}
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-heading font-semibold text-sm mb-4">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-paragraph hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-paragraph">
            &copy; {new Date().getFullYear()} {SITE.fullName}. All rights reserved.
          </p>
          <p className="text-xs text-paragraph flex items-center gap-1">
            Made with <Heart size={12} className="text-primary" /> by {SITE.founder}
          </p>
        </div>
      </div>
    </footer>
  )
}
