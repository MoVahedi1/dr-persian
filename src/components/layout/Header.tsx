'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'خانه', href: '/' },
    { name: 'درباره ما', href: '/about' },
    { name: 'خدمات', href: '/services' },
    { name: 'پزشکان', href: '/doctors' },
    { name: 'گالری', href: '/gallery' },
    { name: 'قیمت‌ها', href: '/prices' },
    { name: 'وبلاگ', href: '/blog' },
    { name: 'تماس با ما', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-gold/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 space-x-reverse">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xl">RN</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white">رز نویر</h1>
              <p className="text-xs text-gold">Rose Noir Beauty Clinic</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 space-x-reverse">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-gold transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4 space-x-reverse">
            <Button
              variant="outline"
              size="sm"
              className="border-gold text-gold hover:bg-gold hover:text-black"
              asChild
            >
              <Link href="/booking">
                <Calendar className="w-4 h-4 ml-2" />
                رزرو نوبت
              </Link>
            </Button>
            <Button
              size="sm"
              className="bg-gold text-black hover:bg-yellow-500"
              asChild
            >
              <Link href="tel:02112345678">
                <Phone className="w-4 h-4 ml-2" />
                تماس
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black border-gold/20 text-white w-80">
              <div className="flex flex-col h-full">
                {/* Mobile Logo */}
                <div className="flex items-center space-x-2 space-x-reverse mb-8">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-xl">RN</span>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-white">رز نویر</h1>
                    <p className="text-xs text-gold">Rose Noir Beauty Clinic</p>
                  </div>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1">
                  <ul className="space-y-4">
                    {navigation.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="block text-white hover:text-gold transition-colors duration-200 font-medium text-lg py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Mobile Action Buttons */}
                <div className="space-y-4 pt-8 border-t border-gold/20">
                  <Button
                    variant="outline"
                    className="w-full border-gold text-gold hover:bg-gold hover:text-black"
                    asChild
                  >
                    <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                      <Calendar className="w-4 h-4 ml-2" />
                      رزرو نوبت
                    </Link>
                  </Button>
                  <Button
                    className="w-full bg-gold text-black hover:bg-yellow-500"
                    asChild
                  >
                    <Link href="tel:02112345678">
                      <Phone className="w-4 h-4 ml-2" />
                      تماس
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Floating WhatsApp & Phone */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col space-y-3 space-y-reverse">
        <Button
          size="icon"
          className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg"
          asChild
        >
          <Link
            href="https://wa.me/989123456789"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-6 h-6" />
          </Link>
        </Button>
        <Button
          size="icon"
          className="w-14 h-14 bg-gold hover:bg-yellow-500 text-black rounded-full shadow-lg"
          asChild
        >
          <Link href="tel:02112345678">
            <Phone className="w-6 h-6" />
          </Link>
        </Button>
      </div>
    </header>
  );
};

export default Header;