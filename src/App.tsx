import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Check, 
  ShoppingCart, 
  MessageSquare, 
  Plus, 
  Minus, 
  MapPin, 
  CheckCircle2, 
  Info,
  PhoneCall,
  Clock,
  Package,
  ArrowRight,
  ShieldCheck,
  Zap,
  Droplet,
  Sparkles,
  Mail,
  Truck
} from 'lucide-react';

// Relative paths to your original uploaded images
import heroImage from './assets/images/fightergripx_hero_1782897694990.jpg'; // Portrait hand clapping flyer
import productImage from './assets/images/fightergripx_product_1782897678031.jpg'; // Square FX fist logo

// Real contact information
const WHATSAPP_NUMBER = "918878652934"; 
const CONTACT_EMAIL = "FighterGripX@gmail.com";

export default function App() {
  // Configurator / Quick Checkout states
  const [selectedPack, setSelectedPack] = useState<'120g' | '300g'>('300g');
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPincode, setCustomerPincode] = useState('');
  const [isOrderSubmitted, setIsOrderSubmitted] = useState(false);

  // Pack Details
  const packs = {
    '120g': {
      name: 'FighterGripX Standard Pack (120g)',
      price: 119,
      weight: '120g',
      tagline: 'Ideal for rock climbers, gymnasts & calisthenics enthusiasts',
      perks: [
        '100% Pure Magnesium Carbonate Grip Powder',
        'Heavy-Duty Moisture Barrier Ziplock Bag',
        'Instant sweat and oil absorption',
        'Easy-carry travel size pouch'
      ]
    },
    '300g': {
      name: 'FighterGripX Pro Athlete Pack (300g)',
      price: 249,
      weight: '300g',
      tagline: 'Best value for competitive powerlifters & daily heavy lifters',
      perks: [
        '100% Pure Magnesium Carbonate Grip Powder',
        'Heavy-Duty Moisture Barrier Ziplock Bag',
        'Super-fine density for ultimate knurling hold',
        'Save 16% per gram compared to Standard Pack'
      ]
    }
  };

  const activePack = packs[selectedPack];
  const totalAmount = activePack.price * quantity;

  // Pre-filled WhatsApp link generator with Selected Product details
  const triggerWhatsAppOrder = (packKey: '120g' | '300g', orderQty: number, addressDetails?: { name: string; addr: string; pin: string }) => {
    const targetPack = packs[packKey];
    const grandTotal = targetPack.price * orderQty;

    let message = `🔥 *FIGHTERGRIPX ORDER REQUEST* 🔥\n\n`;
    message += `Hello FighterGripX! I'd like to place an order for:\n\n`;
    message += `📦 *Product:* 100% Pure Magnesium Carbonate Grip Powder\n`;
    message += `⚖️ *Pouch Size:* ${targetPack.weight === '120g' ? '120g Standard Pouch' : '300g Pro Athlete Pouch'}\n`;
    message += `🔢 *Quantity:* ${orderQty} bag(s)\n`;
    message += `💰 *Price per pouch:* ₹${targetPack.price}\n`;
    message += `🚚 *Shipping:* FREE Shipping Across India\n`;
    message += `💵 *Total Amount:* ₹${grandTotal}\n`;
    message += `💳 *Payment Mode:* Cash on Delivery (COD) / UPI\n\n`;
    message += `📢 *Tagline:* STRONG GRIP. NO SLIP.\n\n`;

    if (addressDetails?.name && addressDetails?.addr && addressDetails?.pin) {
      message += `👤 *Customer Shipping Details:*\n`;
      message += `• *Name:* ${addressDetails.name}\n`;
      message += `• *Address:* ${addressDetails.addr}\n`;
      message += `• *Pincode:* ${addressDetails.pin}\n\n`;
      message += `⚡ _Please share secure UPI details or confirm my Cash on Delivery order to dispatch my package immediately!_`;
    } else {
      message += `📍 _Please ask me for my delivery address to complete my order._`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerAddress.trim() || !customerPincode.trim()) {
      return;
    }
    triggerWhatsAppOrder(selectedPack, quantity, {
      name: customerName,
      addr: customerAddress,
      pin: customerPincode
    });
    setIsOrderSubmitted(true);
    setTimeout(() => {
      setIsOrderSubmitted(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200 antialiased selection:bg-rose-600 selection:text-white" id="fightergripx-landing">
      
      {/* ⚡ Announcement Bar / Ticker (Rogue raw style) */}
      <div className="bg-rose-600 text-white text-[10px] sm:text-xs font-bold py-2.5 px-4 text-center tracking-widest uppercase flex items-center justify-center gap-2 relative z-50 border-b border-rose-700">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-white" />
        <span>PREMIUM GRADE MAGNESIUM CARBONATE • FREE SHIPPING ACROSS INDIA • CASH ON DELIVERY AVAILABLE • STRONG GRIP. NO SLIP.</span>
      </div>

      {/* 📱 Sticky Minimal Premium Header */}
      <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-900/85 px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-display font-black text-2xl tracking-tighter text-white">
              FIGHTERGRIP<span className="text-rose-600 group-hover:text-white transition-colors duration-300">X</span>
            </span>
          </a>

          {/* Minimal Nav menu */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase font-bold tracking-widest text-neutral-400">
            <a href="#hero" className="hover:text-white transition-colors">Home</a>
            <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
            <a href="#product" className="hover:text-white transition-colors">Product Details</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a 
              href="#product" 
              className="bg-rose-600 hover:bg-rose-700 text-white text-[10px] sm:text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded-none flex items-center gap-2 active:scale-95 transition-all shadow-lg shadow-rose-950/40"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>BUY NOW</span>
            </a>
          </div>
        </div>
      </header>

      {/* 🚀 1. Hero Section (Rogue / Gymshark Raw Athletic Aesthetics) */}
      <section id="hero" className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden border-b border-neutral-900">
        
        {/* Cinematic Backdrop Image with Premium Dark Multi-Gradient Overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Elite Athlete Clapping Chalk Dust Cloud" 
            className="w-full h-full object-cover object-center scale-100 filter saturate-[0.8] contrast-[1.1] brightness-[0.22]"
            referrerPolicy="no-referrer"
          />
          {/* Edge shadow fades to pure dark */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/40"></div>
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent"></div>
          
          {/* Crimson ambient glows */}
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-rose-900/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-12 right-10 w-96 h-96 bg-rose-950/15 rounded-full blur-[140px] pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Premium Technical Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900/90 border border-neutral-800 text-rose-500 text-xs font-bold uppercase tracking-widest font-mono">
                <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500/10" />
                <span>Premium Grade Magnesium Carbonate</span>
              </div>

              {/* Bold Athletic Headlines */}
              <div className="space-y-2">
                <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight text-white leading-none uppercase">
                  FIGHTERGRIP<span className="text-rose-600">X</span>
                </h1>
                <div className="text-xl sm:text-2xl md:text-3xl font-black text-neutral-300 tracking-wide uppercase">
                  STRONG GRIP. <span className="text-rose-600">NO SLIP.</span>
                </div>
              </div>

              {/* Genuine Focus Text List */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono text-[11px] sm:text-xs text-rose-500 font-bold tracking-wider uppercase bg-neutral-950/40 p-3 border border-neutral-900 max-w-xl">
                <span>Powerlifting</span>
                <span className="text-neutral-700">•</span>
                <span>CrossFit</span>
                <span className="text-neutral-700">•</span>
                <span>Climbing</span>
                <span className="text-neutral-700">•</span>
                <span>Calisthenics</span>
              </div>

              {/* Uncompromising Core Copy */}
              <p className="text-neutral-400 text-xs sm:text-sm md:text-base max-w-2xl font-light leading-relaxed">
                Engineered for athletes who demand absolute contact security. FighterGripX is 100% pure magnesium carbonate grip powder designed to absorb hand oil, eliminate moisture instantly, and lock you to the barbell, wood, or stone. 
                <span className="text-white font-medium block mt-2">Zero cheap clay, zero synthetic fillers, zero scent additives. Only absolute friction.</span>
              </p>

              {/* ActionCTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                {/* Instant Order CTA */}
                <button
                  onClick={() => {
                    setSelectedPack('300g');
                    triggerWhatsAppOrder('300g', 1);
                  }}
                  className="group bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-widest px-8 py-4.5 rounded-none transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-rose-950/50 active:scale-[0.98]"
                >
                  <MessageSquare className="w-4 h-4 fill-white/20 group-hover:scale-110 transition-transform text-white" />
                  <span>Order on WhatsApp (₹249)</span>
                </button>

                <a 
                  href="#product"
                  className="bg-transparent hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-white font-bold text-xs uppercase tracking-widest px-8 py-4.5 rounded-none transition-all text-center flex items-center justify-center gap-2"
                >
                  <span>Select Pack Size</span>
                  <ArrowRight className="w-4 h-4 text-rose-500" />
                </a>
              </div>

              {/* Clean Genuine Trust Section */}
              <div className="pt-8 border-t border-neutral-900/70 max-w-xl">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Pure Magnesium Carbonate</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Sweat Absorption</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400 text-xs font-medium col-span-2 sm:col-span-1">
                    <Check className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Made For Serious Lifters</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Hero Right Visual Column - Custom Optimized Presentation of Original Flyer */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] aspect-[3/4] bg-neutral-950 border border-neutral-900 p-2.5 shadow-2xl group overflow-hidden">
                {/* Tech styling corner indicators */}
                <div className="absolute top-0 left-0 w-8 h-px bg-rose-600"></div>
                <div className="absolute top-0 left-0 w-px h-8 bg-rose-600"></div>
                <div className="absolute bottom-0 right-0 w-8 h-px bg-rose-600"></div>
                <div className="absolute bottom-0 right-0 w-px h-8 bg-rose-600"></div>

                <div className="relative w-full h-full bg-neutral-950 overflow-hidden">
                  <img 
                    src={heroImage} 
                    alt="FighterGripX Premium Chalk Powder Flyer" 
                    className="w-full h-full object-cover object-center filter contrast-[1.05] saturate-[1.02] brightness-[0.98] group-hover:scale-103 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                  {/* Subtle Premium Label overlay */}
                  <div className="absolute bottom-3 left-3 right-3 bg-neutral-950/95 backdrop-blur-md border border-neutral-800 p-3 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest font-mono">Genuine Product Pouch Image</p>
                      <p className="text-xs font-black text-white uppercase tracking-tight">100% PURE MAGNESIUM CARBONATE</p>
                    </div>
                    <div className="text-[10px] font-mono text-emerald-500 border border-emerald-900/50 bg-emerald-950/20 px-2 py-0.5 uppercase font-bold shrink-0">
                      IN STOCK
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🏋️ 2. Benefits Section (Raw, Technical, High Impact) */}
      <section id="benefits" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-neutral-950 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-500 text-xs font-bold font-mono tracking-widest uppercase">// PERFORMANCE ATTRIBUTES</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mt-1">
              ENGINEERED UNCOMPROMISINGLY
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-2 leading-relaxed">
              Why serious athletes choose FighterGripX. Pure, organic performance with absolutely zero compromises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              {
                title: "100% Pure Formulation",
                desc: "Highest-grade magnesium carbonate with no cheap talc, clay fillers, synthetic scent agents, or heavy-metal chalky additives.",
                icon: ShieldCheck,
                num: "01"
              },
              {
                title: "Maximum Sweat Absorption",
                desc: "Instantly pulls moisture, oils, and perspiration from your palms to establish a perfectly dry tactile environment.",
                icon: Droplet,
                num: "02"
              },
              {
                title: "Ultra-Tactile Better Grip",
                desc: "Greatly increases skin-to-metal and skin-to-wood friction, maximizing hold on barbells, gym rings, and stone.",
                icon: Zap,
                num: "03"
              },
              {
                title: "Optimized for Heavy Lifts",
                desc: "Keeps you safe during high-risk max deadlifts, cleans, snatches, weighted pull-ups, and difficult rock pitches.",
                icon: Flame,
                num: "04"
              },
              {
                title: "Made For Serious Lifters",
                desc: "Calibrated specifically to survive heavy training sessions without requiring constant, wasteful re-chalking.",
                icon: Package,
                num: "05"
              }
            ].map((benefit, i) => (
              <div 
                key={i} 
                className="bg-neutral-900/20 hover:bg-neutral-900/50 border border-neutral-900 hover:border-neutral-850 p-6 flex flex-col justify-between transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="p-2.5 bg-neutral-950 border border-neutral-850 group-hover:border-rose-600/50 transition-colors text-rose-500">
                      <benefit.icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-neutral-600 group-hover:text-rose-600 transition-colors">
                      /{benefit.num}
                    </span>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-base text-white group-hover:text-rose-500 transition-colors uppercase tracking-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-900/60 mt-4 flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">Genuine Attribute</span>
                  <Check className="w-3.5 h-3.5 text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 📦 3. Product & Pricing Section (Interactive & Premium Presentation) */}
      <section id="product" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-neutral-900/10 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-500 text-xs font-bold font-mono tracking-widest uppercase">// SECURE PRODUCT CONSOLE</span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight mt-1">
              SELECT YOUR POUCH
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-2">
              Every package is shipped in our professional, heavy-duty, moisture-locking ziplock barrier pouch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Original Pouch Showcase (Using your original images only) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="sticky top-28 space-y-6 w-full">
                
                {/* Showcase Pouch Image Card */}
                <div className="relative w-full aspect-square bg-neutral-950 border border-neutral-900 p-2.5 overflow-hidden group">
                  <img 
                    src={productImage} 
                    alt="FighterGripX Official Logo and Pouch Presentation" 
                    className="w-full h-full object-cover object-center filter contrast-[1.05] brightness-[0.95] group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-rose-600 text-white font-mono text-[9px] font-bold px-2 py-1 uppercase tracking-widest">
                    100% PURE MAGNESIUM CARBONATE
                  </div>
                  <div className="absolute bottom-4 right-4 bg-neutral-950/90 text-neutral-300 font-mono text-[9px] px-3 py-1.5 uppercase tracking-widest border border-neutral-800">
                    COD AVAILABLE • SHIPPING INCLUDED
                  </div>
                </div>

                {/* genuine feature pills below image */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-neutral-950 border border-neutral-900 p-3 text-center">
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">PROTECTION</span>
                    <span className="text-xs font-bold text-white uppercase">MOISTURE ZIP</span>
                  </div>
                  <div className="bg-neutral-950 border border-neutral-900 p-3 text-center">
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">FILTERS</span>
                    <span className="text-xs font-bold text-white uppercase">ZERO CLAY</span>
                  </div>
                  <div className="bg-neutral-950 border border-neutral-900 p-3 text-center">
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-wider">SHIPPING</span>
                    <span className="text-xs font-bold text-rose-500 uppercase">FREE DELIVERY</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Pricing Cards & Interactive Order Configuration */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* 120g Card */}
                <div className={`border p-6 flex flex-col justify-between transition-all relative ${
                  selectedPack === '120g' 
                    ? 'border-rose-600 bg-rose-950/5 shadow-lg shadow-rose-950/10' 
                    : 'border-neutral-900 hover:border-neutral-850 bg-neutral-950'
                }`}>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display font-bold text-lg text-white uppercase">Standard Pack</h3>
                        <p className="text-[10px] font-mono text-neutral-400">Pouch Weight: 120 Grams</p>
                      </div>
                      <span className="text-[9px] font-mono font-bold bg-neutral-900 border border-neutral-800 text-neutral-400 px-2 py-0.5 uppercase">
                        Intro Size
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-black text-4xl text-white">₹119</span>
                      <span className="text-[10px] text-emerald-500 font-mono font-bold uppercase tracking-wider">Free Shipping Included</span>
                    </div>

                    <p className="text-xs text-neutral-400 font-light leading-relaxed">
                      {packs['120g'].tagline}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-neutral-900">
                      {packs['120g'].perks.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[11px] text-neutral-400">
                          <Check className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-neutral-900/60 space-y-2">
                    <button
                      onClick={() => {
                        setSelectedPack('120g');
                        const el = document.getElementById('checkout-form-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-[10px] uppercase tracking-widest py-3 rounded-none transition-colors border border-neutral-800"
                    >
                      Fill Shipping Details
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPack('120g');
                        triggerWhatsAppOrder('120g', 1);
                      }}
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] uppercase tracking-widest py-3 rounded-none transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-white" />
                      <span>Order on WhatsApp (₹119)</span>
                    </button>
                  </div>
                </div>

                {/* 300g Card */}
                <div className={`border-2 p-6 flex flex-col justify-between transition-all relative ${
                  selectedPack === '300g' 
                    ? 'border-rose-600 bg-rose-950/10 shadow-lg shadow-rose-950/20' 
                    : 'border-neutral-900 hover:border-neutral-850 bg-neutral-950'
                }`}>
                  <div className="absolute top-[-11px] left-1/2 transform -translate-x-1/2 bg-rose-600 text-white text-[9px] font-extrabold uppercase tracking-widest px-3 py-0.5">
                    Best Value • Most Popular
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display font-bold text-lg text-white uppercase">Pro Athlete Pack</h3>
                        <p className="text-[10px] font-mono text-rose-500 font-bold">Pouch Weight: 300 Grams</p>
                      </div>
                      <span className="text-[9px] font-mono font-bold bg-rose-950 border border-rose-900/40 text-rose-500 px-2 py-0.5 uppercase">
                        Save 16%
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display font-black text-4xl text-white">₹249</span>
                      <span className="text-[10px] text-emerald-500 font-mono font-bold uppercase tracking-wider">Free Shipping Included</span>
                    </div>

                    <p className="text-xs text-neutral-300 font-light leading-relaxed">
                      {packs['300g'].tagline}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-neutral-900">
                      {packs['300g'].perks.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[11px] text-neutral-300 font-medium">
                          <Check className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-neutral-900/60 space-y-2">
                    <button
                      onClick={() => {
                        setSelectedPack('300g');
                        const el = document.getElementById('checkout-form-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-neutral-900 hover:bg-neutral-850 text-white font-bold text-[10px] uppercase tracking-widest py-3 rounded-none transition-colors border border-neutral-800"
                    >
                      Fill Shipping Details
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPack('300g');
                        triggerWhatsAppOrder('300g', 1);
                      }}
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] uppercase tracking-widest py-3 rounded-none transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-white" />
                      <span>Order on WhatsApp (₹249)</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Interactive Checkout Custom Configurator (Inline) */}
              <div className="bg-neutral-950 border border-neutral-900 p-6 relative" id="checkout-form-section">
                
                {/* Tech aesthetics corner markings */}
                <div className="absolute top-0 right-0 w-4 h-px bg-rose-600"></div>
                <div className="absolute top-0 right-0 w-px h-4 bg-rose-600"></div>

                <div className="flex justify-between items-center mb-6 border-b border-neutral-900 pb-4">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Dynamic Quick Checkout</h4>
                    <p className="text-[10px] text-neutral-400 font-mono">Format your delivery message instantly for WhatsApp delivery dispatch</p>
                  </div>
                  <Package className="w-5 h-5 text-rose-500" />
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Pack selection */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Choose Pouch Variant</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedPack('120g')}
                          className={`py-2 px-3 text-xs font-bold uppercase tracking-wider border text-center transition-colors ${
                            selectedPack === '120g' ? 'border-rose-600 bg-rose-950/25 text-white' : 'border-neutral-900 bg-neutral-900/40 text-neutral-400 hover:text-white'
                          }`}
                        >
                          120g Standard (₹119)
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedPack('300g')}
                          className={`py-2 px-3 text-xs font-bold uppercase tracking-wider border text-center transition-colors ${
                            selectedPack === '300g' ? 'border-rose-600 bg-rose-950/25 text-white' : 'border-neutral-900 bg-neutral-900/40 text-neutral-400 hover:text-white'
                          }`}
                        >
                          300g Pro (₹249)
                        </button>
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Set Quantity</label>
                      <div className="flex items-center border border-neutral-900 bg-neutral-950">
                        <button
                          type="button"
                          onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                          className="px-4 py-2 text-neutral-500 hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="flex-1 text-center text-xs font-bold text-white">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(prev => prev + 1)}
                          className="px-4 py-2 text-neutral-500 hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-rose-600 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">Complete Shipping Address</label>
                        <input
                          type="text"
                          required
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder="House/Flat No., Street, Landmark, Area"
                          className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-rose-600 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">Pincode</label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={customerPincode}
                          onChange={(e) => setCustomerPincode(e.target.value.replace(/\D/g, ''))}
                          placeholder="e.g. 400001"
                          className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-rose-600 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Summary Breakdown details (No shipping fees ever) */}
                  <div className="bg-neutral-900/40 p-4 border border-neutral-900/80 mt-4 space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-500 font-mono uppercase tracking-wider">Subtotal Amount:</span>
                      <span className="font-bold text-white">₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-500 font-mono uppercase tracking-wider">Shipping & Handling:</span>
                      <span className="text-emerald-500 font-mono font-bold">FREE SHIPPING</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-500 font-mono uppercase tracking-wider">Payment Options:</span>
                      <span className="text-rose-500 font-mono font-bold">Cash on Delivery (COD) / UPI</span>
                    </div>

                    <div className="flex justify-between items-center text-sm pt-2.5 border-t border-neutral-900">
                      <span className="font-bold text-neutral-300">Total Bill Amount:</span>
                      <span className="font-display font-black text-lg text-rose-500">₹{totalAmount}</span>
                    </div>
                  </div>

                  {/* Dynamic Checkout Submit */}
                  <button
                    type="submit"
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-widest py-4 rounded-none transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-rose-950/30"
                  >
                    <MessageSquare className="w-4 h-4 fill-white/10" />
                    <span>Send Order to WhatsApp</span>
                  </button>

                  <AnimatePresence>
                    {isOrderSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="p-3 bg-emerald-950/40 border border-emerald-900 text-emerald-400 text-xs text-center flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>WhatsApp opened successfully! Please hit send in your WhatsApp window to finalize your dispatch details.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </form>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 📞 4. Premium Contact Section (Absolutely Real Info Only) */}
      <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-neutral-950">
        <div className="max-w-4xl mx-auto">
          
          <div className="bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-900 p-8 md:p-12 relative overflow-hidden">
            {/* Minimal Background Grid */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]"></div>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Contact Left details */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span className="text-rose-500 text-xs font-bold font-mono tracking-widest uppercase">// Support Hub</span>
                  <h2 className="font-display font-black text-3xl text-white uppercase tracking-tight mt-1">
                    CONNECT WITH US
                  </h2>
                  <p className="text-xs text-neutral-400 font-light mt-1.5 leading-relaxed">
                    Have questions about elite magnesium carbonate grip powder? Reach out directly via email or our dedicated WhatsApp hotline. 
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2 bg-neutral-950 border border-neutral-850 text-rose-500">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-neutral-500">WhatsApp Hotline</p>
                      <a href={`https://wa.me/918878652934`} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-white hover:text-rose-500 transition-colors">
                        +91 8878652934
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="p-2 bg-neutral-950 border border-neutral-850 text-rose-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-neutral-500">Official Email</p>
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-xs font-bold text-white hover:text-rose-500 transition-colors">
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="p-2 bg-neutral-950 border border-neutral-850 text-rose-500">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-neutral-500">Dispatch Timeline</p>
                      <p className="text-xs font-bold text-white">Orders are processed within 24 hours of confirmation.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Right: Instant Support Panel */}
              <div className="md:col-span-5 bg-neutral-950 border border-neutral-850 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Gym & Club Bulk Rates</h4>
                  <p className="text-[11px] text-neutral-400 font-light leading-relaxed">
                    Own a Powerlifting Club, CrossFit Box, Calisthenics Gym, or Climbing Center? Connect for heavy bulk discounts and regular supply contracts.
                  </p>
                </div>

                <a
                  href={`https://wa.me/918878652934?text=Hi%20FighterGripX!%20I%20own%20a%20gym/club%20and%20I%20want%20to%20discuss%20bulk%20volume%20rates%20for%20the%20Magnesium%20Carbonate%20Grip%20Powder.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-transparent border border-rose-600/40 hover:border-rose-600 text-white font-bold text-[10px] uppercase tracking-widest py-3.5 transition-colors block"
                >
                  Request Bulk Quote
                </a>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 📱 Sticky Mobile Bottom Quick CTA Bar (Highly optimized for smartphone conversions) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-45 bg-neutral-950/95 border-t border-neutral-900 p-3.5 backdrop-blur-md flex items-center justify-between">
        <div>
          <span className="block text-[9px] font-mono uppercase text-neutral-400 font-bold tracking-wider">100% PURE CHALK</span>
          <span className="text-sm font-black text-white">₹119 — ₹249 <span className="text-[10px] text-emerald-500 font-normal font-mono uppercase ml-1">FREE SHIPPING</span></span>
        </div>
        <button
          onClick={() => {
            const el = document.getElementById('checkout-form-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-rose-600 hover:bg-rose-750 text-white font-bold text-[10px] uppercase tracking-widest px-5 py-3 flex items-center gap-1.5 shadow-lg active:scale-95 transition-all"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>ORDER NOW</span>
        </button>
      </div>

      {/* 🚪 Premium Footer */}
      <footer className="bg-neutral-950 border-t border-neutral-900 py-12 px-4 md:px-8 text-center text-neutral-500 text-xs font-light pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="font-display font-black text-xl tracking-tighter text-white">
            FIGHTERGRIP<span className="text-rose-600">X</span>
          </div>
          <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
            STRONG GRIP. NO SLIP.
          </div>
          <p className="max-w-md mx-auto text-[11px] leading-relaxed">
            FighterGripX™ is a premium athletic grip brand registered in India. All packaging and magnesium carbonate distribution processes adhere to strict quality regulations.
          </p>
          <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-wider font-mono">
            <span>© 2026 FighterGripX. All Rights Reserved.</span>
            <div className="flex gap-6">
              <a href="#hero" className="hover:text-white transition-colors">Back to top</a>
              <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
              <a href="#product" className="hover:text-white transition-colors">Store</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
