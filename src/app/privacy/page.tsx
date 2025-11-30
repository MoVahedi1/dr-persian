'use client';

import { motion } from 'framer-motion';
import { Shield, Eye, Lock, User, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'سیاست حریم خصوصی | کلینیک زیبایی رز نویر',
  description: 'سیاست حفظ حریم خصوصی اطلاعات مشتریان در کلینیک زیبایی رز نویر',
  keywords: ['حریم خصوصی', 'حفظ اطلاعات', 'سیاست حفظ حریم خصوصی', 'محافظت از داده‌ها'],
};

export default function PrivacyPage() {
  const sections = [
    {
      title: 'جمع‌آوری اطلاعات',
      icon: <User className="w-6 h-6" />,
      content: 'ما اطلاعاتی را که شما به صورت مستقیم ارائه می‌دهید جمع‌آوری می‌کنیم. این اطلاعات شامل نام، اطلاعات تماس، اطلاعات پزشکی و سابقه درمانی شما می‌باشد. ما فقط اطلاعاتی را جمع‌آوری می‌کنیم که برای ارائه خدمات ضروری است.'
    },
    {
      title: 'استفاده از اطلاعات',
      icon: <Eye className="w-6 h-6" />,
      content: 'اطلاعات شما فقط برای اهداف زیر استفاده می‌شود: ارائه خدمات درمانی، ارتباط با شما برای نوبت‌ها، ارسال اطلاعات درمانی، و بهبود کیفیت خدمات. ما اطلاعات شما را بدون اجازه کتبی شما در اختیار شخص ثالث قرار نمی‌دهیم.'
    },
    {
      title: 'حفاظت از اطلاعات',
      icon: <Lock className="w-6 h-6" />,
      content: 'ما از اقدامات امنیتی استاندارد برای محافظت از اطلاعات شما استفاده می‌کنیم. تمام اطلاعات شما به صورت رمزنگاری شده ذخیره می‌شوند و فقط به پرسنل مجرب اجازه دسترسی به آن‌ها را دارد.'
    },
    {
      title: 'حقوق شما',
      icon: <Shield className="w-6 h-6" />,
      content: 'شما حق دسترسی، اصلاح و حذف اطلاعات شخصی خود را دارید. همچنین می‌توانید درخواست لغو عضویت از خبرنامه و دریافت پیام‌های تبلیغاتی را داشته باشید.'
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
            alt="سیاست حریم خصوصی کلینیک رز نویر"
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
              سیاست <span className="text-gradient">حریم خصوصی</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              حفاظت از اطلاعات شخصی شما اولویت ماست
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Content */}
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
                  <Shield className="w-16 h-16 text-gold mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-white mb-4">
                    تعهد ما به حفظ حریم خصوصی شما
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    در کلینیک زیبایی رز نویر، ما به حفاظت از اطلاعات شخصی شما متعهد هستیم. این سیاست حریم خصوصی توضیح می‌دهد که چگونه اطلاعات شما را جمع‌آوری، استفاده و محافظت می‌کنیم.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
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

            {/* Detailed Policy */}
            <Card className="bg-gray-900 border-gold/20 p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-white mb-6">
                  جزئیات سیاست حریم خصوصی
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۱. اطلاعات جمع‌آوری شده</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• اطلاعات شخصی: نام، نام خانوادگی، تاریخ تولد، اطلاعات تماس</li>
                      <li>• اطلاعات پزشکی: سابقه پزشکی، حساسیت‌ها، داروهای مصرفی</li>
                      <li>• اطلاعات درمانی: سوابق درمان، نتایج، عکس‌های قبل و بعد</li>
                      <li>• اطلاعات فنی: آدرس IP، اطلاعات مرورگر، زمان بازدید</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۲. استفاده از کوکی‌ها</h4>
                    <p className="text-gray-300 leading-relaxed">
                      ما از کوکی‌ها برای بهبود تجربه کاربری و تحلیل بازدید وب‌سایت استفاده می‌کنیم. شما می‌توانید کوکی‌ها را در مرورگر خود غیرفعال کنید، اما این ممکن است بر عملکرد وب‌سایت تأثیر بگذارد.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۳. اشتراک‌گذاری اطلاعات</h4>
                    <p className="text-gray-300 leading-relaxed">
                      ما اطلاعات شخصی شما را بدون اجازه کتبی با شخص ثالث به اشتراک نمی‌گذاریم، مگر در موارد زیر:
                      - با رضایت شما
                      - برای اهداف قانونی و نظارتی
                      - برای محافظت از حقوق، مالکیت یا ایمنی ما
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۴. امنیت داده‌ها</h4>
                    <p className="text-gray-300 leading-relaxed">
                      ما از اقدامات امنیتی مناسب برای محافظت از اطلاعات شما در برابر دسترسی غیرمجاز، تغییر، افشا یا نابودی استفاده می‌کنیم. این شامل رمزنگاری داده‌ها، فایروال و کنترل دسترسی می‌باشد.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۵. حقوق شما</h4>
                    <ul className="text-gray-300 space-y-2">
                      <li>• دسترسی به اطلاعات شخصی خود</li>
                      <li>• اصلاح اطلاعات نادرست</li>
                      <li>• درخواست حذف اطلاعات</li>
                      <li>• مخالفت با پردازش اطلاعات</li>
                      <li>• لغو عضویت از خبرنامه</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۶. تغییرات در سیاست</h4>
                    <p className="text-gray-300 leading-relaxed">
                      ما ممکن است این سیاست حریم خصوصی را گاهی به‌روز کنیم. تغییرات از طریق وب‌سایت یا ایمیل به شما اطلاع داده می‌شود. استفاده مستمر از خدمات ما به معنای پذیرش تغییرات است.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gold mb-3">۷. تماس با ما</h4>
                    <p className="text-gray-300 leading-relaxed">
                      اگر سؤالی در مورد این سیاست حریم خصوصی دارید یا می‌خواهید حقوق خود را در مورد اطلاعات شخصی خود اعمال کنید، لطفاً با ما تماس بگیرید:
                    </p>
                    <div className="mt-4 text-gold">
                      <p>ایمیل: privacy@rosenoir.ir</p>
                      <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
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