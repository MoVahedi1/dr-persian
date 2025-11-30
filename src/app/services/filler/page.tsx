import { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Award, CheckCircle, ChevronLeft, Calendar, Phone, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export const metadata: Metadata = {
  title: 'فیلر | کلینیک زیبایی رز نویر',
  description: 'خدمات تخصصی فیلر برای حجم‌دهی و فرم‌دهی به صورت با بهترین کیفیت و قیمت مناسب در کلینیک رز نویر',
  keywords: ['فیلر', 'حجم‌دهی صورت', 'فرم‌دهی لب', 'فیلر گودی زیر چشم', 'ژل‌تزریق'],
};

export default function FillerPage() {
  const benefits = [
    'حجم‌دهی طبیعی به اعضای صورت',
    'رفع خطوط و چین و چروک‌های استاتیک',
    'فرم‌دهی به لب‌ها و گونه‌ها',
    'رفع گودی زیر چشم',
    'بهبود خط فک و چانه',
    'ماندگاری ۱۲-۱۸ ماه',
    'بدون نیاز به جراحی',
    'نتایج فوری و طبیعی'
  ];

  const faqs = [
    {
      question: 'فیلر چیست و از چه موادی ساخته شده است؟',
      answer: 'فیلر یا ژل‌تزریق ماده‌ای بر پایه اسید هیالورونیک است که به طور طبیعی در بدن وجود دارد. این ماده با جذب آب، حجم ایجاد کرده و چین و چروک‌ها را پر می‌کند.'
    },
    {
      question: 'ماندگاری فیلر چقدر است؟',
      answer: 'ماندگاری فیلر بسته به نوع محصول، ناحیه درمان و متابولیسم فرد، معمولاً بین ۱۲ تا ۱۸ ماه است. برای حفظ نتیجه، نیاز به تکرار درمان دارد.'
    },
    {
      question: 'آیا تزریق فیلر دردناک است؟',
      answer: 'اکثر فیلرها حاوی لیدوکائین هستند که باعث بی‌حسی موضعی می‌شود. همچنین قبل از درمان از کرم بی‌حسی استفاده می‌شود تا درد به حداقل برسد.'
    },
    {
      question: 'عوارض جانبی فیلر چیست؟',
      answer: 'عوارض جانبی معمولاً خفیف و موقت هستند و شامل کبری، تورم، قرمزی و حساسیت در محل تزریق می‌شوند. این عوارض معمولاً طی چند روز برطرف می‌شوند.'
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
            alt="خدمات فیلر در کلینیک رز نویر"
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
              درمان <span className="text-gradient">فیلر</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              حجم‌دهی و فرم‌دهی طبیعی به صورت با بهترین کیفیت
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
                فیلر، حجم‌دهی <span className="text-gradient">طبیعی</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  فیلر یا ژل‌تزریق یکی از محبوب‌ترین روش‌های حجم‌دهی و فرم‌دهی به صورت است که با استفاده از اسید هیالورونیک، چین و چروک‌ها را پر کرده و حجم از دست رفته را بازمی‌گرداند.
                </p>
                <p>
                  در کلینیک رز نویر، ما از بهترین برندهای فیلر با کیفیت تضمین شده استفاده می‌کنیم و تزریق توسط پزشکان متخصص با تکنیک‌های پیشرفته انجام می‌شود تا طبیعی‌ترین نتیجه ممکن را برای شما به ارمغان آورد.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Clock className="w-5 h-5 text-gold" />
                    <span>مدت درمان: ۳۰-۶۰ دقیقه</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Users className="w-5 h-5 text-gold" />
                    <span>دوره نقاهت: ۱-۲ روز</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Award className="w-5 h-5 text-gold" />
                    <span>ماندگاری: ۱۲-۱۸ ماه</span>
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
                alt="فرآیند تزریق فیلر"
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
              مزایای <span className="text-gradient">فیلر</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              چرا فیلر انتخابی عالی برای حجم‌دهی و فرم‌دهی است؟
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
              پاسخ به سوالات پرتکرار شما درباره درمان فیلر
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
              آماده‌اید تا <span className="text-gradient">حجم</span> را بازگردانید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز مشاوره رایگان خود را رزرو کنید و بهترین راه حل برای حجم‌دهی طبیعی خود را پیدا کنید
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