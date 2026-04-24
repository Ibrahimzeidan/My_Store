import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import {
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  CubeIcon,
  HomeIcon,
  IdentificationIcon,
  QueueListIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

import Button from './Button';
import logoImage from '../assets/logo.png';
import { getAccessToken } from '../services/api';
import { logoutUser } from '../services/auth';

function BrandLogo() {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-sand shadow-glow ring-1 ring-bronze/70">
      <img src={logoImage.src} alt="Ibrahim Zeidan logo" className="h-full w-full object-cover" />
    </div>
  );
}

function NavItem({ href, icon: Icon, label, onNavigate }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-medium text-bronze transition hover:bg-bronze/15 hover:text-[#EFBF04] md:w-auto md:rounded-full md:px-4 md:py-2"
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </Link>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsLoggedIn(Boolean(getAccessToken()));
    setIsMenuOpen(false);
  }, [router.asPath]);

  async function handleLogout() {
    await logoutUser();
    setIsLoggedIn(false);
    router.push('/login');
  }

  return (
    <header className="sticky top-0 z-30 border-b border-bronze/30 bg-sand/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <BrandLogo />
            <div className="min-w-0">
              <p className="truncate font-display text-2xl leading-none text-bronze sm:text-3xl">Ibrahim Zeidan</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-bronze sm:text-xs sm:tracking-[0.35em]">
                Shop. Choose. Enjoy.
              </p>
            </div>
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-bronze/35 bg-mist/90 text-bronze shadow-card md:hidden"
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
            aria-expanded={isMenuOpen}
            aria-controls="site-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? <XMarkIcon className="h-5 w-5" /> : <Bars3Icon className="h-5 w-5" />}
          </button>
        </div>

        <nav
          id="site-navigation"
          className={`${
            isMenuOpen ? 'mt-4 grid' : 'hidden'
          } w-full gap-2 rounded-[28px] border border-bronze/25 bg-mist/90 p-2 shadow-card md:mt-0 md:flex md:flex-wrap md:items-center md:justify-end md:rounded-full`}
        >
          <div className="grid gap-2 sm:grid-cols-2 md:flex md:flex-wrap md:items-center">
            <NavItem href="/" icon={HomeIcon} label="Home" onNavigate={() => setIsMenuOpen(false)} />
            <NavItem href="/products" icon={CubeIcon} label="Products" onNavigate={() => setIsMenuOpen(false)} />
            <NavItem href="/contact" icon={ShoppingBagIcon} label="Contact" onNavigate={() => setIsMenuOpen(false)} />
            <NavItem href="/cart" icon={ShoppingCartIcon} label="Cart" onNavigate={() => setIsMenuOpen(false)} />
            {isLoggedIn && (
              <NavItem href="/orders" icon={QueueListIcon} label="Orders" onNavigate={() => setIsMenuOpen(false)} />
            )}
            {isLoggedIn && (
              <NavItem
                href="/account"
                icon={IdentificationIcon}
                label="Account"
                onNavigate={() => setIsMenuOpen(false)}
              />
            )}
          </div>

          {!isLoggedIn ? (
            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="button-secondary w-full md:w-auto">
              Login
            </Link>
          ) : (
            <Button variant="ghost" className="w-full justify-center gap-2 md:w-auto" onClick={handleLogout}>
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              Logout
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
