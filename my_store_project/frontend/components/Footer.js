import Link from 'next/link';
import { ChevronDoubleUpIcon } from '@heroicons/react/24/outline';

import logoImage from '../assets/logo.png';

const siteMapLinks = [
  { href: '/', label: 'Homepage' },
  { href: '/products', label: 'Products' },
  { href: '/cart', label: 'Cart' },
  { href: '/checkout', label: 'Checkout' },
  { href: '/orders', label: 'Orders' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/account', label: 'Account' },
];

const legalLinks = [
  { href: '/contact', label: 'Privacy Policy' },
  { href: '/contact', label: 'Terms of Services' },
  { href: '/contact', label: 'Support Center' },
];

const socialLinks = [
  { href: 'https://github.com/Ibrahimzeidan', label: 'GitHub', icon: 'GH' },
  { href: 'https://www.facebook.com/ibrahim.zaidan.946', label: 'Facebook', icon: 'F' },
  { href: 'https://www.linkedin.com/in/ibrahim-zeidan-09532835b/', label: 'LinkedIn', icon: 'IN' },
  { href: 'https://www.instagram.com/ibrahim_ziadan/', label: 'Instagram', icon: 'IG' },
];

function FooterLogo() {
  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-sm bg-sand ring-1 ring-bronze/60">
        <img src={logoImage.src} alt="Ibrahim Zeidan logo" className="h-full w-full object-cover" />
      </div>
      <p className="text-xl font-semibold uppercase tracking-[0.16em] text-bronze sm:text-2xl sm:tracking-[0.18em]">
        Ibrahim Zeidan
      </p>
    </div>
  );
}

function FooterLink({ href, label }) {
  return (
    <Link href={href} className="text-sm text-bronze transition hover:text-[#EFBF04] sm:text-base">
      {label}
    </Link>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-bronze/25 bg-sand/30 text-sm font-semibold text-white/85 transition hover:-translate-y-1 hover:border-[#EFBF04] hover:text-[#EFBF04]"
      target="_blank"
      rel="noreferrer"
    >
      {icon}
    </a>
  );
}

function MountainLines() {
  return (
    <svg
      aria-hidden="true"
      className="absolute right-0 top-0 hidden h-full w-[64%] text-white/[0.14] lg:block"
      fill="none"
      viewBox="0 0 760 360"
      preserveAspectRatio="none"
    >
      <path d="M85 360 300 0 535 360" stroke="currentColor" strokeWidth="1" />
      <path d="M0 360 380 108 760 360" stroke="currentColor" strokeWidth="1" />
      <path d="M245 360 385 250 575 360" stroke="currentColor" strokeWidth="1" />
      <path d="M380 108 535 0 760 360" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 overflow-hidden rounded-t-[10px] border-t border-bronze/25 bg-sand text-white">
      <div className="relative min-h-[420px] px-5 py-12 sm:px-12 sm:py-16 lg:px-24">
        <MountainLines />

        <div className="relative z-10 grid gap-10 sm:gap-12 lg:grid-cols-[1.2fr_0.75fr_0.65fr]">
          <section className="max-w-md">
            <FooterLogo />
            <p className="mt-6 text-base leading-8 text-white/85 sm:mt-10 sm:text-xl sm:leading-9">
              Discover curated products, simple checkout, and a smooth shopping experience made for
              everyday essentials.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-5">
              {socialLinks.map((link) => (
                <SocialLink key={link.label} {...link} />
              ))}
            </div>

            <a
              href="#"
              className="mt-10 inline-flex w-full items-center justify-center gap-4 border border-bronze/80 px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-bronze transition hover:border-[#EFBF04] hover:bg-[#EFBF04] hover:text-sand sm:mt-12 sm:w-auto"
            >
              <ChevronDoubleUpIcon className="h-5 w-5" />
              Back to top
            </a>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">Site Map</h2>
            <nav aria-label="Footer site map" className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5">
              {siteMapLinks.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
            </nav>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white">Legal</h2>
            <nav aria-label="Footer legal links" className="mt-6 flex flex-col gap-4 sm:mt-8 sm:gap-5">
              {legalLinks.map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </nav>
          </section>
        </div>
      </div>

      <div className="bg-bronze px-4 py-2 text-center text-xs text-sand">
        Copyright &copy; {year}, ibrahimzeidan.shop, All Rights Reserved.
      </div>
    </footer>
  );
}
