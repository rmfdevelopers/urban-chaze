'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  ChefHat, 
  Truck, 
  Utensils, 
  Instagram, 
  Users, 
  Leaf, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCheck, 
  Loader2, 
  ArrowRight, 
  ImageOff, 
  Menu, 
  X 
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: airy
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: refined

const brand = {
  name: "Urban Chaze",
  tagline: "Bold Taste. Soft Soul",
  description: "Lagos' premier culinary boutique specializing in gourmet food bowls, curated lunch packs, and bespoke event catering that feeds the spirit as much as the appetite.",
  industry: "food",
  region: "nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "https://picsum.photos/seed/food10/1920/1080",
  products: [
    "https://picsum.photos/seed/food2/800/600",
    "https://picsum.photos/seed/food3/800/600",
    "https://picsum.photos/seed/food4/800/600",
    "https://picsum.photos/seed/food5/800/600"
  ],
  gallery: [
    "https://picsum.photos/seed/food1/800/1000",
    "https://picsum.photos/seed/food6/800/600",
    "https://picsum.photos/seed/food7/800/1200",
    "https://picsum.photos/seed/food8/800/800",
    "https://picsum.photos/seed/food9/800/1100",
    "https://picsum.photos/seed/food0/800/600"
  ]
};

const products = [
  { name: "The Urban Gourmet Bowl", description: "A signature blend of artisanal proteins and seasoned grains, crafted for the refined palate.", price: "₦8,500" },
  { name: "Executive Lunch Pack", description: "A tiered lunch experience featuring a main course, side, and refreshing house-made nectar.", price: "₦15,000" },
  { name: "Private Dinner Curation", description: "A bespoke multi-course experience served in the comfort of your home. Minimum 2 guests.", price: "₦55,000" },
  { name: "Celebration Variety Platter", description: "An assortment of our most loved small bites and variety bowls, perfect for intimate gatherings.", price: "₦35,000" }
];

const features = [
  { title: "Chef-Curated Menus", description: "Every recipe is a dialogue between bold Lagos flavors and refined culinary techniques.", icon: ChefHat },
  { title: "Seamless Logistics", description: "Punctual, premium delivery across Lagos to ensure your meal arrives in peak condition.", icon: Truck },
  { title: "Event Artistry", description: "From corporate luncheons to private milestones, we bring the soul to your table.", icon: Utensils }
];

const stats = [
  { number: "1,130", label: "Gourmet Followers", icon: Instagram },
  { number: "500+", label: "Events Catered", icon: Users },
  { number: "100%", label: "Fresh Guarantee", icon: Leaf }
];

const testimonials = [
  { name: "Tunde Adeyemi", text: "The Executive Lunch Pack is a game changer for my office days. The presentation is as good as the taste.", role: "Tech Lead" },
  { name: "Ify Okonkwo", text: "Urban Chaze handled our private dinner perfectly. The 'Bold Taste' tagline is no joke!", role: "Brand Consultant" }
];

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-primary/60 to-accent/10 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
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

const Divider = () => (
  <div className="py-16 flex items-center gap-8 px-8 max-w-6xl mx-auto">
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
    <span className="text-accent font-mono text-xs tracking-[0.4em] uppercase whitespace-nowrap opacity-70">
      {brand.tagline}
    </span>
    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
  </div>
);

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroRev = useScrollReveal();
  const featRev = useScrollReveal();
  const prodRev = useScrollReveal();
  const gallRev = useScrollReveal();
  const abtRev = useScrollReveal();
  const testRev = useScrollReveal();
  const contRev = useScrollReveal();

  return (
    <main className="bg-primary min-h-screen">
      {/* HEADER */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-primary/95 backdrop-blur-xl py-4 shadow-xl border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-accent flex items-center justify-center text-primary font-bold text-xl rounded-sm group-hover:rotate-6 transition-transform">UC</div>
            <span className="font-heading text-2xl font-bold tracking-tight text-white">Urban Chaze</span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {['Menu', 'Gallery', 'Our Story', 'Order Now'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-sm font-medium tracking-widest uppercase text-white/70 hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-primary px-6 py-2.5 rounded-full font-bold text-sm hover:brightness-110 transition-all">
              Experience the Vibe
            </a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(true)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* MOBILE NAV */}
      <div className={`fixed inset-0 z-[100] bg-primary transition-all duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-16">
            <div className="w-10 h-10 bg-accent flex items-center justify-center text-primary font-bold text-xl">UC</div>
            <button onClick={() => setMobileMenu(false)} className="text-white"><X size={32} /></button>
          </div>
          <nav className="flex flex-col gap-8">
            {['Menu', 'Gallery', 'Our Story', 'Order Now'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                onClick={() => setMobileMenu(false)}
                className="font-heading text-5xl font-bold text-white hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="mt-auto border-t border-white/10 pt-8">
            <p className="text-white/40 uppercase tracking-widest text-xs mb-4">Lagos, Nigeria</p>
            <p className="text-white/60">@urbane_chaze</p>
          </div>
        </div>
      </div>

      {/* HERO SECTION (Pattern: HR-B) */}
      <section id="home" className="min-h-screen relative flex items-end pb-24 px-6 md:px-16 overflow-hidden">
        <SafeImage src={IMAGES.hero} alt={brand.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent" />
        <div className="relative z-10 max-w-3xl">
          <div className={`transition-all duration-1000 ${heroRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h1 className="font-heading text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tight">
              Bold Taste. <br /><span className="text-accent italic font-light">Soft Soul.</span>
            </h1>
            <p className="text-white/70 mt-8 text-xl max-w-xl leading-relaxed">
              Exquisite culinary experiences for the modern Lagosian. Elevating the everyday lunch and the extraordinary event.
            </p>
            <div className="flex flex-wrap gap-6 mt-12">
              <a href="#products" className="bg-accent text-primary px-10 py-4 font-black hover:brightness-110 transition-all rounded-full shadow-2xl">
                Experience the Vibe
              </a>
              <a href="#about" className="text-white border-b-2 border-white/30 pb-1 hover:border-accent hover:text-accent transition-all font-medium self-center tracking-widest uppercase text-sm">
                Our Philosophy →
              </a>
            </div>
          </div>
        </div>
        <div ref={heroRev.ref} className="absolute bottom-10 right-10 hidden md:block">
          <p className="text-white/20 font-mono text-xs tracking-[0.5em] rotate-90 origin-right">SCROLL TO DISCOVER</p>
        </div>
      </section>

      {/* FEATURES SECTION (Variant: F-BENTO) */}
      <section id="features" className="py-32 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto" ref={featRev.ref}>
          <div className="mb-20">
            <h2 className="font-heading text-5xl md:text-6xl font-bold text-primary mb-4">The Urban Standard</h2>
            <p className="text-primary/60 text-lg max-w-xl italic">Why we are the preferred choice for discerning diners across the city.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div 
                key={i} 
                style={{ transitionDelay: `${i * 150}ms` }}
                className={`bg-white p-10 rounded-2xl border border-black/5 shadow-sm hover:shadow-xl transition-all duration-500 group ${featRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center text-accent mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <f.icon size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-4">{f.title}</h3>
                <p className="text-primary/50 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* PRODUCTS SECTION (Variant: P-STAGGER) */}
      <section id="menu" className="py-32 px-6 bg-primary overflow-hidden">
        <div className="max-w-6xl mx-auto" ref={prodRev.ref}>
          <div className="text-center mb-24">
            <h2 className="font-heading text-6xl md:text-7xl font-bold text-white mb-6">The Menu Collection</h2>
            <p className="text-accent font-mono text-xs tracking-[0.5em] uppercase">From daily bowls to grand celebrations</p>
          </div>

          <div className="space-y-32">
            {products.map((p, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}>
                <div className={`w-full md:w-1/2 relative transition-all duration-1000 ${prodRev.isVisible ? 'opacity-100 translate-x-0' : (i % 2 === 0 ? 'opacity-0 -translate-x-20' : 'opacity-0 translate-x-20')}`}>
                  <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl group">
                    <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </div>
                  <div className={`absolute -bottom-8 ${i % 2 === 0 ? '-right-8' : '-left-8'} w-2/3 h-2/3 bg-accent/10 rounded-3xl -z-10 blur-3xl`} />
                </div>
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'} transition-all duration-1000 delay-300 ${prodRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                  <span className="font-mono text-accent text-xs font-bold tracking-[0.3em] uppercase mb-4 block">0{i + 1} — Gourmet Choice</span>
                  <h3 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-6">{p.name}</h3>
                  <p className="text-white/50 text-lg leading-relaxed mb-10">{p.description}</p>
                  <div className={`flex flex-col ${i % 2 === 0 ? 'items-start' : 'items-start md:items-end'} gap-6`}>
                    <span className="text-4xl font-light text-accent italic">{p.price}</span>
                    <a href="#contact" className="bg-white text-primary px-10 py-4 rounded-full font-black hover:bg-accent hover:text-primary transition-all">
                      Select This Experience
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION (Custom Masonry for Culinary Gallery) */}
      <section id="gallery" className="py-32 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto" ref={gallRev.ref}>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="font-heading text-5xl md:text-6xl font-bold text-primary mb-4">The Culinary Canvas</h2>
              <p className="text-primary/40 italic text-lg">A visual feast of our bowls, packs, and variety sets</p>
            </div>
            <p className="text-accent font-mono text-[10px] tracking-[0.4em] uppercase border-b border-accent/30 pb-2">Crafted for the Soul</p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {IMAGES.gallery.map((src, i) => (
              <div 
                key={i} 
                style={{ transitionDelay: `${i * 100}ms` }}
                className={`break-inside-avoid group relative rounded-2xl overflow-hidden transition-all duration-700 ${gallRev.isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'}`}
              >
                <SafeImage src={src} alt={`Gallery item ${i + 1}`} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION (Variant: Stats Counter Rise) */}
      <section id="our-story" className="py-32 px-6 bg-secondary relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10" ref={abtRev.ref}>
          <div>
            <h2 className="font-heading text-5xl md:text-6xl font-bold text-primary mb-8 leading-tight">Our Flavor Philosophy</h2>
            <div className="space-y-6 text-primary/70 text-lg leading-relaxed">
              <p>Founded in the heart of Lagos, Urban Chaze was born from a desire to bridge the gap between street-bold flavors and luxury presentation.</p>
              <p>We believe every meal is an opportunity for connection. Whether it&apos;s a mid-day office reprieve or an intimate home dinner, our goal is to serve food that resonates with the spirit.</p>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 pt-12 border-t border-black/10">
              {stats.map((s, i) => (
                <div 
                  key={i} 
                  style={{ transitionDelay: `${i * 150}ms` }}
                  className={`transition-all duration-1000 ${abtRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                  <p className="font-heading text-3xl font-black text-primary">{s.number}</p>
                  <p className="text-primary/40 text-[10px] uppercase tracking-widest mt-1 font-bold">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square relative rounded-[40px] overflow-hidden rotate-3 shadow-2xl">
              <SafeImage src="https://picsum.photos/seed/chef/800/800" alt="Chef at work" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION (Variant: T-SPOTLIGHT) */}
      <section className="py-32 px-6 bg-primary">
        <div className="max-w-4xl mx-auto text-center" ref={testRev.ref}>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-white mb-20">What Our Guests Say</h2>
          <div className="space-y-12">
            {testimonials.map((t, i) => (
              <div 
                key={i} 
                className={`relative py-12 px-8 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent transition-all duration-700 ease-out ${testRev.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center">
                  <span className="text-accent text-xl font-black leading-none">&ldquo;</span>
                </div>
                <p className="text-white/80 text-2xl md:text-3xl font-heading leading-relaxed italic mb-10">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-black text-lg border border-accent/20">
                    {t.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-white text-lg">{t.name}</p>
                    <p className="text-accent text-xs font-mono tracking-widest uppercase">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION (Pattern: C2) */}
      <section id="order-now" className="relative overflow-hidden py-32" ref={contRev.ref}>
        <div className="absolute inset-0 bg-accent" />
        <div className="absolute inset-0 bg-primary [clip-path:polygon(0_0,60%_0,45%_100%,0_100%)] hidden md:block" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-1000 ${contRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-6xl md:text-8xl font-black text-white md:text-white leading-none mb-8">
              Reserve Your <br />Experience
            </h2>
            <p className="text-white/60 md:text-white/60 text-xl max-w-sm mb-12">Sharp delivery, nationwide. Lagos experiences starting from your plate.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Instagram size={20} /></div>
                <p className="font-medium">@urbane_chaze</p>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><MapPin size={20} /></div>
                <p className="font-medium">Lagos, Nigeria</p>
              </div>
            </div>
          </div>

          <div className={`w-full max-w-md ml-auto transition-all duration-1000 delay-300 ${contRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-accent flex items-center justify-center text-primary font-bold text-xl rounded-sm">UC</div>
                <span className="font-heading text-3xl font-bold tracking-tight text-white">Urban Chaze</span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed mb-8">
                {brand.description}
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-accent hover:border-accent transition-all">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-heading text-xl font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-4 text-white/40 text-sm font-medium tracking-wide uppercase">
                <li><a href="#menu" className="hover:text-accent transition-colors">The Menu</a></li>
                <li><a href="#gallery" className="hover:text-accent transition-colors">Gallery</a></li>
                <li><a href="#our-story" className="hover:text-accent transition-colors">Our Story</a></li>
                <li><a href="#order-now" className="hover:text-accent transition-colors">Order Now</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-xl font-bold text-white mb-6">Inquiries</h4>
              <p className="text-white/40 text-sm leading-relaxed mb-4">Lagos, Nigeria</p>
              <p className="text-white font-bold">@urbane_chaze</p>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs tracking-widest uppercase">© {new Date().getFullYear()} Urban Chaze. All Rights Reserved.</p>
            <p className="text-white/20 text-[10px] uppercase tracking-[0.4em]">{brand.tagline}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-primary rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-50" />
        <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6 border border-accent/40 relative z-10">
          <CheckCheck size={32} className="text-accent" />
        </div>
        <h3 className="font-heading text-3xl font-black text-white mb-3 relative z-10">Inquiry Received</h3>
        <p className="text-white/60 max-w-sm text-lg relative z-10">Thank you. We will contact you shortly to curate your bespoke experience.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-primary p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[80px] rounded-full pointer-events-none" />
      <div className="relative z-10">
        <h3 className="font-heading text-2xl font-bold text-white mb-8">Send an Inquiry</h3>
        <div className="space-y-4">
          {(['name', 'email', 'phone'] as const).map(field => (
            <input
              key={field}
              type={field === 'email' ? 'email' : 'text'}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
              required={field !== 'phone'}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 text-sm outline-none transition-all duration-300 focus:bg-white/10 focus:border-accent focus:ring-1 focus:ring-accent"
            />
          ))}
          <textarea 
            rows={4} 
            placeholder="Tell us about your event or meal preference"
            value={form.message}
            onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/40 text-sm outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-accent focus:ring-1 focus:ring-accent"
          />
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-8 bg-accent text-primary py-4 rounded-xl font-bold text-base hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,163,115,0.3)] transition-all duration-300 disabled:opacity-60 flex justify-center items-center gap-3 group">
          {loading ? <Loader2 className="animate-spin" size={20} /> : <>Curate My Experience <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
        </button>
      </div>
    </form>
  );
}