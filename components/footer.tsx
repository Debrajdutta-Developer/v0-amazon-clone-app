import Link from "next/link"

const footerLinks = {
  "Get to Know Us": [
    "Careers",
    "Blog",
    "About ShopZone",
    "Investor Relations",
    "ShopZone Devices",
  ],
  "Make Money with Us": [
    "Sell products on ShopZone",
    "Sell apps on ShopZone",
    "Become an Affiliate",
    "Advertise Your Products",
    "Self-Publish with Us",
  ],
  "ShopZone Payment Products": [
    "ShopZone Rewards Visa",
    "ShopZone Store Card",
    "ShopZone Business Card",
    "Shop with Points",
    "Credit Card Marketplace",
  ],
  "Let Us Help You": [
    "ShopZone and COVID-19",
    "Your Account",
    "Your Orders",
    "Shipping Rates & Policies",
    "Returns & Replacements",
  ],
}

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-full bg-secondary/80 py-4 text-sm hover:bg-secondary/70"
      >
        Back to top
      </button>

      {/* Main footer links */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 font-bold">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground hover:underline"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom footer */}
      <div className="border-t border-secondary-foreground/20 py-6">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center justify-center gap-4">
            <Link href="/" className="text-2xl font-bold">
              ShopZone
            </Link>
            <p className="text-center text-sm text-secondary-foreground/70">
              &copy; {new Date().getFullYear()} ShopZone Clone. All rights reserved.
              <br />
              This is a demo project and not affiliated with Amazon.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
