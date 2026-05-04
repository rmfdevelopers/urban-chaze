'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  ChefHat, 
  Leaf, 
  Zap, 
  UtensilsCrossed, 
  Instagram, 
  ArrowRight, 
  Menu, 
  X, 
  ImageOff, 
  Loader2, 
  CheckCheck,
  Heart,
  Users,
  Utensils,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: layered
// Divider Style: D-QUOTE
// Typography Personality: bold

const BRAND = {
  name: "Urban Chaze",
  tagline: "Bold Taste. Soft Soul.",
  description: "Lagos' premier food vendor crafting well-portioned, fresh, and soulful meals. From curated lunch packs to signature dinner bowls, we balance intense flavor with heart-warming portions.",
  industry: "food",
  region: "nigeria",
  currency: "₦"
};

const COLORS = {
  primary: "#535b3b",
  secondary: "#f5f0e1",
  accent: "#b85c3a"
};

const PRODUCTS = [
  { name: "Signature Soul Bowl", description: "Our flagship portion featuring slow-cooked proteins, fragrant rice, and sautéed greens.", price: "₦12,500", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop" },
  { name: "The Executive Lunch Pack", description: "A perfectly balanced midday fuel with a mix of bold spices and fresh sides.", price: "₦8,500", image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=800&auto=format&fit=crop" },
  { name: "Urban Feast Platter", description: "The ultimate dinner variety platter designed for group sharing and big appetites.", price: "₦45,000", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop" },
  { name: "Spicy Jollof Fusion", description: "Authentic Lagos flavor with a soft soul twist, served with peppered proteins.", price: "₦6,500", image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=800&auto=format&fit=crop" }
];

const FEATURES = [
  { title: "Well-Portioned", description: "We don't believe in small plates. Every meal is designed to satisfy your soul and your hunger.", icon: ChefHat },
  { title: "Freshly Sourced", description: "Every ingredient is hand-picked daily from local Lagos markets to ensure maximum flavor.", icon: Leaf },
  { title: "Swift Delivery", description: "From our kitchen to your doorstep, we prioritize heat and freshness in every delivery.", icon: Zap }
];

const TESTIMONIALS = [
  { name: "Tunde Adebayo", text: "The portions are actually insane. I ordered the Soul Bowl and couldn't finish it in one sitting. 10/10!", role: "Loyal Customer" },
  { name: "Chiamaka Okafor", text: "Finally, a vendor that understands 'Bold Taste'. The Jollof Fusion is the best I've had in Lagos.", role: "Food Blogger" },
  { name: "Femi Williams", text: "Prompt delivery and the food was still steaming hot. Urban Chaze is my new office lunch plug.", role: "Corporate Professional" }
];

const STATS = [
  { number: "1,130+", label: "Foodie Followers", icon: Users },
  { number: "15+", label: "Menu Varieties", icon: Utensils },
  { number: "100%", label: "Bold Taste", icon: Heart }
];

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-800 ${className}`}>
        <ImageOff size={24} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} alt={alt} fill={fill} 
      width={!fill ? (width ?? 800) : undefined} 
      height={!fill ? (height ?? 600) : undefined} 
      className={className} 
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  const heroRev = useScrollReveal();
  const featRev = useScrollReveal();
  const prodRev = useScrollReveal();
  const aboutRev = useScrollReveal();
  const galleryRev = useScrollReveal();
  const testRev = useScrollReveal();
  const contactRev = useScrollReveal();

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#hero" className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
            <span className="bg-accent px-2 py-0.5 rounded text-black">U</span>
            URBAN CHAZE
          </a>
          
          <nav className="hidden md:flex items-center gap-10">
            {['Home', 'The Bowls', 'Our Story', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={item === 'Home' ? '#hero' : item === 'The Bowls' ? '#products' : item === 'Our Story' ? '#about' : '#contact'}
                className="text-sm font-bold uppercase tracking-widest text-white/80 hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-black px-6 py-2.5 rounded-full font-black text-sm hover:scale-105 transition-transform">
              ORDER NOW
            </a>
          </nav>

          <button onClick={() => setMobileMenu(true)} className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className={`fixed inset-0 z-[60] transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenu(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-primary shadow-2xl p-10 flex flex-col">
          <button onClick={() => setMobileMenu(false)} className="self-end text-white mb-12">
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            {['Home', 'The Bowls', 'Our Story', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={item === 'Home' ? '#hero' : item === 'The Bowls' ? '#products' : item === 'Our Story' ? '#about' : '#contact'}
                onClick={() => setMobileMenu(false)}
                className="text-3xl font-black text-white hover:text-accent"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Hero: HR-B Pattern */}
      <section id="hero" ref={heroRev.ref} className="min-h-screen relative flex items-end pb-32 px-6 md:px-16 overflow-hidden">
        <SafeImage 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000&auto=format&fit=crop" 
          alt="Urban Chaze Food" fill className="object-cover" priority 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
        <div className={`relative z-10 max-w-4xl transition-all duration-1000 ${heroRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h1 className="font-heading text-6xl md:text-[8rem] font-black text-white leading-[0.85] tracking-tighter">
            FRESHNESS <br/>MEETS <span className="text-accent">BOLD</span> FLAVOR
          </h1>
          <p className="text-secondary/70 mt-8 text-xl max-w-xl leading-relaxed font-medium">
            Experience the perfect balance of well-portioned meals crafted with a soft soul and sharp Lagos delivery.
          </p>
          <div className="flex flex-wrap gap-5 mt-10">
            <a href="#products" className="bg-accent text-black px-10 py-5 font-black text-lg hover:brightness-110 transition rounded-full flex items-center gap-3">
              Order Your Bowl <ArrowRight size={20} />
            </a>
            <a href="#about" className="text-white border-b-2 border-white/30 pb-1 hover:border-accent hover:text-accent transition-all font-bold self-end py-2">
              Our Story
            </a>
          </div>
        </div>
      </section>

      {/* Features: F-BENTO Pattern */}
      <section id="features" ref={featRev.ref} className="py-32 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="font-heading text-5xl font-black text-primary mb-4">Why Urban Chaze?</h2>
            <p className="text-primary/60 text-xl">The Soul Behind Every Bite</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`md:col-span-2 bg-primary rounded-[2.5rem] p-12 text-white flex flex-col justify-between group min-h-[400px] shadow-2xl transition-all duration-700 ${featRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <ChefHat size={36} className="text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-4xl font-black mb-4">{FEATURES[0].title}</h3>
                <p className="text-secondary/60 text-lg max-w-md">{FEATURES[0].description}</p>
              </div>
            </div>
            <div className="space-y-6">
              {FEATURES.slice(1).map((f, i) => (
                <div key={i} 
                  style={{ transitionDelay: `${(i + 1) * 200}ms` }}
                  className={`bg-white rounded-[2rem] p-10 flex flex-col justify-between min-h-[250px] shadow-lg border border-primary/5 transition-all duration-700 ${featRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                    {i === 0 ? <Leaf size={28} /> : <Zap size={28} />}
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary">{f.title}</h3>
                    <p className="text-primary/50 text-sm mt-2">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider: D-QUOTE */}
      <div className="py-28 px-8 text-center bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.1),transparent_70%)]" />
        <p className="relative font-heading text-4xl md:text-7xl font-black text-primary max-w-5xl mx-auto leading-none tracking-tighter">
          &ldquo;BOLD TASTE. SOFT SOUL.&rdquo;
        </p>
        <p className="relative text-primary/40 mt-8 text-sm tracking-[0.5em] uppercase font-black">{BRAND.name}</p>
      </div>

      {/* Products: P-STAGGER Pattern */}
      <section id="products" ref={prodRev.ref} className="py-32 px-6 bg-primary overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-32">
          <div className="text-center md:text-left">
            <h2 className="font-heading text-6xl font-black text-white mb-4">Our Varieties</h2>
            <p className="text-accent font-bold tracking-widest uppercase">Lunch Packs, Dinner Bowls & More</p>
          </div>
          {PRODUCTS.map((p, i) => (
            <div key={i} 
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 transition-all duration-1000 ${prodRev.isVisible ? 'opacity-100' : 'opacity-0 translate-y-20'}`}>
              <div className="w-full md:w-1/2 relative">
                <div className="aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-2xl group">
                  <SafeImage src={p.image} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className={`absolute -bottom-8 ${i % 2 === 0 ? '-right-8' : '-left-8'} w-3/4 h-3/4 bg-accent/20 rounded-[3rem] -z-10 blur-3xl`} />
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                <span className="font-bold text-accent text-lg mb-4 block">0{i + 1}</span>
                <h3 className="font-heading text-5xl font-black text-white leading-tight">{p.name}</h3>
                <p className="text-secondary/50 mt-6 text-xl leading-relaxed">{p.description}</p>
                <div className={`mt-10 flex flex-col gap-6 ${i % 2 === 0 ? 'items-start' : 'md:items-end'}`}>
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <a href="#contact" className="bg-white text-black px-10 py-4 rounded-full font-black text-lg hover:bg-accent transition-colors">
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery: G-MASONRY */}
      <section id="gallery" ref={galleryRev.ref} className="py-32 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <h2 className="font-heading text-6xl font-black text-primary leading-none">The Menu Gallery</h2>
              <p className="text-accent font-bold mt-4">A Visual Feast of Our Lunch and Dinner Menus</p>
            </div>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop"
            ].map((src, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 100}ms` }}
                className={`break-inside-avoid group relative rounded-[2rem] overflow-hidden transition-all duration-700 ${galleryRev.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <SafeImage src={src} alt={`Gallery ${i + 1}`} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About: Horizontal Split + Stats */}
      <section id="about" ref={aboutRev.ref} className="py-32 bg-primary overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${aboutRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-6xl font-black text-white mb-8 leading-none">Bold Taste,<br/><span className="text-accent">Soft Soul</span></h2>
            <p className="text-secondary/60 text-xl leading-relaxed mb-10">
              Urban Chaze started with a simple mission: to provide Lagosians with meals that feel like home but taste like a gourmet adventure. We specialize in food bowls and lunch packs that never compromise on quality or quantity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STATS.map((s, i) => (
                <div key={i} className="text-center sm:text-left">
                  <p className="font-heading text-4xl font-black text-accent">{s.number}</p>
                  <p className="text-white/40 text-xs font-black uppercase tracking-widest mt-2">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`relative h-[600px] transition-all duration-1000 delay-300 ${aboutRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="absolute inset-0 border-[20px] border-accent/20 rounded-[4rem] translate-x-8 translate-y-8" />
            <SafeImage src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop" alt="Chef crafting a bowl" fill className="object-cover rounded-[3.5rem] relative z-10" />
          </div>
        </div>
      </section>

      {/* Testimonials: T-MASONRY */}
      <section id="testimonials" ref={testRev.ref} className="py-32 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-6xl font-black text-primary text-center mb-20 leading-none">Lagos Foodie Reviews</h2>
          <div className="columns-1 md:columns-3 gap-8 space-y-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} 
                className={`break-inside-avoid bg-white p-10 rounded-[2.5rem] border border-primary/5 relative group hover:border-accent/30 transition-all duration-500 shadow-xl transition-all duration-700 ${testRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 150}ms` }}>
                <p className="text-primary/80 text-xl leading-relaxed font-medium italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-4 mt-8 pt-8 border-t border-primary/5">
                  <div className="w-14 h-14 rounded-full bg-accent text-black flex items-center justify-center font-black text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-heading font-black text-primary">{t.name}</p>
                    <p className="text-accent text-xs font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-accent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-5xl font-black text-primary mb-6">Join the Foodie Club</h2>
          <p className="text-primary/70 text-xl mb-12">Get notified when we drop new menu varieties and weekend specials.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-white/20 border border-black/10 rounded-full px-8 py-5 text-primary placeholder-primary/50 font-bold outline-none focus:bg-white/40 transition-all"
            />
            <button className="bg-primary text-white px-10 py-5 rounded-full font-black text-lg hover:brightness-110 transition-all uppercase tracking-widest">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Contact: C4 Pattern */}
      <section id="contact" ref={contactRev.ref} className="py-32 px-6 bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${contactRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h2 className="font-heading text-[10vw] md:text-[8vw] font-black text-white leading-[0.8] mb-12 tracking-tighter">
              SECURE <br/>YOUR <br/><span className="text-accent">MEAL</span>
            </h2>
            <div className="space-y-8 border-l-4 border-accent pl-10">
              <div className="flex items-center gap-4 text-secondary/60 hover:text-accent transition-colors">
                <Instagram size={28} />
                <p className="text-2xl font-black">@urbane_chaze</p>
              </div>
              <div className="flex items-center gap-4 text-secondary/60">
                <MapPin size={28} />
                <p className="text-lg font-bold">Lagos, Nigeria</p>
              </div>
              <p className="text-accent font-black tracking-widest uppercase text-sm">Sharp delivery, nationwide.</p>
            </div>
          </div>
          
          <div className={`w-full relative transition-all duration-1000 delay-300 ${contactRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {sent ? (
              <div className="flex flex-col items-center justify-center p-16 text-center animate-scaleIn bg-secondary rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mb-8 shadow-xl">
                  <CheckCheck size={40} className="text-primary" />
                </div>
                <h3 className="font-heading text-4xl font-black text-primary mb-4">Meal Inquiry Sent!</h3>
                <p className="text-primary/60 text-xl font-medium">Thank you. We will confirm your order details shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleForm} className="bg-secondary p-10 md:p-14 rounded-[3rem] shadow-2xl space-y-6">
                <h3 className="font-heading text-3xl font-black text-primary mb-8">Place an Order</h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full bg-primary/5 border border-primary/10 rounded-2xl px-6 py-5 text-primary placeholder-primary/40 font-bold outline-none focus:ring-2 focus:ring-accent transition-all"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                      className="w-full bg-primary/5 border border-primary/10 rounded-2xl px-6 py-5 text-primary placeholder-primary/40 font-bold outline-none focus:ring-2 focus:ring-accent transition-all"
                    />
                    <input
                      type="tel"
                      placeholder="Phone (Lagos based)"
                      value={form.phone}
                      onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                      required
                      className="w-full bg-primary/5 border border-primary/10 rounded-2xl px-6 py-5 text-primary placeholder-primary/40 font-bold outline-none focus:ring-2 focus:ring-accent transition-all"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Tell us what you're craving (Bowl variety, quantity, address)..."
                    value={form.message}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                    required
                    className="w-full bg-primary/5 border border-primary/10 rounded-2xl px-6 py-5 text-primary placeholder-primary/40 font-bold outline-none resize-none focus:ring-2 focus:ring-accent transition-all"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-accent text-primary py-5 rounded-2xl font-black text-xl hover:brightness-110 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" /> : "Confirm Order Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary border-t border-white/5 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-black tracking-tighter text-white mb-2">URBAN CHAZE</h2>
            <p className="text-secondary/40 font-bold tracking-widest uppercase text-xs">Bold Taste. Soft Soul.</p>
          </div>
          
          <div className="flex gap-10">
            {['The Bowls', 'Our Story', 'Terms', 'Privacy'].map(link => (
              <a key={link} href="#" className="text-sm font-bold text-secondary/60 hover:text-accent transition-colors">{link}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="https://instagram.com/urbane_chaze" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 text-center">
          <p className="text-secondary/20 text-xs font-bold tracking-widest uppercase">
            &copy; {new Date().getFullYear()} URBAN CHAZE. Handcrafted in Lagos.
          </p>
        </div>
      </footer>
    </main>
  );
}