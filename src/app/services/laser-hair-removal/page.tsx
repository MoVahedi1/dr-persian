'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Award, CheckCircle, ChevronLeft, Calendar, Phone, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = {
  title: 'لیزر موهای زائد | کلینیک زیبایی رز نویر',
  description: 'خدمات تخصصی لیزر موهای زائد با بهترین کیفیت و قیمت مناسب در کلینیک رز نویر',
  keywords: ['لیزر موهای زائد', 'لیزر مو', 'حذف موهای زائد', 'لیزر الکساندرایت', 'لیزر دیود'],
};

export default function LaserHairRemovalPage() {
  const benefits = [
    'حذف دائمی موهای زائد',
    'بدون درد و با کمترین عوارض',
    'مناسب برای تمام نواحی بدن',
    'نتایج سریع و قابل مشاهده',
    'دستگاه‌های پیشرفته و ایمن',
    'کاهش رشد مو تا ۹۰٪',
    'مناسب برای انواع پوست',
    'بدون نیاز به مراقبت‌های پیچیده'
  ];

  const faqs = [
    {
      question: 'لیزر موهای زائد چگونه کار می‌کند؟',
      answer: 'لیزر با انتشار نور متمرکز، فولیکول‌های مو را هدف قرار داده و با تولید گرما، ریشه مو را از بین می‌برد. این روش باعث کاهش دائمی رشد مو می‌شود.'
    },
    {
      question: 'چند جلسه لیزر برای نتیجه لازم است؟',
      answer: 'معمولاً ۶ تا ۸ جلسه با فاصله ۴ تا ۶ هفته برای نتیجه مطلوب لازم است. تعداد جلسات بسته به نوع پوست، رنگ مو و ناحیه درمان متغیر است.'
    },
    {
      question: 'آیا لیزر موهای زائد دردناک است؟',
      answer: 'لیزر معمولاً درد خفیفی دارد که شبیه به ضربه کوچک کشیده بند است. دستگاه‌های جدید دارای سیستم خنک‌کننده هستند که درد را به حداقل می‌رسانند.'
    },
    {
      question: 'چه کسانی کاندید مناسبی برای لیزر هستند؟',
      answer: 'افراد با پوست روشن و موهای تیره بهترین نتیجه را می‌گیرند. لیزر برای موهای بور، قرمز یا خاکستری مناسب نیست. همچنین افرادی که پوست برنزه دارند باید قبل از لیزر صبر کنند تا برنزه از بین برود.'
    }
  ];

  const treatmentAreas = [
    { name: 'صورت', sessions: '۶-۸ جلسه', price: 'از ۳۰۰,۰۰۰ تومان' },
    { name: 'بیکینی', sessions: '۶-۸ جلسه', price: 'از ۴۵۰,۰۰۰ تومان' },
    { name: 'زیر بغل', sessions: '۶-۸ جلسه', price: 'از ۳۵۰,۰۰۰ تومان' },
    { name: 'پاها', sessions: '۶-۸ جلسه', price: 'از ۴۰۰,۰۰۰ تومان' },
    { name: 'دست‌ها', sessions: '۴-۶ جلسه', price: 'از ۲۵۰,۰۰۰ تومان' },
    { name: 'قفسه سینه', sessions: '۶-۸ جلسه', price: 'از ۵۰۰,۰۰۰ تومان' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="خدمات لیزر موهای زائد در کلینیک رز نویر"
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
              لیزر <span className="text-gradient">موهای زائد</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              حذف دائمی و بدون درد موهای ناخواسته با بهترین دستگاه‌ها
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
                لیزر، راه حل <span className="text-gradient">دائمی</span> موهای زائد
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  لیزر موهای زائد یکی از بهترین و مؤثرترین روش‌ها برای حذف دائمی موهای ناخواسته است. در کلینیک رز نویر، ما از جدیدترین دستگاه‌های لیزر الکساندرایت و دیود استفاده می‌کنیم تا بهترین نتیجه را برای شما به ارمغان آوریم.
                </p>
                <p>
                  این روش برای تمام نواحی بدن مناسب است و با کمترین درد و عوارض جانبی همراه است. نتایج درمان پس از چند جلسه قابل مشاهده است و با ادامه درمان، موها به طور کامل از بین می‌روند.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Clock className="w-5 h-5 text-gold" />
                    <span>مدت درمان: ۱۵-۶۰ دقیقه</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Users className="w-5 h-5 text-gold" />
                    <span>دوره نقاهت: بدون نیاز</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Award className="w-5 h-5 text-gold" />
                    <span>ماندگاری: دائمی</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Star className="w-5 h-5 text-gold" />
                    <span>رضایت: ۹۷٪</span>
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
                alt="فرآیند لیزر موهای زائد"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Treatment Areas */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نواحی <span className="text-gradient">درمانی</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              لیزر موهای زائد برای تمام نواحی بدن مناسب است
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatmentAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 p-6">
                  <CardContent className="p-0">
                    <h3 className="text-xl font-bold text-white mb-3">{area.name}</h3>
                    <div className="space-y-2 text-gray-300">
                      <div className="flex items-center justify-between">
                        <span>تعداد جلسات:</span>
                        <span className="text-gold">{area.sessions}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>قیمت هر جلسه:</span>
                        <span className="text-gold">{area.price}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              مزایای <span className="text-gradient">لیزر موهای زائد</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              چرا لیزر بهترین روش برای حذف موهای زائد است؟
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              پاسخ به سوالات پرتکرار شما درباره لیزر موهای زائد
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
              آماده‌اید تا <span className="text-gradient">پوستی صاف</span> داشته باشید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز مشاوره رایگان خود را رزرو کنید و اولین قدم را به سمت پوستی صاف و بدون موی زائد بردارید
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