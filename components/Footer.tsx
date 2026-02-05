import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white pt-10 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
          <div>
            <h3 className="text-xl font-bold mb-4">المغرب إكسبرس</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              متجرك الأول للتسوق عبر الإنترنت في المغرب. منتجات عالية الجودة، أسعار تنافسية، ودفع عند الاستلام.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white">من نحن</a></li>
              <li><a href="#" className="hover:text-white">سياسة الاسترجاع</a></li>
              <li><a href="#" className="hover:text-white">الشروط والأحكام</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">تواصل معنا</h3>
            <p className="text-gray-300 text-sm mb-2">الهاتف: 0522000000</p>
            <p className="text-gray-300 text-sm">البريد: contact@store.ma</p>
            <div className="mt-4 flex justify-center md:justify-start gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} المغرب إكسبرس. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};

export default Footer;