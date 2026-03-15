import React, { useState } from 'react';
import { 
  Menu, 
  Search, 
  ShoppingCart, 
  Home, 
  LayoutGrid, 
  MessageCircle, 
  User,
  ChevronRight,
  ChevronLeft,
  Trash2,
  BarChart3,
  Package,
  Users,
  Settings,
  Plus,
  Edit,
  CheckCircle,
  Clock,
  Truck,
  LogOut,
  X,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Category } from './types';

const CATEGORIES: Category[] = [
  { id: 1, name: 'Day Cream', image: 'https://picsum.photos/seed/cream/200/200' },
  { id: 2, name: 'Night Cream', image: 'https://picsum.photos/seed/night/200/200' },
  { id: 3, name: 'Serum', image: 'https://picsum.photos/seed/serum/200/200' },
  { id: 4, name: 'Facewash', image: 'https://picsum.photos/seed/wash/200/200' },
  { id: 5, name: 'Sunscreen', image: 'https://picsum.photos/seed/sun/200/200' },
  { id: 6, name: 'Moisturizer', image: 'https://picsum.photos/seed/moist/200/200' },
  { id: 7, name: 'Body Lotion', image: 'https://picsum.photos/seed/lotion/200/200' },
  { id: 8, name: 'Eye Cream', image: 'https://picsum.photos/seed/eye/200/200' },
  { id: 9, name: 'Whitening Cream', image: 'https://picsum.photos/seed/white/200/200' },
];

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Rajkonna Light Moisturizer',
    price: 450,
    originalPrice: 505,
    discount: '11% ছাড়',
    image: 'https://picsum.photos/seed/moist1/400/400',
    category: 'Moisturizer'
  },
  {
    id: 2,
    name: 'Night Cream Radiance Skin',
    price: 650,
    originalPrice: 790,
    discount: '18% ছাড়',
    image: 'https://picsum.photos/seed/night1/400/400',
    category: 'Night Cream'
  },
  {
    id: 3,
    name: 'Vitamin C Serum',
    price: 850,
    originalPrice: 1000,
    discount: '15% ছাড়',
    image: 'https://picsum.photos/seed/serum2/400/400',
    category: 'Serum'
  },
  {
    id: 4,
    name: 'Gentle Cleanser',
    price: 350,
    originalPrice: 400,
    discount: '12% ছাড়',
    image: 'https://picsum.photos/seed/clean/400/400',
    category: 'Facewash'
  },
  {
    id: 5,
    name: 'Garnier Bright Complete Day Cream',
    price: 290,
    originalPrice: 350,
    discount: '17% ছাড়',
    image: 'https://picsum.photos/seed/day1/400/400',
    category: 'Day Cream'
  },
  {
    id: 6,
    name: 'Nivea Body Lotion Milk Delight',
    price: 420,
    originalPrice: 500,
    discount: '16% ছাড়',
    image: 'https://picsum.photos/seed/lotion1/400/400',
    category: 'Body Lotion'
  },
  {
    id: 7,
    name: 'Neutrogena Hydro Boost Water Gel',
    price: 1250,
    originalPrice: 1500,
    discount: '16% ছাড়',
    image: 'https://picsum.photos/seed/moist2/400/400',
    category: 'Moisturizer'
  },
  {
    id: 8,
    name: 'Loreal Revitalift Eye Cream',
    price: 950,
    originalPrice: 1100,
    discount: '13% ছাড়',
    image: 'https://picsum.photos/seed/eye1/400/400',
    category: 'Eye Cream'
  },
  {
    id: 9,
    name: 'Fair & Lovely Advanced Multi Vitamin',
    price: 180,
    originalPrice: 220,
    discount: '18% ছাড়',
    image: 'https://picsum.photos/seed/white1/400/400',
    category: 'Whitening Cream'
  }
];

export default function App() {
  const [cart, setCart] = useState<{id: number, name: string, price: number, quantity: number}[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  
  // Admin States
  const [isAdminView, setIsAdminView] = useState(false);
  const [adminTab, setAdminTab] = useState<'dashboard' | 'orders' | 'products' | 'users'>('dashboard');
  const [allProducts, setAllProducts] = useState(PRODUCTS);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productImagePreview, setProductImagePreview] = useState<string | null>(null);
  const [allOrders, setAllOrders] = useState([
    { 
      id: 'ORD-001', 
      customer: 'Rahim Ahmed', 
      total: 1250, 
      status: 'Pending', 
      date: '2024-03-14',
      products: [
        { name: 'Day Cream', image: 'https://picsum.photos/seed/cream/200/200' },
        { name: 'Night Cream', image: 'https://picsum.photos/seed/night/200/200' }
      ]
    },
    { 
      id: 'ORD-002', 
      customer: 'Karim Ullah', 
      total: 850, 
      status: 'Processing', 
      date: '2024-03-14',
      products: [
        { name: 'Face Wash', image: 'https://picsum.photos/seed/wash/200/200' }
      ]
    },
    { 
      id: 'ORD-003', 
      customer: 'Sumaiya Akter', 
      total: 2100, 
      status: 'Shipped', 
      date: '2024-03-13',
      products: [
        { name: 'Serum', image: 'https://picsum.photos/seed/serum/200/200' },
        { name: 'Sunscreen', image: 'https://picsum.photos/seed/sun/200/200' }
      ]
    },
    { 
      id: 'ORD-004', 
      customer: 'Jabed Khan', 
      total: 450, 
      status: 'Delivered', 
      date: '2024-03-12',
      products: [
        { name: 'Lip Balm', image: 'https://picsum.photos/seed/lip/200/200' }
      ]
    },
  ]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const filteredProducts = allProducts.filter(p => {
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSaveProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productData = {
      name: formData.get('name') as string,
      price: Number(formData.get('price')),
      originalPrice: formData.get('originalPrice') ? Number(formData.get('originalPrice')) : undefined,
      discount: (formData.get('discount') as string) || undefined,
      category: formData.get('category') as string,
      image: formData.get('image') as string || 'https://picsum.photos/seed/product/400/400',
    };

    if (editingProduct) {
      setAllProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...productData } : p));
    } else {
      const newProduct = {
        id: Math.max(0, ...allProducts.map(p => p.id)) + 1,
        ...productData,
      };
      setAllProducts(prev => [...prev, newProduct]);
    }
    setIsProductModalOpen(false);
    setEditingProduct(null);
    setProductImagePreview(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCategoryClick = (categoryName: string | null) => {
    setSelectedCategory(categoryName);
    setIsMenuOpen(false);
    setIsCategoryOpen(false);
    window.scrollTo({ top: document.getElementById('products-section')?.offsetTop ? document.getElementById('products-section')!.offsetTop - 100 : 0, behavior: 'smooth' });
  };

  if (isAdminView) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Admin Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20">
                <Settings className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-sm font-black text-gray-900 tracking-tight">ADMIN PANEL</h1>
                <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">Store Management</p>
              </div>
            </div>
            <button 
              onClick={() => setIsAdminView(false)}
              className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-lg text-[10px] font-bold text-gray-600 hover:bg-gray-200 transition-colors"
            >
              <LogOut className="w-3 h-3" />
              <span>Exit Admin</span>
            </button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Admin Sidebar */}
          <aside className="w-48 bg-white border-r border-gray-200 hidden md:flex flex-col p-3 space-y-0.5">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'orders', label: 'Orders', icon: ShoppingCart },
              { id: 'products', label: 'Products', icon: Package },
              { id: 'users', label: 'Customers', icon: Users },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id as any)}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11px] font-bold transition-all ${
                  adminTab === item.id 
                    ? 'bg-red-50 text-red-600' 
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            ))}
          </aside>

          {/* Admin Content */}
          <main className="flex-1 overflow-y-auto p-3 md:p-4">
            {adminTab === 'dashboard' && (
              <div className="space-y-4">
                {/* Quick Actions */}
                <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Quick Actions</h3>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => {
                        setAdminTab('products');
                        setEditingProduct(null);
                        setProductImagePreview(null);
                        setIsProductModalOpen(true);
                      }}
                      className="flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-lg text-[11px] font-bold shadow-lg shadow-red-600/20 active:scale-95 transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add New Product</span>
                    </button>
                    <button 
                      onClick={() => setAdminTab('orders')}
                      className="flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-[11px] font-bold hover:bg-gray-200 active:scale-95 transition-all"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Manage Orders</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { label: 'Total Sales', value: '৳45,200', icon: BarChart3, color: 'bg-blue-500' },
                    { label: 'Total Orders', value: '124', icon: ShoppingCart, color: 'bg-red-500' },
                    { label: 'Total Products', value: '48', icon: Package, color: 'bg-orange-500' },
                    { label: 'Total Customers', value: '850', icon: Users, color: 'bg-green-500' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                      <div className={`${stat.color} w-8 h-8 rounded-lg flex items-center justify-center mb-2 shadow-lg shadow-black/5`}>
                        <stat.icon className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
                      <h3 className="text-lg font-black text-gray-900 mt-0.5">{stat.value}</h3>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-3 border-b border-gray-50 flex items-center justify-between">
                    <h3 className="text-xs font-black text-gray-900">Recent Orders</h3>
                    <button onClick={() => setAdminTab('orders')} className="text-red-600 text-[9px] font-bold hover:underline">View All</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                          <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Products</th>
                          <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                          <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                          <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {allOrders.slice(0, 4).map((order: any) => (
                          <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-3 py-2 text-[11px] font-bold text-gray-900">{order.id}</td>
                            <td className="px-3 py-2">
                              <div className="flex -space-x-1.5 overflow-hidden">
                                {order.products?.map((p: any, i: number) => (
                                  <img 
                                    key={i}
                                    src={p.image} 
                                    alt={p.name}
                                    className="inline-block h-5 w-5 rounded-full ring-1 ring-white object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                ))}
                              </div>
                            </td>
                            <td className="px-3 py-2 text-[11px] text-gray-600">{order.customer}</td>
                            <td className="px-3 py-2">
                              <span className={`text-[8px] font-black uppercase px-1 py-0.5 rounded-md ${
                                order.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                                order.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                'bg-blue-100 text-blue-600'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-[11px] font-bold text-gray-900 text-right">৳{order.total}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {adminTab === 'orders' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-gray-900">Manage Orders</h2>
                  <div className="flex gap-2">
                    <button className="bg-white border border-gray-200 px-2 py-1 rounded-lg text-[9px] font-bold text-gray-600">Export CSV</button>
                  </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Products</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {allOrders.map((order: any) => (
                        <tr key={order.id}>
                          <td className="px-3 py-2 text-[11px] font-bold text-gray-900">{order.id}</td>
                          <td className="px-3 py-2">
                            <div className="flex -space-x-2 overflow-hidden">
                              {order.products?.map((p: any, i: number) => (
                                <img 
                                  key={i}
                                  src={p.image} 
                                  alt={p.name}
                                  className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              ))}
                            </div>
                          </td>
                          <td className="px-3 py-2 text-[11px] text-gray-600">{order.customer}</td>
                          <td className="px-3 py-2 text-[11px] text-gray-500">{order.date}</td>
                          <td className="px-3 py-2">
                            <select 
                              value={order.status}
                              onChange={(e) => {
                                setAllOrders(prev => prev.map(o => o.id === order.id ? {...o, status: e.target.value} : o));
                              }}
                              className="text-[8px] font-bold bg-gray-50 border-none rounded-md px-1.5 py-0.5 focus:ring-1 focus:ring-red-500"
                            >
                              <option>Pending</option>
                              <option>Processing</option>
                              <option>Shipped</option>
                              <option>Delivered</option>
                              <option>Cancelled</option>
                            </select>
                          </td>
                          <td className="px-3 py-2 text-[11px] font-bold text-gray-900">৳{order.total}</td>
                          <td className="px-3 py-2 text-right">
                            <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                              <Edit className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'products' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-gray-900">Manage Products</h2>
                  <button 
                    onClick={() => {
                      setEditingProduct(null);
                      setProductImagePreview(null);
                      setIsProductModalOpen(true);
                    }}
                    className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 shadow-lg shadow-red-600/30 active:scale-95 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Product</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
                  {allProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
                      <div className="relative h-28 bg-gray-100">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-1.5 right-1.5 flex gap-1">
                          <button 
                            onClick={() => {
                              setEditingProduct(product);
                              setProductImagePreview(null);
                              setIsProductModalOpen(true);
                            }}
                            className="w-6 h-6 bg-white/90 backdrop-blur-sm rounded-md flex items-center justify-center text-gray-600 hover:text-red-600 shadow-sm transition-colors"
                          >
                            <Edit className="w-3 h-3" />
                          </button>
                          <button 
                            onClick={() => setAllProducts(prev => prev.filter(p => p.id !== product.id))}
                            className="w-6 h-6 bg-white/90 backdrop-blur-sm rounded-md flex items-center justify-center text-gray-600 hover:text-red-600 shadow-sm transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="p-2">
                        <h4 className="text-[10px] font-bold text-gray-800 line-clamp-1">{product.name}</h4>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="text-red-600 font-black text-[11px]">৳{product.price}</span>
                          <span className="text-[7px] font-bold text-gray-400 uppercase">{product.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'users' && (
              <div className="space-y-3">
                <h2 className="text-lg font-black text-gray-900">Customer Database</h2>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Customer Name</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Email/Phone</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Orders</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest">Total Spent</th>
                        <th className="px-3 py-2 text-[8px] font-bold text-gray-400 uppercase tracking-widest text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { name: 'Rahim Ahmed', contact: '01712345678', orders: 5, spent: '৳8,500', status: 'Active' },
                        { name: 'Karim Ullah', contact: 'karim@example.com', orders: 2, spent: '৳2,100', status: 'Active' },
                        { name: 'Sumaiya Akter', contact: '01887654321', orders: 12, spent: '৳24,300', status: 'VIP' },
                        { name: 'Jabed Khan', contact: 'jabed@gmail.com', orders: 1, spent: '৳450', status: 'New' },
                      ].map((user, i) => (
                        <tr key={i}>
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[8px] font-bold text-gray-500">
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <span className="text-[11px] font-bold text-gray-900">{user.name}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-[11px] text-gray-600">{user.contact}</td>
                          <td className="px-3 py-2 text-[11px] text-gray-600">{user.orders}</td>
                          <td className="px-3 py-2 text-[11px] font-bold text-gray-900">{user.spent}</td>
                          <td className="px-3 py-2 text-right">
                            <span className={`text-[8px] font-black uppercase px-1 py-0.5 rounded-md ${
                              user.status === 'VIP' ? 'bg-purple-100 text-purple-600' :
                              user.status === 'Active' ? 'bg-green-100 text-green-600' :
                              'bg-blue-100 text-blue-600'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Mobile Admin Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-3 py-1.5 flex items-center justify-around z-50">
          {[
            { id: 'dashboard', icon: BarChart3 },
            { id: 'orders', icon: ShoppingCart },
            { id: 'products', icon: Package },
            { id: 'users', icon: Users },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setAdminTab(item.id as any)}
              className={`p-2.5 rounded-xl transition-all ${
                adminTab === item.id 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' 
                  : 'text-gray-400'
              }`}
            >
              <item.icon className="w-5 h-5" />
            </button>
          ))}
        </nav>

        {/* Product Add/Edit Modal */}
        <AnimatePresence>
          {isProductModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsProductModalOpen(false)}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative z-10 overflow-hidden"
              >
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-sm font-black text-gray-900">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h3>
                  <button onClick={() => setIsProductModalOpen(false)} className="p-1 text-gray-400 hover:text-red-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <form onSubmit={handleSaveProduct} className="p-4 space-y-3">
                  <div>
                    <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Product Name</label>
                    <input 
                      name="name"
                      defaultValue={editingProduct?.name}
                      required
                      className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Price (৳)</label>
                      <input 
                        name="price"
                        type="number"
                        defaultValue={editingProduct?.price}
                        required
                        className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Original Price</label>
                      <input 
                        name="originalPrice"
                        type="number"
                        defaultValue={editingProduct?.originalPrice}
                        className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Discount Text</label>
                      <input 
                        name="discount"
                        defaultValue={editingProduct?.discount}
                        placeholder="e.g. 10% ছাড়"
                        className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-600"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Category</label>
                      <select 
                        name="category"
                        defaultValue={editingProduct?.category || 'Moisturizer'}
                        className="w-full bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-600"
                      >
                        {CATEGORIES.map(cat => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Product Image</label>
                    <div className="mt-1 flex flex-col gap-3">
                      {/* Image Preview */}
                      <div className="relative w-full h-32 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden group">
                        {(productImagePreview || editingProduct?.image) ? (
                          <>
                            <img 
                              src={productImagePreview || editingProduct?.image} 
                              alt="Preview" 
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <p className="text-[10px] text-white font-bold">Click to Change</p>
                            </div>
                          </>
                        ) : (
                          <div className="text-center">
                            <ImageIcon className="w-6 h-6 text-gray-300 mx-auto mb-1" />
                            <p className="text-[10px] text-gray-400 font-medium">No Image Selected</p>
                          </div>
                        )}
                        <input 
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                      
                      {/* URL Fallback */}
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Upload className="h-3 w-3 text-gray-400" />
                        </div>
                        <input 
                          name="image"
                          value={productImagePreview || editingProduct?.image || ''}
                          onChange={(e) => setProductImagePreview(e.target.value)}
                          placeholder="Or paste image URL here..."
                          className="w-full bg-gray-50 border border-gray-100 rounded-lg pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-red-600"
                        />
                      </div>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-red-600 text-white text-xs font-bold py-2.5 rounded-lg shadow-lg shadow-red-600/20 active:scale-95 transition-all mt-2"
                  >
                    {editingProduct ? 'Update Product' : 'Save Product'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24 font-sans text-gray-800">
      {/* Sidebar Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[100] transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Sidebar Menu (Account & Support) */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: isMenuOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[101] shadow-2xl flex flex-col"
      >
        {/* Red Header */}
        <div className="p-6 bg-red-600 text-white relative">
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              setAuthMode('login');
              setIsAuthOpen(true);
            }}
            className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 active:scale-95 transition-transform"
          >
            <User className="w-8 h-8 text-red-600" />
          </button>
          <button 
            onClick={() => setIsMenuOpen(false)} 
            className="absolute top-8 right-6 p-1"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <div 
            onClick={() => {
              setIsMenuOpen(false);
              setAuthMode('login');
              setIsAuthOpen(true);
            }}
            className="cursor-pointer"
          >
            <h2 className="text-base font-bold leading-tight">Welcome Guest</h2>
            <p className="text-xs opacity-90">Login to account</p>
          </div>
        </div>

        {/* Menu Content */}
        <div className="flex-1 overflow-y-auto py-6 px-6">
          {/* Support */}
          <div className="mb-8">
            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-5">SUPPORT</h3>
            <ul className="space-y-5">
              <li>
                <button 
                  onClick={() => {
                    setIsAdminView(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-4 text-[14px] font-medium text-gray-700 hover:text-red-600 transition-colors"
                >
                  <Settings className="w-5 h-5 text-gray-400" />
                  <span>Admin Dashboard</span>
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-4 text-[14px] font-medium text-gray-700 hover:text-red-600 transition-colors">
                  <MessageCircle className="w-5 h-5 text-gray-400" />
                  <span>Contact Us</span>
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-4 text-[14px] font-medium text-gray-700 hover:text-red-600 transition-colors">
                  <LayoutGrid className="w-5 h-5 text-gray-400" />
                  <span>About Us</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Settings/Info */}
          <div>
            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-5">INFO</h3>
            <ul className="space-y-5">
              <li>
                <button className="w-full flex items-center gap-4 text-[14px] font-medium text-gray-700 hover:text-red-600 transition-colors">
                  <ShoppingCart className="w-5 h-5 text-gray-400" />
                  <span>My Orders</span>
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-4 text-[14px] font-medium text-gray-700 hover:text-red-600 transition-colors">
                  <User className="w-5 h-5 text-gray-400" />
                  <span>Profile Settings</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Login Button */}
        <div className="p-6 bg-white border-t border-gray-50">
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              setAuthMode('login');
              setIsAuthOpen(true);
            }}
            className="w-full bg-red-600 text-white text-sm font-bold py-3 rounded-md shadow-md active:scale-[0.98] transition-all"
          >
            Login
          </button>
        </div>
      </motion.div>

      {/* Cart Page (Full Screen) */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: isCartOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        className="fixed inset-0 bg-white z-[200] flex flex-col"
      >
        {/* Header */}
        <div className="p-4 bg-red-600 text-white flex items-center gap-4 sticky top-0 z-10 shadow-md">
          <button 
            onClick={() => setIsCartOpen(false)} 
            className="p-1 active:scale-90 transition-transform"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <div className="flex-1">
            <h2 className="text-lg font-bold">Shopping Cart</h2>
            <p className="text-[10px] opacity-80">{cartCount} items selected</p>
          </div>
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-red-600 text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-10 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <ShoppingCart className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Your cart is empty!</h3>
              <p className="text-sm text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-600/20 active:scale-[0.98] transition-all"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Order Items</h3>
                <div className="divide-y divide-gray-100">
                  {cart.map(item => (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                      <div 
                        onClick={() => {
                          const product = PRODUCTS.find(p => p.id === item.id);
                          if (product) {
                            setCheckoutProduct(product);
                            setIsCheckoutOpen(true);
                            setIsCartOpen(false);
                          }
                        }}
                        className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-50 cursor-pointer active:scale-95 transition-transform"
                      >
                        <img 
                          src={PRODUCTS.find(p => p.id === item.id)?.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-0.5">
                        <div 
                          onClick={() => {
                            const product = PRODUCTS.find(p => p.id === item.id);
                            if (product) {
                              setCheckoutProduct(product);
                              setIsCheckoutOpen(true);
                              setIsCartOpen(false);
                            }
                          }}
                          className="cursor-pointer active:opacity-70 transition-opacity"
                        >
                          <h4 className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</h4>
                          <p className="text-red-600 font-bold text-sm mt-1">৳{item.price}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center bg-gray-100 rounded-lg p-1">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 flex items-center justify-center text-gray-600 font-bold hover:text-red-600"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-gray-800">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 flex items-center justify-center text-gray-600 font-bold hover:text-red-600"
                            >
                              +
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary Card */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order Summary</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-800">৳{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Delivery Charge</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
                <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                  <span className="font-bold text-gray-800">Total Payable</span>
                  <span className="text-xl font-black text-red-600">৳{cartTotal}</span>
                </div>
              </div>

              {/* Checkout Form in Cart */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Shipping Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="আপনার নাম লিখুন"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="আপনার মোবাইল নম্বর"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">District (জেলা)</label>
                      <input 
                        type="text" 
                        placeholder="আপনার জেলা"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Thana (থানা)</label>
                      <input 
                        type="text" 
                        placeholder="আপনার থানা"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Address</label>
                    <textarea 
                      placeholder="আপনার বিস্তারিত ঠিকানা লিখুন"
                      rows={3}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        {cart.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
            <button 
              onClick={() => {
                alert('Order Placed Successfully!');
                setCart([]);
                setIsCartOpen(false);
              }}
              className="w-full bg-red-600 text-white text-base font-bold py-4 rounded-xl active:scale-[0.98] transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-3"
            >
              <span>Confirm Order (৳{cartTotal})</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </motion.div>

      {/* Checkout Page (Full Screen) */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: isCheckoutOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        className="fixed inset-0 bg-white z-[300] flex flex-col"
      >
        {/* Header */}
        <div className="p-4 bg-red-600 text-white flex items-center gap-4 sticky top-0 z-10 shadow-md">
          <button 
            onClick={() => {
              setIsCheckoutOpen(false);
              setCheckoutProduct(null);
            }} 
            className="p-1 active:scale-90 transition-transform"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <div className="flex-1">
            <h2 className="text-lg font-bold">Checkout</h2>
            <p className="text-[10px] opacity-80">Direct Purchase</p>
          </div>
        </div>

        {/* Checkout Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
          {checkoutProduct && (
            <div className="space-y-4">
              {/* Product Info */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <img 
                    src={checkoutProduct.image} 
                    alt={checkoutProduct.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h4 className="text-sm font-bold text-gray-800 line-clamp-2">{checkoutProduct.name}</h4>
                  <p className="text-red-600 font-bold text-base mt-1">৳{checkoutProduct.price}</p>
                </div>
              </div>

              {/* Shipping Form */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Shipping Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="আপনার নাম লিখুন"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="আপনার মোবাইল নম্বর"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">District (জেলা)</label>
                      <input 
                        type="text" 
                        placeholder="আপনার জেলা"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Thana (থানা)</label>
                      <input 
                        type="text" 
                        placeholder="আপনার থানা"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Address</label>
                    <textarea 
                      placeholder="আপনার বিস্তারিত ঠিকানা লিখুন"
                      rows={3}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Order Summary</h3>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Product Price</span>
                  <span className="font-bold text-gray-800">৳{checkoutProduct.price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Delivery Charge</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
                <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                  <span className="font-bold text-gray-800">Total Payable</span>
                  <span className="text-xl font-black text-red-600">৳{checkoutProduct.price}</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-[10px] font-bold">i</span>
                </div>
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  You are making a direct purchase. This item will not be added to your persistent shopping cart.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="p-4 bg-white border-t border-gray-100">
          <button 
            onClick={() => {
              alert('Order Placed Successfully!');
              setIsCheckoutOpen(false);
              setCheckoutProduct(null);
            }}
            className="w-full bg-red-600 text-white text-base font-bold py-4 rounded-xl active:scale-[0.98] transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-3"
          >
            <span>Confirm Order (৳{checkoutProduct?.price})</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
      {isCategoryOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[100] transition-opacity"
          onClick={() => setIsCategoryOpen(false)}
        />
      )}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: isCategoryOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[101] shadow-2xl flex flex-col"
      >
        {/* Red Header (Matching Menu Style) */}
        <div className="p-6 bg-red-600 text-white relative">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4">
            <LayoutGrid className="w-8 h-8 text-red-600" />
          </div>
          <button 
            onClick={() => setIsCategoryOpen(false)} 
            className="absolute top-8 right-6 p-1"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-base font-bold leading-tight">Product Categories</h2>
          <p className="text-xs opacity-90">Find your favorite items</p>
        </div>

        {/* Categories Content */}
        <div className="flex-1 overflow-y-auto py-6 px-6">
          <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em] mb-5">ALL CATEGORIES</h3>
          <ul className="space-y-5">
            <li>
              <button 
                onClick={() => handleCategoryClick(null)}
                className={`w-full flex items-center gap-4 text-[14px] font-medium transition-colors ${!selectedCategory ? 'text-red-600' : 'text-gray-700'}`}
              >
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <span>All Products</span>
              </button>
            </li>
            {CATEGORIES.map(cat => (
              <li key={cat.id}>
                <button 
                  onClick={() => handleCategoryClick(cat.name)}
                  className={`w-full flex items-center gap-4 text-[14px] font-medium transition-colors ${selectedCategory === cat.name ? 'text-red-600' : 'text-gray-700'}`}
                >
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-8 h-8 rounded-full object-cover border border-gray-100" 
                    referrerPolicy="no-referrer"
                  />
                  <span>{cat.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Action */}
        <div className="p-6 bg-white border-t border-gray-50">
          <button 
            onClick={() => setIsCategoryOpen(false)}
            className="w-full border-2 border-red-600 text-red-600 text-sm font-bold py-3 rounded-md active:scale-[0.98] transition-all"
          >
            Close Categories
          </button>
        </div>
      </motion.div>




      <div className="bg-green-700 text-white py-1.5 text-xs font-medium overflow-hidden whitespace-nowrap relative">
        <motion.div 
          animate={{ x: ["100%", "-100%"] }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="inline-block"
        >
          অর্ডার নেওয়া হয় সম্পূর্ণ ক্যাশ অন ডেলিভারিতে, ঢাকার ভিতরে ডেলিভারি চার্জ ৬০ টাকা এবং ঢাকার বাইরে ১২০ টাকা
        </motion.div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => setIsMenuOpen(true)} className="p-1">
            <Menu className="w-7 h-7 text-gray-700" />
          </button>
          
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center p-1 shadow-md">
              <div className="bg-white rounded-full w-full h-full flex flex-col items-center justify-center border-2 border-red-600">
                <span className="text-[10px] font-bold text-red-600 leading-none">eco</span>
                <span className="text-[8px] font-medium text-red-600 leading-none tracking-tighter">cosmetics</span>
              </div>
            </div>
          </div>

          <div className="relative p-1">
            <ShoppingCart className="w-7 h-7 text-gray-700" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
              {cartCount}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <div className="flex items-center border-2 border-gray-200 rounded-md overflow-hidden">
            <input 
              type="text" 
              placeholder="Search Product ..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-3 py-2 text-sm outline-none placeholder:text-gray-400"
            />
            <button 
              className="bg-red-600 p-2.5 text-white"
              onClick={() => {
                window.scrollTo({ 
                  top: document.getElementById('products-section')?.offsetTop ? document.getElementById('products-section')!.offsetTop - 100 : 0, 
                  behavior: 'smooth' 
                });
              }}
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Top Categories */}
        <section className="py-6 overflow-hidden">
          <div className="px-4 mb-4">
            <h2 className="text-lg font-bold text-gray-800">Top Categories</h2>
          </div>
          
          <div className="relative flex overflow-hidden py-2">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((category, index) => (
                <button 
                  key={`${category.id}-${index}`} 
                  onClick={() => handleCategoryClick(category.name)}
                  className="flex flex-col items-center min-w-[110px] outline-none group"
                >
                  <div className={`w-24 h-24 rounded-full border-2 p-0.5 mb-2 overflow-hidden bg-white shadow-md transition-all ${selectedCategory === category.name ? 'border-red-600 scale-110' : 'border-red-500 group-hover:border-red-600'}`}>
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      className="w-full h-full object-cover rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className={`text-[13px] font-bold transition-colors ${selectedCategory === category.name ? 'text-red-600' : 'text-gray-700'}`}>{category.name}</span>
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        <div className="h-2 bg-gray-100"></div>

        {/* All Products */}
        <section id="products-section" className="py-6 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              {searchQuery 
                ? `Search results for "${searchQuery}"` 
                : selectedCategory 
                  ? `${selectedCategory} Products` 
                  : 'All Products'}
            </h2>
            {(selectedCategory || searchQuery) && (
              <button 
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery('');
                }}
                className="text-xs text-red-600 font-bold"
              >
                Clear All
              </button>
            )}
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {filteredProducts.map((product) => (
                <motion.div 
                  key={product.id}
                  whileHover={{ y: -5 }}
                  className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm flex flex-col"
                >
                <div className="relative aspect-square">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {product.discount && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                      {product.discount}
                    </div>
                  )}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 h-10">
                    {product.name}
                  </h3>
                  <div className="mt-auto">
                    <div className="flex items-center gap-2">
                      <span className="text-red-600 font-bold">৳{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-gray-400 text-xs line-through">৳{product.originalPrice}</span>
                      )}
                    </div>
                    <div className="flex gap-1.5 mt-2">
                      <button 
                        onClick={() => addToCart(product)}
                        className="flex-1 bg-gray-100 text-gray-800 text-[10px] font-bold py-2 rounded transition-colors hover:bg-gray-200"
                      >
                        Add to Cart
                      </button>
                      <button 
                        onClick={() => {
                          setCheckoutProduct(product);
                          setIsCheckoutOpen(true);
                        }}
                        className="flex-1 bg-red-600 text-white text-[10px] font-bold py-2 rounded transition-colors hover:bg-red-700"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-gray-500">
              <Search className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm font-medium">No products found matching your search.</p>
              <button 
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery('');
                }}
                className="mt-4 text-red-600 font-bold text-sm"
              >
                Show All Products
              </button>
            </div>
          )}
        </section>

        {/* Auth Modal (Login/Signup) - Full Screen */}
        <AnimatePresence>
          {isAuthOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="fixed inset-0 bg-white z-[400] flex flex-col"
            >
              {/* Header */}
              <div className="p-4 bg-red-600 text-white flex items-center gap-4 sticky top-0 z-10 shadow-md">
                <button 
                  onClick={() => setIsAuthOpen(false)} 
                  className="p-1 active:scale-90 transition-transform"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
                <div className="flex-1">
                  <h2 className="text-lg font-bold">{authMode === 'login' ? 'Login' : 'Create Account'}</h2>
                  <p className="text-[10px] opacity-80">Access your account</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-md mx-auto">
                  <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
                    <button 
                      onClick={() => setAuthMode('login')}
                      className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${authMode === 'login' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500'}`}
                    >
                      Login
                    </button>
                    <button 
                      onClick={() => setAuthMode('signup')}
                      className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${authMode === 'signup' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500'}`}
                    >
                      Sign Up
                    </button>
                  </div>

                  <div className="space-y-4">
                    {authMode === 'signup' && (
                      <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Name</label>
                        <input 
                          type="text" 
                          placeholder="আপনার নাম"
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-red-600 transition-colors"
                        />
                      </div>
                    )}
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="আপনার মোবাইল নম্বর"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Password</label>
                      <input 
                        type="password" 
                        placeholder="পাসওয়ার্ড"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-red-600 transition-colors"
                      />
                    </div>
                    
                    {authMode === 'login' && (
                      <div className="text-right">
                        <button className="text-xs text-red-600 font-bold">Forgot Password?</button>
                      </div>
                    )}

                    <button 
                      onClick={() => {
                        alert(authMode === 'login' ? 'Logged in successfully!' : 'Account created successfully!');
                        setIsAuthOpen(false);
                      }}
                      className="w-full bg-red-600 text-white text-base font-bold py-4 rounded-xl active:scale-[0.98] transition-all shadow-lg shadow-red-600/30 mt-4"
                    >
                      {authMode === 'login' ? 'Login Now' : 'Create Account'}
                    </button>

                    <p className="text-center text-xs text-gray-500 mt-6">
                      {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}
                      <button 
                        onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                        className="ml-1 text-red-600 font-bold"
                      >
                        {authMode === 'login' ? 'Sign Up' : 'Login'}
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1 z-50">
        <div className="flex items-center justify-between relative h-16">
          <button 
            onClick={() => setIsCategoryOpen(true)}
            className="flex flex-col items-center justify-center flex-1"
          >
            <LayoutGrid className={`w-6 h-6 ${isCategoryOpen ? 'text-red-600' : 'text-gray-600'}`} />
            <span className={`text-[10px] mt-1 font-medium ${isCategoryOpen ? 'text-red-600' : 'text-gray-600'}`}>Category</span>
          </button>
          
          <button className="flex flex-col items-center justify-center flex-1">
            <MessageCircle className="w-6 h-6 text-gray-600" />
            <span className="text-[10px] mt-1 font-medium text-gray-600">Whatsapp</span>
          </button>

          <div className="flex-1 flex justify-center -mt-10">
            <button 
              onClick={() => {
                setSelectedCategory(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-16 h-16 bg-red-600 rounded-full border-4 border-white shadow-lg flex flex-col items-center justify-center text-white"
            >
              <Home className="w-7 h-7" />
              <span className="text-[10px] font-bold">Home</span>
            </button>
          </div>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex flex-col items-center justify-center flex-1 relative"
          >
            <ShoppingCart className={`w-6 h-6 ${isCartOpen ? 'text-red-600' : 'text-gray-600'}`} />
            <span className={`text-[10px] mt-1 font-medium ${isCartOpen ? 'text-red-600' : 'text-gray-600'}`}>Cart ({cartCount})</span>
            {cartCount > 0 && (
              <span className="absolute top-0 right-4 bg-red-600 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => {
              setAuthMode('login');
              setIsAuthOpen(true);
            }}
            className="flex flex-col items-center justify-center flex-1"
          >
            <User className={`w-6 h-6 ${isAuthOpen ? 'text-red-600' : 'text-gray-600'}`} />
            <span className={`text-[10px] mt-1 font-medium ${isAuthOpen ? 'text-red-600' : 'text-gray-600'}`}>Login</span>
          </button>
        </div>
      </nav>

      {/* Custom Scrollbar CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
