import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getProducts } from '../utils/storage';
import { Product } from '../types';

interface ProductPageProps {
  onBuyClick: (product: Product) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ onBuyClick }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const products = getProducts();
    setProduct(products.find(p => p.id === id));
    setLoading(false);
  }, [id]);

  if (loading) return <div className="p-10 text-center">جاري التحميل...</div>;
  if (!product) return <Navigate to="/" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors duration-200">
        <div className="md:flex">
          {/* Image Section */}
          <div className="md:w-1/2 bg-gray-50 dark:bg-gray-700">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-96 md:h-[500px] object-cover object-center"
            />
          </div>

          {/* Details Section */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-extrabold text-primary-600 dark:text-primary-400">{product.price} د.م.</span>
              {product.oldPrice && (
                <span className="text-xl text-gray-400 line-through">{product.oldPrice} د.م.</span>
              )}
            </div>

            <div className="prose text-gray-600 dark:text-gray-300 mb-8">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">الوصف:</h3>
              <p className="leading-relaxed">{product.description}</p>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-700 pt-8 mt-auto">
              <button 
                onClick={() => onBuyClick(product)}
                className="w-full bg-accent-600 hover:bg-accent-500 text-white font-bold text-xl py-4 px-6 rounded-xl shadow-lg transform transition hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                <span>اشترِ الآن - الدفع عند الاستلام</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                توصيل سريع لجميع المدن المغربية • ضمان استرجاع خلال 3 أيام
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;