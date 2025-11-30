'use client';

import { motion } from 'framer-motion';
import { FileText, CheckCircle, AlertCircle, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'شرایط استفاده | کلینیک زیبایی رز نویر',
  description: 'شرایط و قوانین استفاده از خدمات کلینیک زیبایی رز نویر',
  keywords: ['شرایط استفاده', 'قوانین', 'قرارداد', 'شرایط خدمات'],
};

export default function TermsPage() {
  const sections = [
    {
      title: 'پذیرش شرایط',
      icon: <CheckCircle className="w-6 h-6" />,
      content: 'با استفاده از خدمات کلینیک زیبایی رز نویر، شما شرایط و قوانین زیر را می‌پذیرید. اگر با این شرایط موافق نیستید، لطفاً از خدمات ما استفاده نکنید.'
    },
    {
      title: 'خدمات درمانی',
      icon: <FileText className="w-6 h-6" />,
      content: 'تمام خدمات درمانی توسط پزشکان مجرب و دارای پروانه انجام می‌شود. ما به بهترین کیفیت ممکن متعهد هستیم، اما نتایج درمانی ممکن است برای هر فرد متفاوت باشد.'
    },
    {
      title: 'مسئولیت‌ها',
      icon: <AlertCircle className="w-6 h-6" />,
      content: 'مشتریان موظف به ارائه اطلاعات صحیح و کامل هستند. کلینیک مسئولیت ناشی از اطلاعات نادرست را بر عهده ندارد.'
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
            alt="شرایط استفاده کلینیک رز نویر"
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
              شرایط <span className="text-gradient">استفاده</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              قوانین و شرایط استفاده از خدمات کلینیک زیبایی رز نویر
            </p>
          </motion.div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="bg-gray-900 border-gold/20 p-8 mb-12">
              <CardContent className="p-0">
                <div className="text-center mb-8">
                  <FileText className="w-16 h-16 text-gold mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-white mb-4">
                    شرایط و قوانین استفاده
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    با استفاده از خدمات کلینیک زیبایی رز نویر، شما موافقت خود را با شرایط و قوانین زیر اعلام می‌دارید.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {sections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-gray-900 border-gold/20 p-6 h-full">
                    <CardContent className="p-0">
                      <div className="text-gold mb-4 flex items-center">
                        {section.icon}
                        <h3 className="text-xl font-bold text-white mr-3">
                          {section.title}
                        </h3>
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        {section.content}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Detailed Terms */}
            <Card className="bg-gray-900 border-gold/20 p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-white mb-6">
                  شرایط و قوانین دقیق
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۱. نوبت‌دهی و لغو</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• نوبت‌ها باید حداقل ۲۴ ساعت قبل لغو شوند</li>
                      <li>• لغو نوبت با کمتر از ۲۴ ساعت مشمول جریمه است</li>
                      <li>• تاخیر بیش از ۱۵ دقیقه به منزله لغو نوبت است</li>
                      <li>• در موارد اضطراری، با هماهنگی امکان لغو وجود دارد</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۲. شرایط پرداخت</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• هزینه خدمات باید قبل از شروع درمان پرداخت شود</li>
                      <li>• امکان پرداخت نقدی و کارت وجود دارد</li>
                      <li>• برای خدمات بالای ۲ میلیون تومان، پرداخت اقساطی ممکن است</li>
                      <li>• قیمت‌ها شامل مالیات بر ارزش افزوده می‌باشد</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۳. مسئولیت‌های مشتری</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• ارائه اطلاعات صحیح و کامل پزشکی</li>
                      <li>• اطلاع دادن حساسیت‌ها و داروهای مصرفی</li>
                      <li>• رعایت دستورالعمل‌های بعد از درمان</li>
                      <li>• حضور به موقع در نوبت‌های تعیین شده</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۴. مسئولیت‌های کلینیک</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• ارائه خدمات با کیفیت و استاندارد</li>
                      <li>• حفظ حریم خصوصی اطلاعات مشتریان</li>
                      <li>• استفاده از تجهیزات استاندارد و بهداشتی</li>
                      <li>• ارائه مشاوره کامل قبل از درمان</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۵. محدودیت مسئولیت</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• نتایج درمانی ممکن است برای هر فرد متفاوت باشد</li>
                      <li>• کلینیک مسئولیت ناشی از عدم رعایت دستورالعمل‌ها را ندارد</li>
                      <li>• عوارض جانبی خفیف و موقت طبیعی است</li>
                      <li>• در موارد حساسیت‌های شدید، فوریت‌های پزشکی لازم است</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۶. مالکیت معنوی</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• تمام محتوای وب‌سایت متعلق به کلینیک رز نویر است</li>
                      <li>• استفاده غیرمجاز از محتوا پیگرد قانونی دارد</li>
                      <li>• عکس‌های قبل و بعد با رضایت مشتری استفاده می‌شود</li>
                      <li>• نظرات مشتریان پس از تأیید منتشر می‌شود</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۷. حل اختلافات</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• تلاش اولیه برای حل اختلافات از طریق مذاکره است</li>
                      <li>• در صورت عدم توافق، به مراجع صالح ارجاع داده می‌شود</li>
                      <li>• قوانین جمهوری اسلامی ایران حاکم است</li>
                      <li>• دادگاه صالح برای حل اختلافات تهران است</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۸. تغییرات شرایط</h4>
                    <p className="text-gray-300 leading-relaxed">
                      کلینیک رز نویر حق تغییر شرایط و قوانین استفاده را برای خود محفوظ می‌دارد. تغییرات از طریق وب‌سایت به اطلاع مشتریان می‌رسد. ادامه استفاده از خدمات به منزله پذیرش شرایط جدید است.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۹. اطلاعات تماس</h4>
                    <p className="text-gray-300 leading-relaxed">
                      برای سوالات در مورد شرایط استفاده یا خدمات ما، می‌توانید از طریق راه‌های زیر با ما تماس بگیرید:
                    </p>
                    <div className="mt-4 text-gold">
                      <p>ایمیل: info@rosenoir.ir</p>
                      <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
                      <p>آدرس: تهران، بلوار آفریقا، خیابان الوند، پلاک ۱۲۳</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Back Button */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Button
              variant="outline"
              className="border-gold text-gold hover:bg-gold hover:text-black"
              asChild
            >
              <a href="/">
                <ChevronLeft className="w-4 h-4 mr-2" />
                بازگشت به صفحه اصلی
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}