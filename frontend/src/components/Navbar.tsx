import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, Menu, X, User, LogOut, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Offers', to: '/offers' },
  { label: 'Order Tracking', to: '/order-tracking' },
  { label: 'Loyalty Rewards', to: '/loyalty-rewards' },
  { label: 'Reservations', to: '/table-reservation' },
];

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isAuthenticated = !!identity;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/' });
  };

  const displayName = userProfile?.name || (identity ? identity.getPrincipal().toString().slice(0, 8) + '...' : '');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md shadow-luxury border-b border-gold/20'
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden border-2 border-gold/60 group-hover:border-gold transition-colors">
              <img
                src="/assets/generated/logo-emblem.dim_256x256.png"
                alt="Arabian Delight Juice"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-sm lg:text-base font-semibold gold-text leading-tight">
                Arabian Delight
              </div>
              <div className="text-xs text-muted-foreground font-sans tracking-widest uppercase">
                Juice & Café
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-gold transition-colors rounded-md hover:bg-gold/5"
                activeProps={{ className: 'text-gold' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 rounded-full hover:bg-gold/10 transition-colors group"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5 text-foreground/80 group-hover:text-gold transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full btn-gold text-xs flex items-center justify-center font-bold animate-glow">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>

            {/* Auth */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="border-gold/40 hover:border-gold hover:bg-gold/10 gap-2">
                    <User className="w-4 h-4 text-gold" />
                    <span className="hidden sm:inline text-sm max-w-24 truncate">{displayName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-card border-gold/30">
                  <DropdownMenuItem asChild>
                    <Link to="/order-tracking" className="cursor-pointer">
                      <ShoppingCart className="w-4 h-4 mr-2" /> My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/loyalty-rewards" className="cursor-pointer">
                      <Star className="w-4 h-4 mr-2" /> Loyalty Rewards
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/table-reservation" className="cursor-pointer">
                      <User className="w-4 h-4 mr-2" /> Reservations
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={login}
                disabled={isLoggingIn}
                size="sm"
                className="btn-gold border-0 text-xs sm:text-sm"
              >
                {isLoggingIn ? 'Signing in...' : 'Sign In'}
              </Button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-gold/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gold/20 py-3 animate-fade-up">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-foreground/80 hover:text-gold hover:bg-gold/5 transition-colors rounded-md"
                activeProps={{ className: 'text-gold bg-gold/5' }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
