'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Award, CheckCircle, ChevronLeft, Calendar, Phone, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = {
  title: 'هایفو | کلینیک زیبایی رز نویر',
  description: 'خدمات تخصصی هایفو برای جوانسازی پوست با بهترین کیفیت و قیمت مناسب در کلینیک رز نویر',
  keywords: ['هایفو', 'جوانسازی پوست', 'لیفتینگ پوست', 'HIFU', 'بدون جراحی'],
};

export default function HIFUPage() {
  const benefits = [
    'جوانسازی بدون نیاز به جراحی',
    'لیفتینگ طبیعی و ماندگار',
    'تحریک کلاژن‌سازی پوست',
    'بدون دوره نقاهت طولانی',
    'مناسب برای صورت و گردن',
    'ماندگاری ۲-۳ سال',
    'بدون درد و عوارض جانبی',
    'نتایج فوری و قابل مشاهده'
  ];

  const faqs = [
    {
      question: 'هایفو چیست و چگونه کار می‌کند؟',
      answer: 'هایفو (High-Intensity Focused Ultrasound) از امواج فراصوت متمرکز برای گرم کردن لایه‌های عمیق پوست استفاده می‌کند. این گرما باعث تحریک کلاژن‌سازی و سفت شدن پوست می‌شود.'
    },
    {
      question: 'هایفو برای چه کسانی مناسب است؟',
      answer: 'هایفو برای افرادی که دچار افتادگی خفیف تا متوسط پوست هستند و به دنبال روش غیرتهاجمی برای جوانسازی هستند، مناسب است.'
    },
    {
      question: 'ماندگاری اثر هایفو چقدر است؟',
      answer: 'نتایج هایفو معمولاً ۲ تا ۳ سال باقی می‌ماند، البته با رعایت مراقبت‌های پوستی و سبک زندگی مناسب.'
    },
    {
      question: 'آیا هایفو دردناک است؟',
      answer: 'هایفو معمولاً درد خفیفی دارد که به صورت گرمای سوزان احساس می‌شود. قبل از درمان می‌توان از مسکن‌های خفیف استفاده کرد.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="خدمات هایفو در کلینیک رز نویر"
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
              درمان <span className="text-gradient">هایفو</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              جوانسازی پوست با امواج فراصوت - بدون جراحی و درد
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                هایفو، جوانسازی <span className="text-gradient">بدون جراحی</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  هایفو یکی از جدیدترین و مؤثرترین روش‌های جوانسازی پوست است که بدون نیاز به جراحی، لیفتینگ و سفت شدن پوست را فراهم می‌کند. این روش با استفاده از امواج فراصوت متمرکز، لایه‌های عمیق پوست را هدف قرار داده و کلاژن‌سازی را تحریک می‌کند.
                </p>
                <p>
                  در کلینیک رز نویر، ما از جدیدترین دستگاه‌های هایفو با تکنولوژی پیشرفته استفاده می‌کنیم تا بهترین نتیجه ممکن را برای شما به ارمغان آوریم.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Clock className="w-5 h-5 text-gold" />
                    <span>مدت درمان: ۶۰-۹۰ دقیقه</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Users className="w-5 h-5 text-gold" />
                    <span>دوره نقاهت: فوری</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Award className="w-5 h-5 text-gold" />
                    <span>ماندگاری: ۲-۳ سال</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Star className="w-5 h-5 text-gold" />
                    <span>رضایت: ۹۶٪</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="/api/placeholder/600/400"
                alt="فرآیند درمان هایفو"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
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
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              مزایای <span className="text-gradient">هایفو</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              چرا هایفو انتخابی عالی برای جوانسازی است؟
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 p-6">
                  <CardContent className="p-0 flex items-start space-x-3 space-x-reverse">
                    <CheckCircle className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <p className="text-gray-300">{benefit}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              سوالات <span className="text-gradient">متداول</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              پاسخ به سوالات پرتکرار شما درباره درمان هایفو
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-gray-900 border-gold/20 rounded-lg"
                >
                  <AccordionTrigger className="text-white hover:text-gold px-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-300 px-6 pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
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
              آماده‌اید تا <span className="text-gradient">جوانی</span> را تجربه کنید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز مشاوره رایگان خود را رزرو کنید و اولین قدم را به سمت پوستی جوان و زیبا بردارید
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
                <Link href="/services">
                  <ChevronLeft className="w-5 h-5 ml-2" />
                  بازگشت به خدمات
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}