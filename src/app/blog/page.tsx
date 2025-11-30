'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, Clock, User, Search, ChevronLeft, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export const metadata = {
  title: 'وبلاگ | کلینیک زیبایی رز نویر',
  description: 'مقالات و مطالب آموزشی در زمینه زیبایی، جوانسازی و مراقبت از پوست',
  keywords: ['وبلاگ زیبایی', 'مقالات پوست', 'آموزش زیبایی', 'مراقبت از پوست'],
};

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [searchTerm, setSearchTerm] = useState('');

  const blogPosts = [
    {
      id: 1,
      title: 'راهنمای کامل بوتاکس: همه چیزهایی که باید بدانید',
      excerpt: 'بوتاکس یکی از محبوب‌ترین روش‌های جوانسازی پوست است. در این مقاله همه چیزهایی که درباره بوتاکس باید بدانید را به شما می‌گوییم.',
      image: '/api/placeholder/400/300',
      category: 'بوتاکس',
      author: 'دکتر احمد رضایی',
      date: '۱۴۰۳/۰۸/۱۵',
      readTime: '۸ دقیقه',
      tags: ['بوتاکس', 'جوانسازی', 'پوست'],
      featured: true
    },
    {
      id: 2,
      title: 'فیلر چیست و چه کسانی به آن نیاز دارند؟',
      excerpt: 'فیلر یا ژل‌تزریق روشی برای حجم‌دهی و فرم‌دهی به صورت است. در این مقاله با انواع فیلر و کاربردهای آن آشنا می‌شوید.',
      image: '/api/placeholder/400/300',
      category: 'فیلر',
      author: 'دکتر مریم محمدی',
      date: '۱۴۰۳/۰۸/۱۰',
      readTime: '۶ دقیقه',
      tags: ['فیلر', 'حجم‌دهی', 'صورت'],
      featured: false
    },
    {
      id: 3,
      title: 'لیزر موهای زائد: همه چیزهایی که باید بدانید',
      excerpt: 'لیزر موهای زائد یکی از بهترین روش‌ها برای حذف دائمی موهای ناخواسته است. با این روش و مزایای آن بیشتر آشنا شوید.',
      image: '/api/placeholder/400/300',
      category: 'لیزر',
      author: 'تیم رز نویر',
      date: '۱۴۰۳/۰۸/۰۵',
      readTime: '۱۰ دقیقه',
      tags: ['لیزر', 'موهای زائد', 'جوانسازی'],
      featured: true
    },
    {
      id: 4,
      title: 'مراقبت‌های بعد از کاشت مو: راهنمای کامل',
      excerpt: 'مراقبت‌های بعد از کاشت مو برای نتیجه مطلوب بسیار مهم است. در این مقاله با تمام نکات مهم آشنا می‌شوید.',
      image: '/api/placeholder/400/300',
      category: 'کاشت مو',
      author: 'دکتر علی حسینی',
      date: '۱۴۰۳/۰۸/۰۱',
      readTime: '۱۲ دقیقه',
      tags: ['کاشت مو', 'مراقبت', 'مو'],
      featured: false
    },
    {
      id: 5,
      title: 'هایفو: جوانسازی بدون جراحی',
      excerpt: 'هایفو یکی از جدیدترین روش‌های جوانسازی پوست بدون نیاز به جراحی است. با این روش نوین بیشتر آشنا شوید.',
      image: '/api/placeholder/400/300',
      category: 'هایفو',
      author: 'دکتر احمد رضایی',
      date: '۱۴۰۳/۰۷/۲۸',
      readTime: '۷ دقیقه',
      tags: ['هایفو', 'جوانسازی', 'بدون جراحی'],
      featured: false
    },
    {
      id: 6,
      title: 'لیفت نخ: راه حلی برای لیفتینگ فوری صورت',
      excerpt: 'لیفت نخ یکی از روش‌های سریع و مؤثر برای لیفتینگ صورت است. با مزایا و معایب این روش آشنا شوید.',
      image: '/api/placeholder/400/300',
      category: 'لیفت نخ',
      author: 'دکتر مریم محمدی',
      date: '۱۴۰۳/۰۷/۲۵',
      readTime: '۹ دقیقه',
      tags: ['لیفت نخ', 'لیفتینگ', 'صورت'],
      featured: false
    }
  ];

  const categories = ['همه', 'بوتاکس', 'فیلر', 'لیزر', 'کاشت مو', 'هایفو', 'لیفت نخ'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'همه' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img
            src="/api/placeholder/1920/600"
            alt="وبلاگ کلینیک زیبایی رز نویر"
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
              وبلاگ <span className="text-gradient">رز نویر</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              مقالات آموزشی و تخصصی در زمینه زیبایی و جوانسازی
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'همه' && searchTerm === '' && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                مقالات <span className="text-gradient">پربازدید</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                محبوب‌ترین مقالات وبلاگ رز نویر
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 overflow-hidden">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-gold text-black px-3 py-1 rounded-full text-xs font-bold">
                          ویژه
                        </span>
                      </div>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-gold text-sm">{post.category}</span>
                        <div className="flex items-center text-gray-400 text-sm">
                          <Clock className="w-4 h-4 ml-1" />
                          {post.readTime}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                      <p className="text-gray-300 mb-4">{post.excerpt}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-400 text-sm">
                          <User className="w-4 h-4 ml-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center text-gray-400 text-sm">
                          <Calendar className="w-4 h-4 ml-1" />
                          {post.date}
                        </div>
                      </div>
                      
                      <Button
                        variant="outline"
                        className="border-gold text-gold hover:bg-gold hover:text-black w-full mt-4"
                        asChild
                      >
                        <a href={`/blog/${post.id}`}>
                          ادامه مطلب
                          <ChevronLeft className="w-4 h-4 mr-2" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search and Filter */}
      <section className="py-12 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="جستجو در مقالات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-gray-800 border-gold/20 text-white placeholder-gray-400 pr-12 h-12"
              />
            </div>
            
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-gray-300">دسته‌بندی:</span>
              {categories.map((category) => (
                <Button
                  key={category}
                  size="sm"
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
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-gray-900 border-gold/20 hover:border-gold/50 transition-all duration-300 overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  </div>
                  
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gold text-sm">{post.category}</span>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Clock className="w-4 h-4 ml-1" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-3">{post.title}</h3>
                    <p className="text-gray-300 mb-4 flex-1">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-gray-400 text-sm">
                        <User className="w-4 h-4 ml-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 ml-1" />
                        {post.date}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="bg-gold/20 text-gold px-2 py-1 rounded text-xs">
                          <Tag className="w-3 h-3 ml-1 inline" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Button
                      variant="outline"
                      className="border-gold text-gold hover:bg-gold hover:text-black w-full"
                      asChild
                    >
                      <a href={`/blog/${post.id}`}>
                        ادامه مطلب
                        <ChevronLeft className="w-4 h-4 mr-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center py-20"
            >
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                مقاله‌ای با این مشخصات یافت نشد.
              </p>
              <p className="text-gray-500 mt-2">
                لطفاً با کلمات کلیدی دیگر جستجو کنید.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-gold/20 to-yellow-500/20 rounded-2xl p-12 text-center border border-gold/30 max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              در <span className="text-gradient">خبرنامه</span> ما عضو شوید
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              جدیدترین مقالات و تخفیف‌های ویژه را اولین نفر دریافت کنید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Input
                placeholder="ایمیل خود را وارد کنید..."
                className="bg-gray-800 border-gold/20 text-white placeholder-gray-400 h-12 max-w-sm"
              />
              <Button
                size="lg"
                className="bg-gold text-black hover:bg-yellow-500"
              >
                عضویت در خبرنامه
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}