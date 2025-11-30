'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, Clock, User, Phone, CheckCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export const metadata = {
  title: 'رزرو نوبت | کلینیک زیبایی رز نویر',
  description: 'رزرو آنلاین نوبت برای خدمات زیبایی در کلینیک رز نویر',
  keywords: ['رزرو نوبت', 'نوبت آنلاین', 'مشاوره رایگان', 'رزرو مشاوره'],
};

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    doctor: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const services = [
    'بوتاکس',
    'فیلر',
    'لیزر موهای زائد',
    'کاشت مو',
    'هایفو',
    'لیفت نخ',
    'مشاوره رایگان'
  ];

  const doctors = [
    'دکتر احمد رضایی (متخصص پوست)',
    'دکتر مریم محمدی (متخصص زیبایی)',
    'دکتر علی حسینی (متخصص مو)',
    'بدون prefer پزشک خاص'
  ];

  const timeSlots = [
    '۱۰:۰۰', '۱۰:۳۰', '۱۱:۰۰', '۱۱:۳۰', '۱۲:۰۰', '۱۲:۳۰',
    '۱۴:۰۰', '۱۴:۳۰', '۱۵:۰۰', '۱۵:۳۰', '۱۶:۰۰', '۱۶:۳۰',
    '۱۷:۰۰', '۱۷:۳۰', '۱۸:۰۰', '۱۸:۳۰', '۱۹:۰۰', '۱۹:۳۰'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
        title: "نوبت شما با موفقیت رزرو شد",
        description: "به زودی با شما تماس خواهیم گرفت برای تأیید نهایی",
      });
      setFormData({
        name: '',
        phone: '',
        service: '',
        doctor: '',
        date: '',
        time: '',
        message: ''
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="رزرو نوبت کلینیک رز نویر"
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
              رزرو <span className="text-gradient">نوبت</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              به سادگی و در چند دقیقه، نوبت خود را رزرو کنید
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-gray-900 border-gold/20 p-8">
                <CardContent className="p-0">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                        <User className="w-5 h-5 text-gold ml-2" />
                        اطلاعات شخصی
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-gray-300 mb-2 block">نام و نام خانوادگی *</label>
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
                          <label className="text-gray-300 mb-2 block">شماره تماس *</label>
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
                    </div>

                    {/* Service Selection */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Calendar className="w-5 h-5 text-gold ml-2" />
                        انتخاب خدمت
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-gray-300 mb-2 block">خدمت مورد نظر *</label>
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-gray-800 border-gold/20 text-white p-3 rounded-lg"
                          >
                            <option value="">لطفاً انتخاب کنید</option>
                            {services.map((service) => (
                              <option key={service} value={service}>{service}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-gray-300 mb-2 block">پزشک متخصص</label>
                          <select
                            name="doctor"
                            value={formData.doctor}
                            onChange={handleInputChange}
                            className="w-full bg-gray-800 border-gold/20 text-white p-3 rounded-lg"
                          >
                            <option value="">لطفاً انتخاب کنید</option>
                            {doctors.map((doctor) => (
                              <option key={doctor} value={doctor}>{doctor}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Date and Time */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Clock className="w-5 h-5 text-gold ml-2" />
                        تاریخ و زمان
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-gray-300 mb-2 block">تاریخ مراجعه *</label>
                          <Input
                            name="date"
                            type="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            required
                            className="bg-gray-800 border-gold/20 text-white"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                        <div>
                          <label className="text-gray-300 mb-2 block">ساعت مراجعه *</label>
                          <select
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-gray-800 border-gold/20 text-white p-3 rounded-lg"
                          >
                            <option value="">لطفاً انتخاب کنید</option>
                            {timeSlots.map((time) => (
                              <option key={time} value={time}>{time}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Message */}
                    <div>
                      <label className="text-gray-300 mb-2 block">توضیحات اضافی</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full bg-gray-800 border-gold/20 text-white p-3 rounded-lg placeholder-gray-400"
                        placeholder="توضیحات اضافی خود را اینجا بنویسید..."
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gold text-black hover:bg-yellow-500 py-4 text-lg"
                    >
                      {isSubmitting ? (
                        'در حال رزرو...'
                      ) : (
                        'رزرو نوبت'
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Information */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                <span className="text-gradient">اطلاعات</span> رزرو
              </h2>
              <p className="text-xl text-gray-300">
                قبل از رزرو نوبت، این نکات را در نظر بگیرید
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-gray-900 border-gold/20 p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 text-gold ml-2" />
                    نکات قبل از مراجعه
                  </h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• حداقل ۲ ساعت قبل از مراجعه غذا نخورید</li>
                    <li>• از مصرف مشروبات الکلی خودداری کنید</li>
                    <li>• اگر داروی خاصی مصرف می‌کنید، اطلاع دهید</li>
                    <li>• ۱۵ دقیقه زودتر در کلینیک حاضر شوید</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gold/20 p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <Clock className="w-5 h-5 text-gold ml-2" />
                    زمان‌بندی خدمات
                  </h3>
                  <ul className="text-gray-300 space-y-2">
                    <li>• مشاوره: ۳۰-۴۵ دقیقه</li>
                    <li>• بوتاکس: ۱۵-۳۰ دقیقه</li>
                    <li>• فیلر: ۳۰-۶۰ دقیقه</li>
                    <li>• لیزر: ۱۵-۶۰ دقیقه (بسته به ناحیه)</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Emergency Booking */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-gold/20 to-yellow-500/20 rounded-2xl p-12 text-center border border-gold/30"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              نیاز به <span className="text-gradient">مشاوره فوری</span> دارید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              اگر سوال فوری دارید یا نیاز به مشاوره آنی دارید، با ما تماس بگیرید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold text-black hover:bg-yellow-500 text-lg px-8 py-4"
                asChild
              >
                <a href="tel:02112345678">
                  <Phone className="w-5 h-5 ml-2" />
                  تماس فوری
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gold text-gold hover:bg-gold hover:text-black text-lg px-8 py-4"
                asChild
              >
                <a href="https://wa.me/989123456789" target="_blank" rel="noopener noreferrer">
                  واتس‌اپ
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}