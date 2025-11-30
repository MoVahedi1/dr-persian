import { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, Users, Target, Heart, Calendar, Phone, CheckCircle, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export const metadata: Metadata = {
  title: 'درباره ما | کلینیک زیبایی رز نویر',
  description: 'با بیش از ۱۰ سال تجربه در زمینه زیبایی و جوانسازی، کلینیک رز نویر با بهترین پزشکان و تجهیزات روز دنیا در خدمت شماست.',
  keywords: ['درباره کلینیک رز نویر', 'تاریخچه کلینیک', 'ماموریت ما', 'چشم انداز'],
};

export default function AboutPage() {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'تخصص و تجربه',
      description: 'تیم پزشکان مجرب با سال‌ها تجربه در زمینه زیبایی و جوانسازی'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'مشتری محوری',
      description: 'ارائه خدمات با کیفیت و رضایت کامل مشتریان'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'نتیجه تضمینی',
      description: 'استفاده از بهترین روش‌ها و تجهیزات برای رسیدن به نتیجه مطلوب'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'مراقبت کامل',
      description: 'پشتیبانی و پیگیری کامل قبل و بعد از درمان'
    }
  ];

  const timeline = [
    {
      year: '۱۳۹۳',
      title: 'تأسیس کلینیک',
      description: 'شروع فعالیت با ارائه خدمات پایه زیبایی'
    },
    {
      year: '۱۳۹۵',
      title: 'توسعه خدمات',
      description: 'افزودن خدمات تخصصی جوانسازی و لیزر'
    },
    {
      year: '۱۳۹۸',
      title: 'مجهزترین کلینیک',
      description: 'استفاده از جدیدترین تجهیزات روز دنیا'
    },
    {
      year: '۱۴۰۲',
      title: 'مرجع زیبایی',
      description: 'تبدیل به یکی از معتبرترین کلینیک‌های زیبایی تهران'
    }
  ];

  const certificates = [
    { name: 'گواهینامه وزارت بهداشت', issuer: 'وزارت بهداشت، درمان و آموزش پزشکی' },
    { name: 'مجوز تجهیزات پزشکی', issuer: 'اداره کل تجهیزات پزشکی' },
    { name: 'گواهینامه ISO 9001', issuer: 'سازمان بین‌المللی استاندارد' },
    { name: 'عضو انجمن زیبایی ایران', issuer: 'انجمن متخصصان زیبایی ایران' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="درباره کلینیک رز نویر"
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
              درباره <span className="text-gradient">رز نویر</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              زیبایی را با اطمینان و تخصص تجربه کنید
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                داستان <span className="text-gradient">موفقیت ما</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  کلینیک زیبایی رز نویر در سال ۱۳۹۳ با هدف ارائه خدمات با کیفیت و استانداردهای جهانی در زمینه زیبایی و جوانسازی تأسیس شد. ما باور داریم که هر فرد زیبایی منحصر به فرد خود را دارد و وظیفه ما کمک به برجسته شدن این زیبایی با روش‌های علمی و ایمن است.
                </p>
                <p>
                  در طول این سال‌ها، با تکیه بر دانش فنی تیم پزشکی مجرب و استفاده از پیشرفته‌ترین تجهیزات روز دنیا، توانسته‌ایم رضایت هزاران مراجع را جلب کنیم و به یکی از معتبرترین مراکز زیبایی در تهران تبدیل شویم.
                </p>
                <p>
                  ماموریت ما ارائه خدمات زیبایی با کیفیت، ایمن و شخصی‌سازی شده است که به هر فرد کمک کند تا به بهترین نسخه خود تبدیل شود و با اعتماد به نفس بالا از زیبایی خود لذت ببرد.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="/api/placeholder/600/400"
                alt="محیط کلینیک رز نویر"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-gold text-black p-6 rounded-xl">
                <div className="text-3xl font-bold">۱۰+</div>
                <div className="text-sm">سال تجربه</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              چرا <span className="text-gradient">رز نویر</span> را انتخاب کنید؟
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              ویژگی‌هایی که ما را از دیگران متمایز می‌کند
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 text-center p-6">
                  <CardContent className="p-0">
                    <div className="text-gold mb-4 flex justify-center">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-300">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              سفر <span className="text-gradient">موفقیت</span> ما
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              مسیری که برای رسیدن به جایگاه امروز طی کرده‌ایم
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute right-1/2 transform translate-x-1/2 h-full w-1 bg-gold/20"></div>
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-1/2"></div>
                  <div className="relative z-10 w-8 h-8 bg-gold rounded-full border-4 border-black"></div>
                  <div className="w-1/2 px-8">
                    <Card className="bg-gray-900 border-gold/20 p-6">
                      <CardContent className="p-0">
                        <div className="text-gold font-bold mb-2">{item.year}</div>
                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-300">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              <span className="text-gradient">مجوزها</span> و گواهینامه‌ها
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              تمامی فعالیت‌های ما تحت نظارت سازمان‌های معتبر و دارای مجوزهای لازم است
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 p-6">
                  <CardContent className="p-0 flex items-start space-x-3 space-x-reverse">
                    <CheckCircle className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                      <p className="text-gray-300 text-sm">{cert.issuer}</p>
                    </div>
                  </CardContent>
                </Card>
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
              آماده‌اید تا <span className="text-gradient">زیبایی</span> را تجربه کنید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              با مشاوران متخصص ما صحبت کنید و بهترین راه حل برای زیبایی خود را پیدا کنید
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
                <Link href="/contact">
                  <MapPin className="w-5 h-5 ml-2" />
                  بازدید از کلینیک
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}