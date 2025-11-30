'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { User, Award, Clock, Phone, Calendar, Star, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'پزشکان | کلینیک زیبایی رز نویر',
  description: 'معرفی پزشکان متخصص و مجرب کلینیک زیبایی رز نویر',
  keywords: ['پزشکان کلینیک رز نویر', 'متخصص پوست', 'متخصص زیبایی', 'پزشکان مجرب'],
};

export default function DoctorsPage() {
  const doctors = [
    {
      id: 1,
      name: 'دکتر احمد رضایی',
      specialty: 'متخصص پوست و زیبایی',
      experience: '۱۵ سال',
      education: 'دانشگاه علوم پزشکی تهران',
      image: '/api/placeholder/400/400',
      description: 'دکتر احمد رضایی با بیش از ۱۵ سال تجربه در زمینه پوست و زیبایی، یکی از پیشگامان این حوزه در ایران هستند.',
      achievements: [
        'بورد تخصصی پوست و زیبایی',
        'فوق تخصصی لیزر و جوانسازی',
        'عضو انجمن بین‌المللی زیبایی',
        'گذراندن دوره‌های تخصصی در اروپا'
      ],
      services: ['بوتاکس', 'فیلر', 'هایفو', 'لیزرتراپی'],
      rating: 4.9,
      patients: 2500
    },
    {
      id: 2,
      name: 'دکتر مریم محمدی',
      specialty: 'متخصص زیبایی و لاغری',
      experience: '۱۲ سال',
      education: 'دانشگاه شهید بهشتی',
      image: '/api/placeholder/400/400',
      description: 'دکتر مریم محمدی متخصص در زمینه زیبایی و تناسب اندام با تمرکز بر روش‌های نوین و غیرتهاجمی.',
      achievements: [
        'بورد تخصصی زیبایی',
        'فوق تخصصی لاغری و پیکرتراشی',
        'گواهینامه بین‌المللی کاشت مو',
        'عضو آکادمی زیبایی اروپا'
      ],
      services: ['کاشت مو', 'لیپوماتیک', 'مزوتراپی', 'لیفت نخ'],
      rating: 4.8,
      patients: 1800
    },
    {
      id: 3,
      name: 'دکتر علی حسینی',
      specialty: 'متخصص مو و زیبایی',
      experience: '۱۰ سال',
      education: 'دانشگاه تبریز',
      image: '/api/placeholder/400/400',
      description: 'دکتر علی حسینی متخصص در زمینه مو و زیبایی با تخصص در کاشت مو و درمان مشکلات مو.',
      achievements: [
        'بورد تخصصی مو',
        'فوق تخصصی کاشت مو طبیعی',
        'گواهینامه بین‌المللی PRP',
        'عضو انجمن متخصصان مو جهان'
      ],
      services: ['کاشت مو', 'PRP', 'مزوتراپی مو', 'درمان ریزش مو'],
      rating: 4.9,
      patients: 1200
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
            alt="پزشکان کلینیک رز نویر"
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
              تیم <span className="text-gradient">پزشکان</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              با بهترین پزشکان متخصص و مجرب، خدمات زیبایی را با اطمینان کامل تجربه کنید
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              پزشکان <span className="text-gradient">متخصص</span> ما
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              تیم پزشکان کلینیک رز نویر با سال‌ها تجربه و تخصص، آماده ارائه بهترین خدمات زیبایی به شما هستند
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-4 right-4 text-white">
                      <div className="flex items-center space-x-2 space-x-reverse mb-2">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="font-bold">{doctor.rating}</span>
                      </div>
                      <div className="text-sm text-gray-300">{doctor.patients} مراجع</div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{doctor.name}</h3>
                    <p className="text-gold mb-4">{doctor.specialty}</p>
                    
                    <div className="space-y-3 mb-4 text-sm">
                      <div className="flex items-center text-gray-300">
                        <Award className="w-4 h-4 ml-2 text-gold" />
                        <span>تجربه: {doctor.experience}</span>
                      </div>
                      <div className="flex items-center text-gray-300">
                        <User className="w-4 h-4 ml-2 text-gold" />
                        <span>تحصیلات: {doctor.education}</span>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm mb-4">{doctor.description}</p>

                    <div className="mb-4">
                      <h4 className="text-white font-bold mb-2">تخصص‌ها:</h4>
                      <div className="flex flex-wrap gap-2">
                        {doctor.services.map((service, idx) => (
                          <span key={idx} className="bg-gold/20 text-gold px-2 py-1 rounded text-xs">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-gold text-black hover:bg-yellow-500"
                        asChild
                      >
                        <Link href={`/booking?doctor=${doctor.name}`}>
                          <Calendar className="w-4 h-4 ml-2" />
                          رزرو نوبت
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gold text-gold hover:bg-gold hover:text-black"
                        asChild
                      >
                        <Link href={`/doctors/dr-${doctor.name.toLowerCase().replace(/\s+/g, '-')}`}>
                          پروفایل
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              چرا پزشکان <span className="text-gradient">رز نویر</span>؟
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              ویژگی‌هایی که تیم پزشکی ما را متمایز می‌کند
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: 'تخصص و تجربه',
                description: 'پزشکان با سال‌ها تجربه و تخصص در زمینه زیبایی'
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: 'مجوزهای معتبر',
                description: 'دارای تمامی مجوزهای لازم از وزارت بهداشت'
              },
              {
                icon: <User className="w-8 h-8" />,
                title: 'مشاوره تخصصی',
                description: 'ارائه مشاوره کامل قبل از هر درمان'
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: 'پیگیری مستمر',
                description: 'پیگیری کامل قبل و بعد از درمان'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-gold mb-4 flex justify-center">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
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
              آماده‌اید با <span className="text-gradient">متخصصان</span> مشورت کنید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز مشاوره رایگان با پزشکان متخصص ما را رزرو کنید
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
                <Link href="tel:02112345678">
                  <Phone className="w-5 h-5 ml-2" />
                  تماس با کلینیک
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}