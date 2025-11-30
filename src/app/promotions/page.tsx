'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Gift, Clock, Users, Calendar, Tag, CheckCircle, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'تخفیف‌ها و پیشنهادات ویژه | کلینیک زیبایی رز نویر',
  description: 'مشاهده آخرین تخفیف‌ها و پیشنهادات ویژه کلینیک زیبایی رز نویر',
  keywords: ['تخفیف', 'پیشنهاد ویژه', 'جشنواره', 'ارزان‌تر', 'off'],
};

export default function PromotionsPage() {
  const [selectedCategory, setSelectedCategory] = useState('همه');

  const promotions = [
    {
      id: 1,
      title: 'جشنواره پاییزی زیبایی',
      description: 'تا ۳۰٪ تخفیف بر روی تمام خدمات جوانسازی و زیبایی',
      discount: '۳۰٪',
      category: 'جشنواره',
      validUntil: '۱۴۰۳/۰۹/۳۰',
      image: '/api/placeholder/400/300',
      services: ['بوتاکس', 'فیلر', 'هایفو', 'لیفت نخ'],
      conditions: [
        'معتبر برای تمامی خدمات جوانسازی',
        'تا تاریخ ۱۴۰۳/۰۹/۳۰',
        'غیرقابل ترکیب با سایر تخفیف‌ها',
        'فقط برای نوبت‌های آنلاین'
      ],
      popular: true
    },
    {
      id: 2,
      title: 'پکیج کامل جوانسازی',
      description: 'بوتاکس + فیلر + هایفو با قیمت استثنایی',
      discount: '۲۵٪',
      category: 'پکیج',
      originalPrice: '۸,۵۰۰,۰۰۰',
      newPrice: '۶,۳۷۵,۰۰۰',
      validUntil: '۱۴۰۳/۱۰/۱۵',
      image: '/api/placeholder/400/300',
      services: ['بوتاکس کامل صورت', 'فیلر حجم‌دهی', 'هایفو کامل'],
      conditions: [
        'شامل ۳ جلسه درمان',
        'مشاوره رایگان',
        'پیگیری کامل',
        'تا تاریخ ۱۴۰۳/۱۰/۱۵'
      ],
      popular: false
    },
    {
      id: 3,
      title: 'تخفیف ویژه دوستانی',
      description: 'با معرفی دوستان خود، هر دو نفر ۱۵٪ تخفیف بگیرید',
      discount: '۱۵٪',
      category: 'دوستانی',
      validUntil: '۱۴۰۳/۱۲/۳۰',
      image: '/api/placeholder/400/300',
      services: ['تمام خدمات'],
      conditions: [
        'معرفی حداقل یک دوست',
        'هر دو نفر ۱۵٪ تخفیف',
        'غیرقابل انتقال به دیگران',
        'تا تاریخ ۱۴۰۳/۱۲/۳۰'
      ],
      popular: false
    },
    {
      id: 4,
      title: 'جشن روز دانشجو',
      description: 'با ارائه دانشجویی، ۲۰٪ تخفیف بر روی تمام خدمات',
      discount: '۲۰٪',
      category: 'ویژه',
      validUntil: '۱۴۰۳/۰۸/۳۰',
      image: '/api/placeholder/400/300',
      services: ['تمام خدمات'],
      conditions: [
        'ارائه کارت دانشجویی معتبر',
        'فقط برای دانشجویان',
        'تا تاریخ ۱۴۰۳/۰۸/۳۰',
        'غیرقابل ترکیب با تخفیف‌های دیگر'
      ],
      popular: false
    },
    {
      id: 5,
      title: 'پکیج عروس',
      description: 'خدمات کامل زیبایی برای روز عروسی با تخفیف ویژه',
      discount: '۳۵٪',
      category: 'پکیج',
      originalPrice: '۱۵,۰۰۰,۰۰۰',
      newPrice: '۹,۷۵۰,۰۰۰',
      validUntil: '۱۴۰۳/۱۱/۳۰',
      image: '/api/placeholder/400/300',
      services: ['پاکسازی پوست', 'بوتاکس', 'فیلر', 'میکاپ عروس'],
      conditions: [
        'شامل ۴ جلسه درمان',
        'مشاوره رایگان',
        'هدیه ویژه عروس',
        'تا تاریخ ۱۴۰۳/۱۱/۳۰'
      ],
      popular: true
    },
    {
      id: 6,
      title: 'لیزر موهای زائد - جلسه سوم رایگان',
      description: 'پرداخت هزینه ۲ جلسه، جلسه سوم کاملاً رایگان',
      discount: 'رایگان',
      category: 'لیزر',
      validUntil: '۱۴۰۳/۱۰/۳۱',
      image: '/api/placeholder/400/300',
      services: ['لیزر موهای زائد'],
      conditions: [
        'فقط برای نوبت‌های جدید',
        'شامل تمام نواحی بدن',
        'تا تاریخ ۱۴۰۳/۱۰/۳۱',
        'غیرقابل انتقال به دیگران'
      ],
      popular: false
    }
  ];

  const categories = ['همه', 'جشنواره', 'پکیج', 'ویژه', 'دوستانی', 'لیزر'];

  const filteredPromotions = selectedCategory === 'همه' 
    ? promotions 
    : promotions.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="تخفیف‌ها و پیشنهادات ویژه کلینیک رز نویر"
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
              تخفیف‌ها و <span className="text-gradient">پیشنهادات ویژه</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              بهترین فرصت برای خدمات زیبایی با قیمت‌های استثنایی
            </p>
          </motion.div>
        </div>
      </section>

      {/* Alert Banner */}
      <section className="py-8 bg-gradient-to-r from-red-500/20 to-orange-500/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center"
          >
            <div className="flex items-center justify-center space-x-2 space-x-reverse">
              <Clock className="w-5 h-5 text-red-400" />
              <span className="text-red-400 font-bold">
                پیشنهادات محدود! فرصت را از دست ندهید
              </span>
            </div>
          </motion.div>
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

      {/* Promotions Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPromotions.map((promotion, index) => (
              <motion.div
                key={promotion.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 overflow-hidden relative ${
                  promotion.popular ? 'ring-2 ring-gold/50' : ''
                }`}>
                  {promotion.popular && (
                    <div className="absolute top-4 left-4 z-10">
                      <div className="bg-gold text-black px-3 py-1 rounded-full text-xs font-bold flex items-center">
                        <Star className="w-3 h-3 ml-1" />
                        محبوب‌ترین
                      </div>
                    </div>
                  )}
                  
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={promotion.image}
                      alt={promotion.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-4 right-4">
                      <div className="bg-red-500 text-white px-3 py-2 rounded-lg font-bold text-lg">
                        {promotion.discount} تخفیف
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{promotion.title}</h3>
                    <p className="text-gray-300 mb-4">{promotion.description}</p>
                    
                    {promotion.originalPrice && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-gray-400 line-through text-sm">
                              {promotion.originalPrice} تومان
                            </span>
                            <div className="text-2xl font-bold text-gold">
                              {promotion.newPrice} تومان
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 ml-2 text-gold" />
                        <span>معتبر تا: {promotion.validUntil}</span>
                      </div>
                      
                      <div>
                        <h4 className="text-white font-bold mb-2">خدمات شامل:</h4>
                        <div className="flex flex-wrap gap-2">
                          {promotion.services.map((service, idx) => (
                            <span key={idx} className="bg-gold/20 text-gold px-2 py-1 rounded text-xs">
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-white font-bold mb-2">شرایط استفاده:</h4>
                      <ul className="text-gray-300 text-sm space-y-1">
                        {promotion.conditions.map((condition, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle className="w-3 h-3 text-gold ml-2 mt-0.5 flex-shrink-0" />
                            {condition}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      className="w-full bg-gold text-black hover:bg-yellow-500"
                      asChild
                    >
                      <a href="/booking">
                        <Gift className="w-4 h-4 ml-2" />
                        دریافت تخفیف
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              چرا <span className="text-gradient">تخفیف‌های</span> ما؟
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              مزایای استفاده از پیشنهادات ویژه کلینیک رز نویر
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Tag className="w-8 h-8" />,
                title: 'قیمت‌های استثنایی',
                description: 'تخفیف‌های ویژه و متنوع برای تمام خدمات'
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: 'زمان محدود',
                description: 'فرصت‌های طلایی با زمان محدود'
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'تخفیف دوستانی',
                description: 'با معرفی دوستان، تخفیف بیشتری بگیرید'
              },
              {
                icon: <Gift className="w-8 h-8" />,
                title: 'هدایای ویژه',
                description: 'خدمات رایگان و هدایای همراه تخفیف‌ها'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-gold mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-300">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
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
              فرصت <span className="text-gradient">طلایی</span> را از دست ندهید!
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز نوبت خود را رزرو کنید و از تخفیف‌های ویژه بهره‌مند شوید
            </p>
            <Button
              size="lg"
              className="bg-gold text-black hover:bg-yellow-500 text-lg px-8 py-4"
              asChild
            >
              <a href="/booking">
                <Calendar className="w-5 h-5 ml-2" />
                رزرو فوری نوبت
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}