import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  const quickLinks = [
    { name: 'خدمات', href: '/services' },
    { name: 'پزشکان', href: '/doctors' },
    { name: 'گالری قبل و بعد', href: '/gallery' },
    { name: 'قیمت‌ها', href: '/prices' },
    { name: 'وبلاگ', href: '/blog' },
    { name: 'تماس با ما', href: '/contact' },
  ];

  const services = [
    { name: 'بوتاکس', href: '/services/botox' },
    { name: 'فیلر', href: '/services/filler' },
    { name: 'لیفت نخ', href: '/services/thread-lift' },
    { name: 'هایفو', href: '/services/hifu' },
    { name: 'لیزر موهای زائد', href: '/services/laser-hair-removal' },
    { name: 'کاشت مو', href: '/services/hair-transplant' },
  ];

  return (
    <footer className="bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">RN</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">کلینیک زیبایی رز نویر</h3>
                <p className="text-xs text-gold">Rose Noir Beauty Clinic</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              کلینیک زیبایی لوکس رز نویر با ارائه خدمات تخصصی جوانسازی و زیبایی با به‌روزترین تجهیزات و بهترین پزشکان ایران
            </p>
            <div className="flex space-x-3 space-x-reverse">
              <Button
                size="icon"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black"
                asChild
              >
                <Link href="https://instagram.com/rosenoir.clinic" target="_blank">
                  <Instagram className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black"
                asChild
              >
                <Link href="https://t.me/rosenoir" target="_blank">
                  <MessageCircle className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black"
                asChild
              >
                <Link href="https://facebook.com/rosenoir.clinic" target="_blank">
                  <Facebook className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">دسترسی سریع</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-gold transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-gold">خدمات پرطرفدار</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-gold transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-4 text-gold">اطلاعات تماس</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-2 space-x-reverse">
                  <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">
                    تهران، بلوار آفریقا، خیابان الوند، پلاک ۱۲۳، طبقه همکف
                  </span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-gray-300 text-sm">021-12345678</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-gray-300 text-sm">info@rosenoir.ir</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                  <div>
                    <p className="text-gray-300 text-sm">شنبه تا چهارشنبه: ۱۰:۰۰ - ۲۰:۰۰</p>
                    <p className="text-gray-300 text-sm">پنج‌شنبه: ۱۰:۰۰ - ۱۸:۰۰</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Booking */}
            <div>
              <h4 className="text-lg font-bold mb-4 text-gold">رزرو سریع نوبت</h4>
              <Button
                className="w-full bg-gold text-black hover:bg-yellow-500"
                asChild
              >
                <Link href="/booking">
                  رزرو آنلاین نوبت
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © ۱۴۰۳ تمامی حقوق محفوظ است. طراحی و توسعه توسط{" "}
                <a href="#" className="text-gold hover:text-yellow-500">
                  تیم رز نویر
                </a>
              </p>
            </div>
            <div className="flex space-x-6 space-x-reverse">
              <Link href="/privacy" className="text-gray-400 hover:text-gold text-sm transition-colors">
                حریم خصوصی
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-gold text-sm transition-colors">
                شرایط استفاده
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-gold text-sm transition-colors">
                نقشه سایت
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;