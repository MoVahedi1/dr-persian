'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Phone, Calendar, Info, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'قیمت‌ها | کلینیک زیبایی رز نویر',
  description: 'لیست قیمت خدمات زیبایی در کلینیک رز نویر با بهترین کیفیت و تضمین',
  keywords: ['قیمت خدمات زیبایی', 'هزینه بوتاکس', 'قیمت فیلر', 'هزینه لیزر', 'قیمت کاشت مو'],
};

export default function PricesPage() {
  const [selectedCategory, setSelectedCategory] = useState('همه');

  const priceList = [
    {
      category: 'تزریقات زیبایی',
      services: [
        { name: 'بوتاکس پیشانی', price: '۱,۵۰۰,۰۰۰', duration: '۱۵ دقیقه', note: 'شامل خط اخم و پیشانی' },
        { name: 'بوتاکس دور چشم', price: '۱,۲۰۰,۰۰۰', duration: '۱۰ دقیقه', note: 'رفع پنجه کلاغی' },
        { name: 'بوتاکس کامل صورت', price: '۳,۵۰۰,۰۰۰', duration: '۳۰ دقیقه', note: 'تمام نواحی صورت' },
        { name: 'فیلر لب', price: '۲,۰۰۰,۰۰۰', duration: '۳۰ دقیقه', note: 'هر سی سی' },
        { name: 'فیلر گونه', price: '۲,۵۰۰,۰۰۰', duration: '۳۰ دقیقه', note: 'هر سی سی' },
        { name: 'فیلر خط خنده', price: '۱,۸۰۰,۰۰۰', duration: '۲۰ دقیقه', note: 'هر طرف' },
        { name: 'فیلر زیر چشم', price: '۲,۲۰۰,۰۰۰', duration: '۲۵ دقیقه', note: 'رفع گودی' },
        { name: 'چربی‌سازی صورت', price: 'از ۵,۰۰۰,۰۰۰', duration: '۶۰ دقیقه', note: 'بسته به ناحیه' }
      ]
    },
    {
      category: 'جوانسازی',
      services: [
        { name: 'هایفو کامل صورت', price: '۳,۵۰۰,۰۰۰', duration: '۹۰ دقیقه', note: 'تمام نواحی صورت' },
        { name: 'هایفو نیم صورت', price: '۲,۰۰۰,۰۰۰', duration: '۶۰ دقیقه', note: 'پایین صورت و گردن' },
        { name: 'لیفت نخ 8 نخی', price: '۴,۵۰۰,۰۰۰', duration: '۶۰ دقیقه', note: 'لیفت کامل صورت' },
        { name: 'لیفت نخ 4 نخی', price: '۲,۸۰۰,۰۰۰', duration: '۴۵ دقیقه', note: 'لیفت نیم صورت' },
        { name: 'مزوتراپی صورت', price: '۸۰۰,۰۰۰', duration: '۳۰ دقیقه', note: 'هر جلسه' },
        { name: 'PRP صورت', price: '۱,۲۰۰,۰۰۰', duration: '۴۵ دقیقه', note: 'جوانسازی پوست' }
      ]
    },
    {
      category: 'لیزر و لیزرتراپی',
      services: [
        { name: 'لیزر موهای زائد صورت', price: '۳۰۰,۰۰۰', duration: '۱۵ دقیقه', note: 'هر جلسه' },
        { name: 'لیزر موهای زائد بیکینی', price: '۴۵۰,۰۰۰', duration: '۲۰ دقیقه', note: 'هر جلسه' },
        { name: 'لیزر موهای زائد کل بدن', price: '۹۰۰,۰۰۰', duration: '۶۰ دقیقه', note: 'هر جلسه' },
        { name: 'لیزر پاکسازی پوست', price: '۴۵۰,۰۰۰', duration: '۲۰ دقیقه', note: 'هر جلسه' },
        { name: 'لیزر جوانسازی پوست', price: '۶۵۰,۰۰۰', duration: '۳۰ دقیقه', note: 'هر جلسه' },
        { name: 'لیزر درمان لک', price: '۵۵۰,۰۰۰', duration: '۲۵ دقیقه', note: 'هر جلسه' }
      ]
    },
    {
      category: 'خدمات مو',
      services: [
        { name: 'کاشت موی طبیعی (FIT)', price: 'از ۸,۰۰۰,۰۰۰', duration: '۴-۸ ساعت', note: 'بسته به تعداد گرافت' },
        { name: 'کاشت موی طبیعی (FUE)', price: 'از ۱۰,۰۰۰,۰۰۰', duration: '۶-۸ ساعت', note: 'بسته به تعداد گرافت' },
        { name: 'مزوتراپی مو', price: '۸۰۰,۰۰۰', duration: '۳۰ دقیقه', note: 'هر جلسه' },
        { name: 'PRP مو', price: '۱,۰۰۰,۰۰۰', duration: '۴۵ دقیقه', note: 'هر جلسه' },
        { name: 'مزوNeedling', price: '۹۰۰,۰۰۰', duration: '۴۵ دقیقه', note: 'هر جلسه' }
      ]
    },
    {
      category: 'تناسب اندام',
      services: [
        { name: 'لیپوماتیک شکم', price: 'از ۶,۰۰۰,۰۰۰', duration: '۲-۳ ساعت', note: 'بسته به حجم' },
        { name: 'لیپوماتیک پهلو', price: 'از ۴,۵۰۰,۰۰۰', duration: '۱-۲ ساعت', note: 'هر طرف' },
        { name: 'لیپوماتیک ران', price: 'از ۵,۰۰۰,۰۰۰', duration: '۲-۳ ساعت', note: 'هر طرف' },
        { name: 'پیکرتراشی با RF', price: '۱,۵۰۰,۰۰۰', duration: '۴۵ دقیقه', note: 'هر جلسه' },
        { name: 'کاویتیشن', price: '۸۰۰,۰۰۰', duration: '۳۰ دقیقه', note: 'هر جلسه' }
      ]
    }
  ];

  const categories = ['همه', ...priceList.map(item => item.category)];

  const filteredServices = selectedCategory === 'همه' 
    ? priceList.flatMap(item => item.services.map(service => ({ ...service, category: item.category })))
    : priceList.find(item => item.category === selectedCategory)?.services || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="قیمت خدمات کلینیک رز نویر"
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
              لیست <span className="text-gradient">قیمت‌ها</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              قیمت خدمات زیبایی با کیفیت تضمین شده و بهترین پزشکان
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gradient-luxury">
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

      {/* Price Table */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <Card className="bg-gray-900 border-gold/20 p-6">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">خدمات {selectedCategory === 'همه' ? 'همه' : selectedCategory}</h3>
                    <div className="flex items-center text-gold">
                      <Info className="w-4 h-4 ml-2" />
                      <span className="text-sm">قیمت‌ها به تومان</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {filteredServices.map((service, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.05 }}
                        className="border-b border-gray-700 pb-4 last:border-0"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between">
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-white mb-1">{service.name}</h4>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                              <span>مدت زمان: {service.duration}</span>
                              {service.note && <span>توضیحات: {service.note}</span>}
                            </div>
                          </div>
                          <div className="text-right mt-2 md:mt-0">
                            <div className="text-2xl font-bold text-gold">{service.price}</div>
                            <div className="text-xs text-gray-400">تومان</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Important Notes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-gradient-to-r from-gold/20 to-yellow-500/20 border-gold/30 p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 text-gold ml-2" />
                    نکات مهم
                  </h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• قیمت‌های فوق برای هر جلسه درمان می‌باشد</li>
                    <li>• تعداد جلسات مورد نیاز پس از مشاوره تعیین می‌شود</li>
                    <li>• امکان پرداخت اقساطی برای خدمات بالای ۲ میلیون تومان وجود دارد</li>
                    <li>• مشاوره قبل از درمان کاملاً رایگان می‌باشد</li>
                    <li>• تمامی خدمات شامل ضمانت کیفیت و پیگیری می‌باشد</li>
                    <li>• تخفیف‌های ویژه برای پکیج‌های درمانی در نظر گرفته شده است</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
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
              سوال درباره <span className="text-gradient">قیمت‌ها</span> دارید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              برای اطلاعات دقیق‌تر و مشاوره رایگان با کارشناسان ما تماس بگیرید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold text-black hover:bg-yellow-500 text-lg px-8 py-4"
                asChild
              >
                <a href="tel:02112345678">
                  <Phone className="w-5 h-5 ml-2" />
                  تماس با مشاور
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black text-lg px-8 py-4"
                asChild
              >
                <a href="/booking">
                  <Calendar className="w-5 h-5 ml-2" />
                  مشاوره رایگان
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}