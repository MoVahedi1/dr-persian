import { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Award, ChevronLeft, Calendar, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'خدمات | کلینیک زیبایی رز نویر',
  description: 'خدمات تخصصی زیبایی و جوانسازی شامل بوتاکس، فیلر، لیزر، کاشت مو، هایفو و دیگر خدمات با بهترین کیفیت و قیمت',
  keywords: ['خدمات زیبایی', 'بوتاکس', 'فیلر', 'لیزر مو', 'کاشت مو', 'هایفو', 'لیفت نخ'],
};

export default function ServicesPage() {
  const serviceCategories = [
    {
      title: 'تزریقات زیبایی',
      description: 'خدمات تزریقی برای جوانسازی و زیبایی صورت',
      services: [
        {
          name: 'بوتاکس',
          description: 'رفع چین و چروک‌های پوستی و جوانسازی',
          duration: '۱۵-۳۰ دقیقه',
          recovery: 'فوری',
          price: 'از ۱,۵۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/botox'
        },
        {
          name: 'فیلر',
          description: 'حجم‌دهی و فرم‌دهی به اعضای صورت',
          duration: '۳۰-۶۰ دقیقه',
          recovery: 'فوری',
          price: 'از ۲,۰۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/filler'
        },
        {
          name: 'چربی‌سازی',
          description: 'تزریق چربی برای حجم‌دهی طبیعی',
          duration: '۶۰-۹۰ دقیقه',
          recovery: '۱-۲ هفته',
          price: 'از ۵,۰۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/fat-injection'
        }
      ]
    },
    {
      title: 'جوانسازی و لیفتینگ',
      description: 'روش‌های نوین جوانسازی بدون نیاز به جراحی',
      services: [
        {
          name: 'هایفو',
          description: 'جوانسازی پوست با امواج فراصوت',
          duration: '۶۰-۹۰ دقیقه',
          recovery: 'فوری',
          price: 'از ۳,۰۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/hifu'
        },
        {
          name: 'لیفت نخ',
          description: 'لیفتینگ فوری و طبیعی با نخ‌های جذبی',
          duration: '۴۵-۶۰ دقیقه',
          recovery: '۳-۵ روز',
          price: 'از ۴,۰۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/thread-lift'
        }
      ]
    },
    {
      title: 'لیزر و لیزرتراپی',
      description: 'خدمات لیزر برای پاکسازی و جوانسازی پوست',
      services: [
        {
          name: 'لیزر موهای زائد',
          description: 'حذف دائمی موهای زائد با لیزر پیشرفته',
          duration: '۱۵-۶۰ دقیقه',
          recovery: 'فوری',
          price: 'از ۳۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/laser-hair-removal'
        }
      ]
    },
    {
      title: 'خدمات مو',
      description: 'خدمات تخصصی برای درمان و زیبایی موها',
      services: [
        {
          name: 'کاشت مو',
          description: 'کاشت مو طبیعی با روش‌های نوین',
          duration: '۴-۸ ساعت',
          recovery: '۱-۲ هفته',
          price: 'از ۸,۰۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/hair-transplant'
        },
        {
          name: 'مزوتراپی مو',
          description: 'تقویت موها با ویتامین‌های ضروری',
          duration: '۳۰-۴۵ دقیقه',
          recovery: 'فوری',
          price: 'از ۸۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/mesotherapy'
        }
      ]
    },
    {
      title: 'تناسب اندام',
      description: 'خدمات لاغری و فرم‌دهی بدن',
      services: [
        {
          name: 'لیپوماتیک',
          description: 'پیکرتراشی و حذف چربی‌های اضافی',
          duration: '۱-۳ ساعت',
          recovery: '۱-۲ هفته',
          price: 'از ۶,۰۰۰,۰۰۰ تومان',
          image: '/api/placeholder/400/300',
          href: '/services/lipomatic'
        }
      ]
    }
  ];

  const benefits = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'پزشکان متخصص',
      description: 'تیم پزشکان مجرب و متخصص در هر حوزه'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'مشاوره رایگان',
      description: 'مشاوره کامل قبل از هر درمان'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'زمان کوتاه درمان',
      description: 'بیشتر خدمات در زمان کوتاه انجام می‌شوند'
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
            alt="خدمات کلینیک رز نویر"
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
              خدمات <span className="text-gradient">تخصصی</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              با بهترین تجهیزات و پزشکان مجرب، زیبایی را تجربه کنید
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-gold mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-300">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {serviceCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {category.title}
                </h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  {category.description}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.services.map((service, serviceIndex) => (
                  <motion.div
                    key={serviceIndex}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: serviceIndex * 0.1 }}
                  >
                    <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 group overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                        <p className="text-gray-300 mb-4">{service.description}</p>
                        
                        <div className="space-y-2 mb-4 text-sm">
                          <div className="flex items-center text-gray-400">
                            <Clock className="w-4 h-4 ml-2 text-gold" />
                            <span>مدت زمان: {service.duration}</span>
                          </div>
                          <div className="flex items-center text-gray-400">
                            <Users className="w-4 h-4 ml-2 text-gold" />
                            <span>دوره نقاهت: {service.recovery}</span>
                          </div>
                          <div className="flex items-center text-gold font-semibold">
                            <Award className="w-4 h-4 ml-2" />
                            <span>{service.price}</span>
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          className="border-gold text-gold hover:bg-gold hover:text-black w-full"
                          asChild
                        >
                          <Link href={service.href}>
                            اطلاعات بیشتر
                            <ChevronLeft className="w-4 h-4 mr-2" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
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
              کدام خدمت برای <span className="text-gradient">شما</span> مناسب است؟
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
                <Link href="tel:02112345678">
                  <Phone className="w-5 h-5 ml-2" />
                  تماس با مشاور
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}