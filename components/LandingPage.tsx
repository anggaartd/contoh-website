
import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { ShoppingCart, Flame, Star, MapPin, Phone, Instagram, ShieldCheck, X, Plus, Minus, Trash2 } from 'lucide-react';

interface LandingPageProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearCart: () => void;
  onNavigateAdmin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  products, 
  cart, 
  onAddToCart, 
  onUpdateQuantity, 
  onClearCart,
  onNavigateAdmin 
}) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const message = `Halo Dimsum Bakar Maestro! 🥟🔥\nSaya mau pesan:\n\n` +
      cart.map(item => `- ${item.name} (x${item.quantity}) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`).join('\n') +
      `\n\nTotal: Rp ${totalPrice.toLocaleString('id-ID')}\n\nMohon diproses ya, terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/62857037434029?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-40 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-2 rounded-lg">
              <Flame className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-extrabold text-slate-800 tracking-tight uppercase">
              Dimsum<span className="text-orange-600">Bakar</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">Home</button>
            <button onClick={() => scrollToSection('menu')} className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">Menu</button>
            <button onClick={() => scrollToSection('footer')} className="text-sm font-semibold text-slate-600 hover:text-orange-600 transition-colors">Kontak</button>
            <button 
              onClick={onNavigateAdmin}
              className="px-5 py-2.5 bg-slate-100 text-slate-800 text-sm font-bold rounded-full hover:bg-slate-200 transition-all flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Admin
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-orange-600 text-white rounded-full shadow-lg shadow-orange-200 hover:scale-105 transition-transform"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-orange-600" />
                <h2 className="text-lg font-bold">Keranjang Belanja</h2>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="bg-slate-100 p-6 rounded-full">
                    <ShoppingCart className="w-12 h-12 text-slate-300" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Wah, keranjang kosong!</p>
                    <p className="text-sm text-slate-500">Pilih dimsum favoritmu dulu ya.</p>
                  </div>
                  <button 
                    onClick={() => { setIsCartOpen(false); scrollToSection('menu'); }}
                    className="px-6 py-2 bg-orange-600 text-white font-bold rounded-xl text-sm"
                  >
                    Lihat Menu
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} className="w-20 h-20 rounded-xl object-cover" alt={item.name} />
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                        <span className="text-sm font-bold text-orange-600">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                          <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1.5 hover:bg-slate-50 text-slate-400">
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold text-slate-700">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1.5 hover:bg-slate-50 text-slate-400">
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button onClick={() => onUpdateQuantity(item.id, -item.quantity)} className="text-slate-300 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-slate-50 space-y-4 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Total Pesanan</span>
                  <span className="text-xl font-extrabold text-slate-900">Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 shadow-xl shadow-orange-100 transition-all flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" /> Checkout via WhatsApp
                </button>
                <p className="text-[10px] text-center text-slate-400">
                  Pesanan akan dikirimkan langsung ke admin WhatsApp Maestro.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-4 bg-orange-50/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-xs font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4" /> 100% Homemade & Fresh
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
              Citarasa <span className="text-orange-600">Smoky</span> Dimsum Premium.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Nikmati kelezatan dimsum ayam pilihan yang dibakar dengan saus rahasia Maestro. 
              Gurih di luar, lembut di dalam, lumer di mulut.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={() => scrollToSection('menu')} 
                className="w-full sm:w-auto px-8 py-4 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 hover:scale-105 transition-all shadow-xl shadow-orange-200 text-center"
              >
                Pesan Sekarang
              </button>
              <a 
                href="https://wa.me/6288210598818" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-800 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" /> WhatsApp Admin
              </a>
            </div>
          </div>
          <div className="flex-1 relative">
            <img 
              src="https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-auto rounded-3xl shadow-2xl transition-transform duration-500" 
              alt="Dimsum Bakar"
            />
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold text-slate-900">Menu Pilihan</h2>
            <p className="text-slate-500 max-w-xl mx-auto italic">"Sekali bakar, langsung terpikat."</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.filter(p => p.isAvailable).map((product) => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-orange-200 hover:shadow-2xl transition-all duration-300">
                <div className="h-64 overflow-hidden relative">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={product.name} />
                  <div className="absolute top-4 right-4 bg-orange-600 px-3 py-1.5 rounded-full text-[10px] font-bold text-white shadow-sm uppercase">
                    {product.category}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                    <span className="text-orange-600 font-extrabold text-lg">Rp {product.price.toLocaleString('id-ID')}</span>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2">{product.description}</p>
                  <button 
                    onClick={() => { onAddToCart(product); setIsCartOpen(true); }}
                    className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Tambah Pesanan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Kontak */}
      <footer id="footer" className="bg-slate-900 text-white pt-20 pb-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 border-b border-slate-800 pb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-2 rounded-lg">
                <Flame className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">DIMSUM<span className="text-orange-500">BAKAR</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Menghadirkan kelezatan dimsum bakar autentik dengan kualitas bintang lima untuk menemani momen spesialmu.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Navigasi</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><button onClick={() => scrollToSection('hero')} className="hover:text-orange-500 transition-colors">Home</button></li>
              <li><button onClick={() => scrollToSection('menu')} className="hover:text-orange-500 transition-colors">Lihat Menu</button></li>
              <li><button onClick={onNavigateAdmin} className="hover:text-orange-500 transition-colors text-left text-xs opacity-50">Admin Panel</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Jam Buka</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>Setiap Hari: 11:00 - 22:00</li>
              <li className="text-orange-500 font-bold">Tersedia di Grab & Gojek</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Hubungi Kami</h4>
            <div className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
              <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
              <p>Area Kuliner Jakarta Selatan, Indonesia</p>
            </div>
            <div className="mt-4 flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-orange-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="https://wa.me/628123456789" className="p-2 bg-slate-800 rounded-lg hover:bg-orange-600 transition-colors"><Phone className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        <div className="text-center text-slate-500 text-xs">
          <p>© 2024 Dimsum Bakar Maestro. Satu Gigitan Seribu Kenangan.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
