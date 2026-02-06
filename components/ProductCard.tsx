import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onBuyClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onBuyClick }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="block relative group aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.oldPrice && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            تخفيض
          </span>
        )}
      </Link>
      
      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-2 hover:text-primary-700 dark:hover:text-primary-400 transition-colors">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-extrabold text-primary-700 dark:text-primary-400">{product.price} د.م.</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through decoration-red-500">{product.oldPrice} د.م.</span>
          )}
        </div>
        
        <div className="mt-auto">
          <button 
            onClick={() => onBuyClick(product)}
            className="w-full bg-accent-600 hover:bg-accent-500 text-white font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            اشترِ الآن
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;