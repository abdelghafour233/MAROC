import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data';
import { getProducts } from '../utils/storage';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface HomeProps {
  onBuyClick: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onBuyClick }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  // Show first 4 products as featured
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 text-center sm:text-right">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            أفضل العروض في <span className="text-accent-500">المغرب</span>
          </h1>
          <p className="mt-4 text-xl text-primary-100 max-w-2xl sm:mx-0 mx-auto">
            تسوق أحدث المنتجات بأسعار لا تقبل المنافسة. الدفع نقداً عند الاستلام والتوصيل لجميع المدن.
          </p>
          <div className="mt-10 flex justify-center sm:justify-start gap-4">
            <a href="#featured" className="inline-block bg-accent-600 border border-transparent py-3 px-8 rounded-md font-bold text-white hover:bg-accent-700 transition-colors">
              تسوق الآن
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Categories Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center md:text-right">تصفح الأقسام</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/category/${cat.id}`} className="group block">
                <div className="relative rounded-lg overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all">
                  <div className="absolute inset-0 bg-black opacity-30 group-hover:opacity-20 transition-opacity"></div>
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-white text-xl md:text-2xl font-bold text-shadow">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section id="featured">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">منتجات مختارة</h2>
            <Link to="/category/glasses" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium hidden sm:block transition-colors">
              شاهد المزيد &larr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} onBuyClick={onBuyClick} />
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/category/glasses" className="text-primary-600 dark:text-primary-400 font-medium hover:text-primary-800 dark:hover:text-primary-300">
              شاهد المزيد &larr;
            </Link>
          </div>
        </section>

        {/* Trust Badges... (Kept as is) */}
         <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-t dark:border-gray-700 pt-10">
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">دفع عند الاستلام</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">لا تحتاج لبطاقة بنكية، ادفع نقداً عندما تستلم طلبك.</p>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">توصيل سريع</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">نقوم بتوصيل طلباتكم إلى جميع المدن المغربية في وقت قياسي.</p>
          </div>
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">ضمان الجودة</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">نتأكد من جودة المنتجات قبل إرسالها لضمان رضاكم التام.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;