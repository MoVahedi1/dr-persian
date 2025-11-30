import { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Award, CheckCircle, ChevronLeft, Calendar, Phone, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export const metadata: Metadata = {
  title: 'بوتاکس | کلینیک زیبایی رز نویر',
  description: 'خدمات تخصصی بوتاکس برای رفع چین و چروک و جوانسازی پوست با بهترین کیفیت و قیمت مناسب در کلینیک رز نویر',
  keywords: ['بوتاکس', 'رفع چین و چروک', 'جوانسازی پوست', 'بوتاکس پیشانی', 'بوتاکس دور چشم'],
};

export default function BotoxPage() {
  const beforeAfter = [
    {
      before: '/api/placeholder/400/300',
      after: '/api/placeholder/400/300',
      description: 'بوتاکس پیشانی و خط اخم'
    },
    {
      before: '/api/placeholder/400/300',
      after: '/api/placeholder/400/300',
      description: 'بوتاکس دور چشم و پنجه کلاغی'
    },
    {
      before: '/api/placeholder/400/300',
      after: '/api/placeholder/400/300',
      description: 'بوتاکس خط لبخند'
    }
  ];

  const benefits = [
    'رفع چین و چروک‌های دینامیک',
    'جوانسازی پوست صورت',
    'پیشگیری از ایجاد چین و چروک',
    'بهبود خط اخم و پیشانی',
    'رفع خطوط دور چشم',
    'ماندگاری ۴-۶ ماه',
    'بدون نیاز به جراحی',
    'بدون دوره نقاهت'
  ];

  const faqs = [
    {
      question: 'بوتاکس چیست و چگونه کار می‌کند؟',
      answer: 'بوتاکس یک پروتئین خالص‌سازی شده است که با فلج کردن موقت عضلات، باعث رفع چین و چروک‌های ناشی از حرکت عضلات می‌شود. این درمان به طور موقت عضلات را شل می‌کند و پوست صاف‌تر به نظر می‌رسد.'
    },
    {
      question: 'مدت زمان اثر بوتاکس چقدر است؟',
      answer: 'اثر بوتاکس معمولاً ۳ تا ۷ روز پس از درمان شروع می‌شود و پس از ۲ هفته به حداکثر می‌رسد. ماندگاری آن معمولاً ۴ تا ۶ ماه است و برای حفظ نتیجه نیاز به تکرار درمان دارد.'
    },
    {
      question: 'آیا تزریق بوتاکس دردناک است؟',
      answer: 'تزریق بوتاکس معمولاً درد بسیار کمی دارد. قبل از درمان از کرم بی‌حسی استفاده می‌شود و سوزن‌های بسیار نازک باعث کاهش درد می‌شوند. بیشتر افراد درد خفیفی شبیه به نیش پشه احساس می‌کنند.'
    },
    {
      question: 'عوارض جانبی بوتاکس چیست؟',
      answer: 'عوارض جانبی بوتاکس معمولاً خفیف و موقت هستند و شامل کبری خفیف، تورم، قرمزی در محل تزریق و سردرد خفیف می‌شوند. این عوارض معمولاً طی چند روز برطرف می‌شوند.'
    },
    {
      question: 'چه کسانی کاندید مناسبی برای بوتاکس هستند؟',
      answer: 'افراد بالای ۱۸ سال که چین و چروک‌های دینامیک (ناشی از حرکت عضلات) دارند، کاندیدای مناسبی برای بوتاکس هستند. زنان باردار و شیرده، افراد با بیماری‌های عصبی-عضلانی و افراد حساس به مواد تشکیل‌دهنده بوتاکس نباید این درمان را انجام دهند.'
    },
    {
      question: 'تفاوت بوتاکس با فیلر چیست؟',
      answer: 'بوتاکس عضلات را شل می‌کند و چین و چروک‌های دینامیک را درمان می‌کند، در حالی که فیلر حجم اضافه می‌کند و چین و چروک‌های استاتیک را پر می‌کند. بوتاکس برای خط اخم، پیشانی و دور چشم مناسب است، در حالی که فیلر برای گودی زیر چشم، خط لبخند و حجم‌دهی لب استفاده می‌شود.'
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
            alt="خدمات بوتاکس در کلینیک رز نویر"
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
              درمان <span className="text-gradient">بوتاکس</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              رفع چین و چروک‌ها و جوانسازی پوست با بهترین کیفیت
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
                بوتاکس، راه حل <span className="text-gradient">مؤثر</span> برای جوانسازی
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  بوتاکس یکی از محبوب‌ترین و ایمن‌ترین روش‌های جوانسازی پوست است که برای رفع چین و چروک‌های ناشی از حرکت عضلات صورت استفاده می‌شود. این درمان غیرتهاجمی و بدون نیاز به جراحی، نتایج سریع و طبیعی ارائه می‌دهد.
                </p>
                <p>
                  در کلینیک رز نویر، ما از بهترین برندهای بوتاکس با کیفیت تضمین شده استفاده می‌کنیم و تزریق توسط پزشکان متخصص و با تجربه انجام می‌شود تا بهترین نتیجه ممکن را برای شما به ارمغان آورد.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Clock className="w-5 h-5 text-gold" />
                    <span>مدت درمان: ۱۵-۳۰ دقیقه</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Users className="w-5 h-5 text-gold" />
                    <span>دوره نقاهت: بدون نیاز</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Award className="w-5 h-5 text-gold" />
                    <span>ماندگاری: ۴-۶ ماه</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Star className="w-5 h-5 text-gold" />
                    <span>رضایت: ۹۸٪</span>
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
                alt="فرآیند تزریق بوتاکس"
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
              مزایای <span className="text-gradient">بوتاکس</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              چرا بوتاکس انتخاب اول بسیاری از افراد برای جوانسازی است؟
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

      {/* Before & After */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نمونه کارهای <span className="text-gradient">قبل و بعد</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              نتایج واقعی مراجعین ما را مشاهده کنید
            </p>
          </motion.div>

          <Carousel className="max-w-4xl mx-auto">
            <CarouselContent>
              {beforeAfter.map((item, index) => (
                <CarouselItem key={index}>
                  <Card className="bg-gray-900 border-gold/20 p-8">
                    <CardContent className="p-0">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="text-gold font-bold mb-2">قبل از درمان</h4>
                          <img
                            src={item.before}
                            alt="قبل از بوتاکس"
                            className="w-full h-64 object-cover rounded-lg"
                          />
                        </div>
                        <div>
                          <h4 className="text-gold font-bold mb-2">بعد از درمان</h4>
                          <img
                            src={item.after}
                            alt="بعد از بوتاکس"
                            className="w-full h-64 object-cover rounded-lg"
                          />
                        </div>
                      </div>
                      <p className="text-gray-300 text-center">{item.description}</p>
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
              پاسخ به سوالات پرتکرار شما درباره درمان بوتاکس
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