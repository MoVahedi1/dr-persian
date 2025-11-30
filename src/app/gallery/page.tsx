'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { Filter, Search, ChevronLeft, Calendar, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const metadata = {
  title: 'گالری قبل و بعد | کلینیک زیبایی رز نویر',
  description: 'مشاهده نمونه کارهای واقعی قبل و بعد از درمان‌های زیبایی در کلینیک رز نویر',
  keywords: ['گالری قبل و بعد', 'نمونه کار بوتاکس', 'نمونه کار فیلر', 'نمونه کار لیزر', 'نتایج واقعی'],
};

const galleryData = [
  {
    id: 1,
    category: 'بوتاکس',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'بوتاکس پیشانی و خط اخم - ۲ هفته پس از درمان',
    doctor: 'دکتر احمدی',
    treatment: 'بوتاکس کامل صورت'
  },
  {
    id: 2,
    category: 'فیلر',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'فیلر لب و گودی زیر چشم - ۱ ماه پس از درمان',
    doctor: 'دکتر رضایی',
    treatment: 'فیلر حجم‌دهی صورت'
  },
  {
    id: 3,
    category: 'لیزر',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'لیزر موهای زائد صورت - ۶ جلسه درمان',
    doctor: 'تکنسین لیزر',
    treatment: 'لیزر الکساندرایت'
  },
  {
    id: 4,
    category: 'کاشت مو',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'کاشت موی طبیعی - ۹ ماه پس از درمان',
    doctor: 'دکتر محمدی',
    treatment: 'کاشت موی FIT'
  },
  {
    id: 5,
    category: 'هایفو',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'جوانسازی با هایفو - ۳ ماه پس از درمان',
    doctor: 'دکتر احمدی',
    treatment: 'هایفو کامل صورت'
  },
  {
    id: 6,
    category: 'لیفت نخ',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'لیفت نخ صورت - ۱ ماه پس از درمان',
    doctor: 'دکتر رضایی',
    treatment: 'لیفت نخ 8 نخی'
  },
  {
    id: 7,
    category: 'بوتاکس',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'بوتاکس دور چشم - ۲ هفته پس از درمان',
    doctor: 'دکتر محمدی',
    treatment: 'بوتاکس پنجه کلاغی'
  },
  {
    id: 8,
    category: 'فیلر',
    before: '/api/placeholder/400/500',
    after: '/api/placeholder/400/500',
    description: 'فیلر خط خنده و گونه - ۲ هفته پس از درمان',
    doctor: 'دکتر احمدی',
    treatment: 'فیلر فرم‌دهی صورت'
  }
];

const categories = ['همه', 'بوتاکس', 'فیلر', 'لیزر', 'کاشت مو', 'هایفو', 'لیفت نخ'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  const filteredGallery = galleryData.filter(item => {
    const matchesCategory = selectedCategory === 'همه' || item.category === selectedCategory;
    const matchesSearch = item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.treatment.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="گالری قبل و بعد کلینیک رز نویر"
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
              گالری <span className="text-gradient">قبل و بعد</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              نتایج واقعی و رضایت بخش مراجعین ما را مشاهده کنید
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={selectedCategory === category 
                    ? "bg-gold text-black hover:bg-yellow-500" 
                    : "border-gold text-gold hover:bg-gold hover:text-black"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
            
            <div className="relative w-full md:w-64">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="جستجو در گالری..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-900 border-gold/20 text-white placeholder-gray-400 pr-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <p className="text-gray-300">
              {filteredGallery.length} نتیجه برای "{selectedCategory === 'همه' ? 'همه خدمات' : selectedCategory}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredGallery.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
                onMouseEnter={() => setHoveredImage(item.id)}
                onMouseLeave={() => setHoveredImage(null)}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <div className="grid grid-cols-2 gap-0">
                      <div className="relative">
                        <img
                          src={item.before}
                          alt="قبل از درمان"
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                          قبل
                        </div>
                      </div>
                      <div className="relative">
                        <img
                          src={item.after}
                          alt="بعد از درمان"
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                          بعد
                        </div>
                      </div>
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className={`absolute inset-0 bg-black/80 transition-opacity duration-300 ${
                      hoveredImage === item.id ? 'opacity-100' : 'opacity-0'
                    } flex items-center justify-center`}>
                      <div className="text-center p-4">
                        <h3 className="text-white font-bold text-lg mb-2">{item.category}</h3>
                        <p className="text-gray-300 text-sm mb-2">{item.treatment}</p>
                        <p className="text-gold text-xs mb-4">{item.doctor}</p>
                        <Button
                          size="sm"
                          className="bg-gold text-black hover:bg-yellow-500"
                          asChild
                        >
                          <Link href={`/services/${item.category.toLowerCase()}`}>
                            مشاهده خدمت
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gold font-bold">{item.category}</span>
                      <span className="text-gray-400 text-sm">{item.doctor}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredGallery.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                هیچ نتیجه‌ای برای جستجوی شما یافت نشد.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                نتایج <span className="text-gradient">واقعی</span> از مراجعین واقعی
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                تمامی تصاویر موجود در گالری مربوط به مراجعین واقعی کلینیک رز نویر است و با رضایت کامل آن‌ها به نمایش گذاشته شده است.
                نتایج ممکن است برای هر فرد متفاوت باشد و به عوامل مختلفی بستگی دارد.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold mb-2">۹۸٪</div>
                  <div className="text-gray-300">رضایت مشتریان</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold mb-2">۱۰۰۰+</div>
                  <div className="text-gray-300">نمونه کار موفق</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold mb-2">۱۰+</div>
                  <div className="text-gray-300">سال تجربه</div>
                </div>
              </div>
            </motion.div>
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
              آماده‌اید تا <span className="text-gradient">نتیجه</span> را ببینید؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              همین امروز مشاوره رایگان خود را رزرو کنید و اولین قدم را به سمت زیبایی و اعتماد به نفس بردارید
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
                  مشاهده خدمات
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}