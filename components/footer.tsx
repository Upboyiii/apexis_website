import Link from "next/link"

const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Cloud Computing", href: "#" },
      { label: "Cybersecurity", href: "#" },
      { label: "Software Development", href: "#" },
      { label: "Data Analytics", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Contact", href: "#contact" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo and description - translated */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="text-foreground font-bold text-xl">APEXIS</span>
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6">
              {
                "APEXIS PTE. LTD. - Singapore's leading IT solutions provider, committed to delivering innovative and reliable technology services for enterprises."
              }
            </p>
            <div className="text-sm text-muted-foreground">
              <p>1 NORTH BRIDGE ROAD, #07-08</p>
              <p>HIGH STREET CENTRE, SINGAPORE</p>
              <p className="mt-2">
                <a href="mailto:info@apexis.me" className="hover:text-primary transition-colors">
                  info@apexis.me
                </a>
              </p>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group, index) => (
            <div key={index}>
              <h4 className="text-foreground font-semibold mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar - translated */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} APEXIS PTE. LTD. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
