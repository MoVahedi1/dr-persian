'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Star, Play, Quote, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export const metadata = {
  title: 'نظرات مشتریان | کلینیک زیبایی رز نویر',
  description: 'مشاهده نظرات و تجربیات واقعی مشتریان کلینیک زیبایی رز نویر',
  keywords: ['نظرات مشتریان', 'تجربیات مراجعین', 'رضایت مشتریان', 'نظرات واقعی'],
};

export default function TestimonialsPage() {
  const [selectedCategory, setSelectedCategory] = useState('همه');

  const testimonials = [
    {
      id: 1,
      name: 'سارا محمدی',
      service: 'بوتاکس',
      rating: 5,
      date: '۱۴۰۳/۰۸/۱۵',
      image: '/api/placeholder/100/100',
      text: 'تجربه‌ فوق‌العاده‌ای در کلینیک رز نویر داشتم. دکتر بسیار حرفه‌ای و محیطی لوکس و آرام. نتیجه بوتاکس کاملاً طبیعی و عالی بود.',
      video: true,
      category: 'بوتاکس'
    },
    {
      id: 2,
      name: 'مریم رضایی',
      service: 'کاشت مو',
      rating: 5,
      date: '۱۴۰۳/۰۸/۱۰',
      image: '/api/placeholder/100/100',
      text: 'نتیجه کاشت مو بسیار عالی بود. از مشاوره تا انجام درمان، همه چیز بی‌نقص بود. تیم بسیار متخصص و حرفه‌ای.',
      video: false,
      category: 'کاشت مو'
    },
    {
      id: 3,
      name: 'فاطما احمدی',
      service: 'لیزر',
      rating: 5,
      date: '۱۴۰۳/۰۸/۰۵',
      image: '/api/placeholder/100/100',
      text: 'با دستگاه‌های پیشرفته و کادر مجرب، بهترین نتیجه را گرفتم. بسیار راضی هستم و به همه دوستانم هم توصیه می‌کنم.',
      video: true,
      category: 'لیزر'
    },
    {
      id: 4,
      name: 'علی حسینی',
      service: 'فیلر',
      rating: 5,
      date: '۱۴۰۳/۰۷/۲۸',
      image: '/api/placeholder/100/100',
      text: 'فیلر لب و گونه انجام دادم و نتیجه فوق‌العاده شد. کاملاً طبیعی و متناسب با صورتم. قیمت‌ها هم بسیار منصفانه است.',
      video: false,
      category: 'فیلر'
    },
    {
      id: 5,
      name: 'زهرا کریمی',
      service: 'هایفو',
      rating: 5,
      date: '۱۴۰۳/۰۷/۲۰',
      image: '/api/placeholder/100/100',
      text: 'هایفو انجام دادم و پوستم کاملاً جوان و شاداب شد. بدون درد و دوره نقاهت. فوق‌العاده است.',
      video: true,
      category: 'هایفو'
    },
    {
      id: 6,
      name: 'محمد رضایی',
      service: 'لیفت نخ',
      rating: 5,
      date: '۱۴۰۳/۰۷/۱۵',
      image: '/api/placeholder/100/100',
      text: 'لیفت نخ انجام دادم و نتیجه فوری و فوق‌العاده بود. دکتر بسیار دقیق و حرفه‌ای عمل کرد.',
      video: false,
      category: 'لیفت نخ'
    }
  ];

  const categories = ['همه', 'بوتاکس', 'فیلر', 'لیزر', 'کاشت مو', 'هایفو', 'لیفت نخ'];

  const filteredTestimonials = selectedCategory === 'همه' 
    ? testimonials 
    : testimonials.filter(item => item.category === selectedCategory);

  const stats = [
    { number: '۹۸٪', label: 'رضایت مشتریان' },
    { number: '۵۰۰۰+', label: 'نظر ثبت شده' },
    { number: '۴.۹', label: 'میانگین امتیاز' },
    { number: '۱۰۰٪', label: 'اصالت نظرات' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="نظرات مشتریان کلینیک رز نویر"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              نظرات <span className="text-gradient">مشتریان</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              تجربیات واقعی و رضایت کامل مراجعین ما را مشاهده کنید
            </p>
          </motion.div>
        </div>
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

      {/* Category Filter */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={selectedCategory === category 
                  ? "bg-gold text-black hover:bg-yellow-500" 
                  : "border-gold text-gold hover:bg-gold hover:text-black"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-lg font-bold text-white">{testimonial.name}</h3>
                          <p className="text-gold text-sm">{testimonial.service}</p>
                        </div>
                      </div>
                      {testimonial.video && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-gold hover:bg-gold/20"
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Content */}
                    <div className="flex-1 mb-4">
                      <Quote className="w-8 h-8 text-gold/30 mb-2" />
                      <p className="text-gray-300 leading-relaxed">
                        {testimonial.text}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 ml-1" />
                        {testimonial.date}
                      </div>
                      <div className="flex items-center text-gold">
                        <CheckCircle className="w-4 h-4 ml-1" />
                        تأیید شده
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نظرات <span className="text-gradient">ویدئویی</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              مشاهد مستقیم تجربیات مشتریان ما در قالب ویدئو
            </p>
          </motion.div>

          <Carousel className="max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.filter(t => t.video).map((testimonial) => (
                <CarouselItem key={testimonial.id}>
                  <Card className="bg-gray-900 border-gold/20 p-8">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center mb-6">
                        <div className="text-center">
                          <Play className="w-16 h-16 text-gold mx-auto mb-4" />
                          <p className="text-gray-300">ویدئوی نظر {testimonial.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-white">{testimonial.name}</h3>
                          <p className="text-gold">{testimonial.service}</p>
                        </div>
                        <div className="flex items-center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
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
              شما هم <span className="text-gradient">تجربه خود</span> را به اشتراک بگذارید
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              اگر از خدمات کلینیک رز نویر استفاده کرده‌اید، نظر خود را با ما به اشتراک بگذارید
            </p>
            <Button
              size="lg"
              className="bg-gold text-black hover:bg-yellow-500 text-lg px-8 py-4"
              asChild
            >
              <a href="/contact">
                ثبت نظر شما
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}