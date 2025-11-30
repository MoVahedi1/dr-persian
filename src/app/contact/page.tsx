'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export const metadata = {
  title: 'تماس با ما | کلینیک زیبایی رز نویر',
  description: 'با کلینیک زیبایی رز نویر تماس بگیرید و از خدمات مشاوره رایگان بهره‌مند شوید',
  keywords: ['تماس با کلینیک رز نویر', 'آدرس کلینیک', 'تلفن کلینیک', 'مشاوره رایگان'],
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "پیام شما ارسال شد",
        description: "به زودی با شما تماس خواهیم گرفت",
      });
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: ''
      });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'آدرس',
      content: 'تهران، بلوار آفریقا، خیابان الوند، پلاک ۱۲۳، طبقه همکف',
      color: 'text-gold'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'تلفن',
      content: '۰۲۱-۱۲۳۴۵۶۷۸',
      color: 'text-gold'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'ایمیل',
      content: 'info@rosenoir.ir',
      color: 'text-gold'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'ساعت کاری',
      content: 'شنبه تا چهارشنبه: ۱۰:۰۰ - ۲۰:۰۰\nپنج‌شنبه: ۱۰:۰۰ - ۱۸:۰۰',
      color: 'text-gold'
    }
  ];

  const services = [
    'بوتاکس',
    'فیلر',
    'لیزر موهای زائد',
    'کاشت مو',
    'هایفو',
    'لیفت نخ',
    'مشاوره عمومی'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="تماس با کلینیک رز نویر"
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
              تماس با <span className="text-gradient">ما</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              آماده‌ایم تا به سوالات شما پاسخ دهیم و شما را در مسیر زیبایی همراهی کنیم
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                اطلاعات <span className="text-gradient">تماس</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="bg-gray-900 border-gold/20 p-6">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-3 space-x-reverse">
                        <div className={`${info.color} flex-shrink-0 mt-1`}>
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="text-white font-bold mb-2">{info.title}</h3>
                          <p className="text-gray-300 whitespace-pre-line">{info.content}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Contact */}
              <Card className="bg-gradient-to-r from-gold/20 to-yellow-500/20 border-gold/30 p-6">
                <CardContent className="p-0">
                  <h3 className="text-white font-bold mb-4">تماس سریع</h3>
                  <div className="space-y-3">
                    <Button className="w-full bg-gold text-black hover:bg-yellow-500" asChild>
                      <a href="tel:02112345678">
                        <Phone className="w-4 h-4 ml-2" />
                        تماس تلفنی
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full border-gold text-gold hover:bg-gold hover:text-black" asChild>
                      <a href="https://wa.me/989123456789" target="_blank" rel="noopener noreferrer">
                        <Send className="w-4 h-4 ml-2" />
                        تماس از طریق واتس‌اپ
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                <span className="text-gradient">موقعیت</span> ما
              </h2>
              <Card className="bg-gray-900 border-gold/20 overflow-hidden h-96">
                <CardContent className="p-0 h-full">
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-gold mx-auto mb-4" />
                      <p className="text-gray-300">نقشه گوگل در اینجا نمایش داده می‌شود</p>
                      <p className="text-gray-400 text-sm mt-2">تهران، بلوار آفریقا، خیابان الوند</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                ارسال <span className="text-gradient">پیام</span>
              </h2>
              <p className="text-xl text-gray-300">
                برای مشاوره رایگان یا سوالات خود، فرم زیر را تکمیل کنید
              </p>
            </div>

            <Card className="bg-gray-900 border-gold/20 p-8">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-white mb-2 block">نام و نام خانوادگی *</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="bg-gray-800 border-gold/20 text-white placeholder-gray-400"
                        placeholder="نام خود را وارد کنید"
                      />
                    </div>
                    <div>
                      <label className="text-white mb-2 block">شماره تماس *</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="bg-gray-800 border-gold/20 text-white placeholder-gray-400"
                        placeholder="شماره تماس خود را وارد کنید"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white mb-2 block">ایمیل</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-gray-800 border-gold/20 text-white placeholder-gray-400"
                      placeholder="ایمیل خود را وارد کنید"
                    />
                  </div>

                  <div>
                    <label className="text-white mb-2 block">خدمت مورد نظر</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border-gold/20 text-white p-3 rounded-lg"
                    >
                      <option value="">لطفاً انتخاب کنید</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-white mb-2 block">پیام شما</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="bg-gray-800 border-gold/20 text-white placeholder-gray-400"
                      placeholder="پیام خود را اینجا بنویسید..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold text-black hover:bg-yellow-500 py-4 text-lg"
                  >
                    {isSubmitting ? (
                      'در حال ارسال...'
                    ) : (
                      <>
                        <Send className="w-5 h-5 ml-2" />
                        ارسال پیام
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl p-12 text-center border border-red-500/30"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نیاز به <span className="text-gradient">مشاوره فوری</span> دارید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              تیم پشتیبانی ما به صورت ۲۴ ساعته آماده پاسخگویی به سوالات فوری شماست
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-red-500 text-white hover:bg-red-600 text-lg px-8 py-4"
                asChild
              >
                <a href="tel:02112345678">
                  <Phone className="w-5 h-5 ml-2" />
                  تماس اضطراری
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black text-lg px-8 py-4"
                asChild
              >
                <a href="https://wa.me/989123456789" target="_blank" rel="noopener noreferrer">
                  <Send className="w-5 h-5 ml-2" />
                  واتس‌اپ فوری
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}