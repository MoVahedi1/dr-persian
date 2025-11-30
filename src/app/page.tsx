'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Play, Star, Users, Award, TrendingUp, Calendar, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function Home() {
  const services = [
    {
      title: 'بوتاکس',
      description: 'رفع چین و چروک و جوانسازی پوست',
      image: '/api/placeholder/400/300',
      href: '/services/botox'
    },
    {
      title: 'فیلر',
      description: 'حجم‌دهی و فرم‌دهی به صورت',
      image: '/api/placeholder/400/300',
      href: '/services/filler'
    },
    {
      title: 'لیزر موهای زائد',
      description: 'دائمی و بدون درد موهای زائد',
      image: '/api/placeholder/400/300',
      href: '/services/laser-hair-removal'
    },
    {
      title: 'کاشت مو',
      description: 'ترمیم مو با روش‌های نوین',
      image: '/api/placeholder/400/300',
      href: '/services/hair-transplant'
    },
    {
      title: 'هایفو',
      description: 'جوانسازی بدون جراحی',
      image: '/api/placeholder/400/300',
      href: '/services/hifu'
    },
    {
      title: 'لیفت نخ',
      description: 'لیفتینگ فوری و طبیعی',
      image: '/api/placeholder/400/300',
      href: '/services/thread-lift'
    }
  ];

  const testimonials = [
    {
      name: 'سارا محمدی',
      service: 'بوتاکس',
      text: 'تجربه‌ فوق‌العاده‌ای در کلینیک رز نویر داشتم. کادر درمانی بسیار حرفه‌ای و محیطی لوکس و آرام.',
      rating: 5
    },
    {
      name: 'مریم رضایی',
      service: 'کاشت مو',
      text: 'نتیجه کاشت مو بسیار عالی بود. از مشاوره تا انجام درمان، همه چیز بی‌نقص بود.',
      rating: 5
    },
    {
      name: 'فاطما احمدی',
      service: 'لیزر',
      text: 'با دستگاه‌های پیشرفته و کادر مجرب، بهترین نتیجه را گرفتم. بسیار راضی هستم.',
      rating: 5
    }
  ];

  const stats = [
    { number: '۵۰۰۰+', label: 'مراجعین راضی' },
    { number: '۱۰+', label: 'سال تجربه' },
    { number: '۹۸%', label: 'رضایت مشتریان' },
    { number: '۲۴/۷', label: 'پشتیبانی' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img
            src="/api/placeholder/1920/1080"
            alt="کلینیک زیبایی رز نویر"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              <span className="text-gradient">زیبایی لوکس</span>
              <br />
              در <span className="text-gold">رز نویر</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              تجربه‌ای متفاوت از زیبایی با بهترین پزشکان و تجهیزات روز دنیا
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold text-black hover:bg-yellow-500 text-lg px-8 py-4"
                asChild
              >
                <Link href="/booking">
                  <Calendar className="w-5 h-5 ml-2" />
                  رزرو مشاوره رایگان
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black text-lg px-8 py-4"
                asChild
              >
                <Link href="/gallery">
                  <Play className="w-5 h-5 ml-2" />
                  مشاهده نمونه کارها
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowLeft className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              خدمات <span className="text-gradient">تخصصی</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              با به‌روزترین تجهیزات و بهترین پزشکان، خدمات زیبایی را با کیفیتی بی‌نظیر تجربه کنید
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 group overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-300 mb-4">{service.description}</p>
                    <Button
                      variant="outline"
                      className="border-gold text-gold hover:bg-gold hover:text-black w-full"
                      asChild
                    >
                      <Link href={service.href}>
                        اطلاعات بیشتر
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              className="bg-gold text-black hover:bg-yellow-500"
              asChild
            >
              <Link href="/services">
                مشاهده تمام خدمات
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نظرات <span className="text-gradient">مشتریان</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              تجربیات واقعی مراجعین ما را در کلینیک رز نویر بخوانید
            </p>
          </motion.div>

          <Carousel className="max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card className="bg-gray-900 border-gold/20 p-8">
                    <CardContent className="p-0">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-gold fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-300 text-lg mb-6 italic">
                        "{testimonial.text}"
                      </p>
                      <div>
                        <div className="font-bold text-white">{testimonial.name}</div>
                        <div className="text-gold text-sm">{testimonial.service}</div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-gold/20 to-yellow-500/20 rounded-2xl p-12 text-center border border-gold/30"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              آماده‌اید تا <span className="text-gradient">زیبایی</span> را تجربه کنید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز مشاوره رایگان خود را رزرو کنید و اولین قدم را به سمت زیبایی و اعتماد به نفس بردارید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold text-black hover:bg-yellow-500 text-lg px-8 py-4"
                asChild
              >
                <Link href="/booking">
                  <Calendar className="w-5 h-5 ml-2" />
                  رزرو مشاوره رایگان
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black text-lg px-8 py-4"
                asChild
              >
                <Link href="tel:02112345678">
                  <Phone className="w-5 h-5 ml-2" />
                  تماس با کلینیک
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}