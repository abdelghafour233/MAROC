import React, { useState, useEffect } from 'react';
import { Product, Order, AppSettings, CategoryId } from '../../types';
import { getProducts, saveProduct, deleteProduct, getOrders, getSettings, saveSettings } from '../../utils/storage';
import { CATEGORIES } from '../../data';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<AppSettings>({ facebookPixelId: '', googleSheetUrl: '' });
  
  // Product Form State
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setProducts(getProducts());
    setOrders(getOrders());
    setSettings(getSettings());
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct.name || !currentProduct.price || !currentProduct.category) return;

    const newProduct: Product = {
      id: currentProduct.id || Date.now().toString(),
      name: currentProduct.name,
      price: Number(currentProduct.price),
      oldPrice: currentProduct.oldPrice ? Number(currentProduct.oldPrice) : undefined,
      category: currentProduct.category as CategoryId,
      image: currentProduct.image || 'https://via.placeholder.com/300',
      description: currentProduct.description || ''
    };

    saveProduct(newProduct);
    setIsEditing(false);
    setCurrentProduct({});
    refreshData();
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      deleteProduct(id);
      refreshData();
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(settings);
    alert('تم حفظ الإعدادات بنجاح');
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">لوحة التحكم</h1>
          <div className="flex gap-2">
            <button onClick={() => window.location.href = '#/'} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">العودة للمتجر</button>
            <button onClick={() => { localStorage.removeItem('isAdmin'); window.location.reload(); }} className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200">تسجيل الخروج</button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h3 className="text-gray-500 dark:text-gray-400 mb-2">إجمالي الطلبات</h3>
            <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{orders.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h3 className="text-gray-500 dark:text-gray-400 mb-2">إجمالي المنتجات</h3>
            <p className="text-3xl font-bold text-accent-600">{products.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <h3 className="text-gray-500 dark:text-gray-400 mb-2">إجمالي المبيعات (المتوقعة)</h3>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{orders.reduce((acc, curr) => acc + curr.total, 0)} د.م.</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 dark:border-gray-700 mb-6">
          <button 
            onClick={() => setActiveTab('products')} 
            className={`pb-2 px-4 font-medium ${activeTab === 'products' ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500'}`}
          >
            المنتجات
          </button>
          <button 
            onClick={() => setActiveTab('orders')} 
            className={`pb-2 px-4 font-medium ${activeTab === 'orders' ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500'}`}
          >
            الطلبات
          </button>
          <button 
            onClick={() => setActiveTab('settings')} 
            className={`pb-2 px-4 font-medium ${activeTab === 'settings' ? 'border-b-2 border-primary-600 text-primary-600' : 'text-gray-500'}`}
          >
            الإعدادات
          </button>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
          
          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between mb-6">
                <h2 className="text-xl font-bold dark:text-white">إدارة المنتجات</h2>
                <button 
                  onClick={() => { setCurrentProduct({}); setIsEditing(true); }}
                  className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                >
                  إضافة منتج جديد
                </button>
              </div>

              {isEditing ? (
                <form onSubmit={handleSaveProduct} className="space-y-4 max-w-2xl mx-auto bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                  <h3 className="text-lg font-bold mb-4 dark:text-white">{currentProduct.id ? 'تعديل منتج' : 'إضافة منتج'}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      className="p-2 border rounded dark:bg-gray-600 dark:text-white dark:border-gray-500" 
                      placeholder="اسم المنتج" 
                      value={currentProduct.name || ''} 
                      onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})} 
                      required 
                    />
                    <select 
                      className="p-2 border rounded dark:bg-gray-600 dark:text-white dark:border-gray-500"
                      value={currentProduct.category || ''}
                      onChange={e => setCurrentProduct({...currentProduct, category: e.target.value as CategoryId})}
                      required
                    >
                      <option value="">اختر القسم</option>
                      {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <input 
                      type="number" 
                      className="p-2 border rounded dark:bg-gray-600 dark:text-white dark:border-gray-500" 
                      placeholder="السعر (د.م)" 
                      value={currentProduct.price || ''} 
                      onChange={e => setCurrentProduct({...currentProduct, price: Number(e.target.value)})} 
                      required 
                    />
                    <input 
                      type="number" 
                      className="p-2 border rounded dark:bg-gray-600 dark:text-white dark:border-gray-500" 
                      placeholder="السعر القديم (اختياري)" 
                      value={currentProduct.oldPrice || ''} 
                      onChange={e => setCurrentProduct({...currentProduct, oldPrice: Number(e.target.value)})} 
                    />
                  </div>
                  <input 
                    className="w-full p-2 border rounded dark:bg-gray-600 dark:text-white dark:border-gray-500" 
                    placeholder="رابط الصورة" 
                    value={currentProduct.image || ''} 
                    onChange={e => setCurrentProduct({...currentProduct, image: e.target.value})} 
                  />
                  <textarea 
                    className="w-full p-2 border rounded dark:bg-gray-600 dark:text-white dark:border-gray-500" 
                    placeholder="وصف المنتج" 
                    rows={4}
                    value={currentProduct.description || ''} 
                    onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} 
                  />
                  <div className="flex gap-2 justify-end">
                    <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded">إلغاء</button>
                    <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded">حفظ</button>
                  </div>
                </form>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right">
                    <thead>
                      <tr className="border-b dark:border-gray-700">
                        <th className="p-3 dark:text-gray-300">الصورة</th>
                        <th className="p-3 dark:text-gray-300">الاسم</th>
                        <th className="p-3 dark:text-gray-300">السعر</th>
                        <th className="p-3 dark:text-gray-300">القسم</th>
                        <th className="p-3 dark:text-gray-300">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="p-3"><img src={p.image} className="w-12 h-12 object-cover rounded" alt="" /></td>
                          <td className="p-3 dark:text-white">{p.name}</td>
                          <td className="p-3 dark:text-white">{p.price} د.م</td>
                          <td className="p-3 dark:text-gray-300">{CATEGORIES.find(c => c.id === p.category)?.name}</td>
                          <td className="p-3">
                            <button onClick={() => { setCurrentProduct(p); setIsEditing(true); }} className="text-blue-600 hover:text-blue-800 ml-2">تعديل</button>
                            <button onClick={() => handleDeleteProduct(p.id)} className="text-red-600 hover:text-red-800">حذف</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-xl font-bold mb-6 dark:text-white">سجل الطلبات</h2>
              {orders.length === 0 ? (
                <p className="text-gray-500">لا توجد طلبات حتى الآن.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700">
                        <th className="p-3 dark:text-gray-300">رقم الطلب</th>
                        <th className="p-3 dark:text-gray-300">التاريخ</th>
                        <th className="p-3 dark:text-gray-300">العميل</th>
                        <th className="p-3 dark:text-gray-300">الهاتف</th>
                        <th className="p-3 dark:text-gray-300">المنتج</th>
                        <th className="p-3 dark:text-gray-300">المجموع</th>
                        <th className="p-3 dark:text-gray-300">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order.id} className="border-b dark:border-gray-700 dark:text-white">
                          <td className="p-3 font-mono">#{order.id.slice(-6)}</td>
                          <td className="p-3">{new Date(order.date).toLocaleDateString('ar-MA')}</td>
                          <td className="p-3">{order.fullName}<br/><span className="text-xs text-gray-500">{order.city}</span></td>
                          <td className="p-3" dir="ltr">{order.phone}</td>
                          <td className="p-3">{order.productName}</td>
                          <td className="p-3 font-bold">{order.total} د.م</td>
                          <td className="p-3"><span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">قيد الانتظار</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div>
              <h2 className="text-xl font-bold mb-6 dark:text-white">إعدادات التطبيق</h2>
              <form onSubmit={handleSaveSettings} className="space-y-6 max-w-xl">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">معرف فيسبوك بيكسل (Facebook Pixel ID)</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600" 
                    placeholder="Example: 123456789012345"
                    value={settings.facebookPixelId}
                    onChange={e => setSettings({...settings, facebookPixelId: e.target.value})}
                  />
                  <p className="text-xs text-gray-500 mt-1">سيتم تفعيل التتبع تلقائياً عند إضافة المعرف.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">رابط تطبيق جوجل شيت (Google Sheets Web App URL)</label>
                  <input 
                    type="url" 
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white dark:border-gray-600" 
                    placeholder="https://script.google.com/macros/s/..."
                    value={settings.googleSheetUrl}
                    onChange={e => setSettings({...settings, googleSheetUrl: e.target.value})}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    لربط الطلبات بجوجل شيت، تحتاج لإنشاء Google Apps Script ونشره كـ Web App.
                  </p>
                </div>

                <button type="submit" className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700">
                  حفظ الإعدادات
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;