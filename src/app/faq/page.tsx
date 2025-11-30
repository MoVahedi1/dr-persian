'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { HelpCircle, Search, ChevronDown, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata = {
  title: 'سوالات متداول | کلینیک زیبایی رز نویر',
  description: 'پاسخ به سوالات پرتکرار درباره خدمات زیبایی در کلینیک رز نویر',
  keywords: ['سوالات متداول', 'FAQ', 'پرسش و پاسخ', 'سوالات زیبایی'],
};

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqData = [
    {
      category: 'خدمات عمومی',
      questions: [
        {
          question: 'آیا مشاوره در کلینیک رز نویر رایگان است؟',
          answer: 'بله، مشاوره اولیه برای تمام خدمات زیبایی کاملاً رایگان است. در این جلسه، پزشک متخصص وضعیت شما را بررسی کرده و بهترین روش درمانی را پیشنهاد می‌دهد.'
        },
        {
          question: 'آیا خدمات شما بیمه دارد؟',
          answer: 'خدمات زیبایی معمولاً تحت پوشش بیمه نیستند، اما ما امکان پرداخت اقساطی برای خدمات بالای ۲ میلیون تومان را فراهم کرده‌ایم تا هزینه‌ها برای شما قابل مدیریت باشد.'
        },
        {
          question: 'آیا برای اولین مراجعه نیاز به نوبت قبلی دارم؟',
          answer: 'بله، برای جلوگیری از اتلاف وقت شما، توصیه می‌کنیم حتماً قبل از مراجعه نوبت بگیرید. می‌توانید از طریق وب‌سایت یا تماس تلفنی نوبت خود را رزرو کنید.'
        }
      ]
    },
    {
      category: 'بوتاکس',
      questions: [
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
          question: 'چه کسانی کاندید مناسبی برای بوتاکس هستند؟',
          answer: 'افراد بالای ۱۸ سال که چین و چروک‌های دینامیک (ناشی از حرکت عضلات) دارند، کاندیدای مناسبی برای بوتاکس هستند. زنان باردار و شیرده، افراد با بیماری‌های عصبی-عضلانی و افراد حساس به مواد تشکیل‌دهنده بوتاکس نباید این درمان را انجام دهند.'
        }
      ]
    },
    {
      category: 'فیلر',
      questions: [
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
          question: 'تفاوت بوتاکس با فیلر چیست؟',
          answer: 'بوتاکس عضلات را شل می‌کند و چین و چروک‌های دینامیک را درمان می‌کند، در حالی که فیلر حجم اضافه می‌کند و چین و چروک‌های استاتیک را پر می‌کند. بوتاکس برای خط اخم، پیشانی و دور چشم مناسب است، در حالی که فیلر برای گودی زیر چشم، خط لبخند و حجم‌دهی لب استفاده می‌شود.'
        }
      ]
    },
    {
      category: 'لیزر موهای زائد',
      questions: [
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
      ]
    },
    {
      category: 'کاشت مو',
      questions: [
        {
          question: 'کاشت مو طبیعی چگونه انجام می‌شود؟',
          answer: 'در روش FIT، گرافت‌های مو به صورت تک‌تکی از پشت سر برداشته شده و در ناحیه کم‌پشت کاشته می‌شوند. این روش کاملاً طبیعی و دائمی است.'
        },
        {
          question: 'دوره نقاهت کاشت مو چقدر است؟',
          answer: 'دوره نقاهت معمولاً ۷ تا ۱۰ روز است. پس از ۲ هفته می‌توانید به کارهای عادی بازگردید. نتیجه نهایی پس از ۹ تا ۱۲ ماه مشخص می‌شود.'
        },
        {
          question: 'آیا کاشت مو دردناک است؟',
          answer: 'کاشت مو تحت بی‌حسی موضعی انجام می‌شود و درد بسیار کمی دارد. پس از درمان ممکن است درد خفیفی وجود داشته باشد که با مسکن‌های معمولی کنترل می‌شود.'
        },
        {
          question: 'نتیجه کاشت مو دائمی است؟',
          answer: 'بله، موهای کاشته شده دائمی هستند و ریزش طبیعی دارند. اما موهای موجود در ناحیه گیرنده ممکن است همچنان ریزش طبیعی داشته باشند.'
        }
      ]
    },
    {
      category: 'هایفو',
      questions: [
        {
          question: 'هایفو چیست و چگونه کار می‌کند؟',
          answer: 'هایفو (HIFU) از امواج فراصوت متمرکز برای گرم کردن لایه‌های عمیق پوست استفاده می‌کند. این گرما باعث تحریک کلاژن‌سازی و سفت شدن پوست می‌شود.'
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
      ]
    }
  ];

  const filteredFAQ = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="سوالات متداول کلینیک رز نویر"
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
              سوالات <span className="text-gradient">متداول</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              پاسخ به سوالات پرتکرار شما درباره خدمات زیبایی
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="جستجوی سوال خود را اینجا بنویسید..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-800 border-gold/20 text-white placeholder-gray-400 pr-12 h-12 text-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {filteredFAQ.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              className="mb-16"
            >
              <Card className="bg-gray-900 border-gold/20 p-8">
                <CardContent className="p-0">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center">
                    <HelpCircle className="w-8 h-8 text-gold ml-3" />
                    {category.category}
                  </h2>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${categoryIndex}-${faqIndex}`}
                        className="bg-gray-800 border-gold/10 rounded-lg"
                      >
                        <AccordionTrigger className="text-white hover:text-gold px-6 text-right">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-300 px-6 pb-6 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {filteredFAQ.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center py-20"
            >
              <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                سوالی با این مشخصات یافت نشد.
              </p>
              <p className="text-gray-500 mt-2">
                لطفاً با کلمات کلیدی دیگر جستجو کنید یا با ما تماس بگیرید.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-gold/20 to-yellow-500/20 rounded-2xl p-12 text-center border border-gold/30"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              سوال دارید؟ <span className="text-gradient">با ما تماس بگیرید</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              اگر پاسخ سوال خود را در بالا پیدا نکردید، کارشناسان ما آماده پاسخگویی هستند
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
                <a href="/contact">
                  <Calendar className="w-5 h-5 ml-2" />
                  فرم تماس
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}