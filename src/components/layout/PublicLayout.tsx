import React, { ReactNode, useEffect, useState } from 'react';
import Footer from './Footer';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '../ui/button';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../ui/logo';
import CinematicBackground from './CinematicBackground';

interface PublicLayoutProps {
  children: ReactNode;
}

const NAV = [
  { to: '/services/legal-shield', label: 'Legal Shield' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/simon-lindsay', label: 'Founder' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Resources' },
];

const PublicLayout = ({ children }: PublicLayoutProps) => {
  const { isAuthenticated, signOut } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors underline-offset-[10px] decoration-primary ${
      isActive ? 'text-foreground underline' : 'text-muted-foreground hover:text-foreground'
    }`;

  const account = isAuthenticated ? (
    <button type="button" onClick={() => signOut()} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
      Sign out
    </button>
  ) : (
    <Link to="/admin/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
      Sign in
    </Link>
  );

  return (
    <div className="public-site relative flex min-h-screen flex-col bg-transparent">
      <CinematicBackground />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur" data-testid="site-header">
        <div className="container mx-auto flex items-center justify-between gap-6 px-6 py-4">
          <Link to="/" aria-label="A.R.I.A home" className="shrink-0">
            <Logo size="lg" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            {account}
            <Button asChild className="h-10 rounded-sm px-5 text-sm font-medium">
              <Link to="/#assessment">Confidential assessment</Link>
            </Button>
          </div>

          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-foreground lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Main" className="border-t border-border bg-background lg:hidden">
            <div className="container mx-auto flex flex-col px-6 py-4">
              {NAV.map((item) => (
                <Link key={item.to} to={item.to} className="border-b border-border py-4 font-display text-xl text-foreground">
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-6 h-12 w-full rounded-sm text-sm font-medium">
                <Link to="/#assessment" onClick={() => setOpen(false)}>Confidential assessment</Link>
              </Button>
              <div className="py-5 text-center">{account}</div>
            </div>
          </nav>
        )}
      </header>

      <main id="main" className="w-full flex-1 bg-transparent">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default PublicLayout;
