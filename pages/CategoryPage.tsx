import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { CATEGORIES } from '../data';
import { getProducts } from '../utils/storage';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface CategoryPageProps {
  onBuyClick: (product: Product) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ onBuyClick }) => {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const category = CATEGORIES.find(c => c.id === id);
  
  if (!category) {
    return <Navigate to="/" />;
  }

  const categoryProducts = products.filter(p => p.category === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center md:text-right border-b dark:border-gray-700 pb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{category.name}</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">عدد المنتجات: {categoryProducts.length}</p>
      </div>

      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categoryProducts.map(product => (
            <ProductCard key={product.id} product={product} onBuyClick={onBuyClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <p className="text-xl text-gray-500 dark:text-gray-400">لا توجد منتجات في هذا القسم حالياً.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;