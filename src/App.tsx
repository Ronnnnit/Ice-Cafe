import { useState, useEffect } from 'react';
import { 
  Coffee, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  ChevronRight, 
  Search, 
  Sparkles, 
  Sun, 
  Moon, 
  ShoppingBag, 
  Star, 
  Smile, 
  BookmarkCheck, 
  Info,
  Layers,
  Award,
  Compass,
  ArrowRight,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DrinkItem, DrinkCustomization } from './types';
import { MENU_DRINKS, VIBE_IMAGES, COMMUNITY_REVIEWS } from './data';
import DrinkDetailModal from './components/DrinkDetailModal';
import MyChilledGlass from './components/MyChilledGlass';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [selectedCategory, setSelectedCategory] = useState<'iced' | 'milkshakes' | 'mocktails'>('iced');
  
  // Modal / Cart drawers states
  const [selectedDrink, setSelectedDrink] = useState<DrinkItem | null>(null);
  const [isGlassOpen, setIsGlassOpen] = useState(false);
  const [chilledGlassItems, setChilledGlassItems] = useState<Array<{
    drink: DrinkItem;
    customization: DrinkCustomization;
    finalPrice: number;
    finalCalories: number;
    finalCaffeine: number;
  }>>([]);

  // Lightbox view state for gallery
  const [lightboxImage, setLightboxImage] = useState<typeof VIBE_IMAGES[0] | null>(null);

  // Sync index.html root theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleAddToChilledGlass = (customObj: typeof chilledGlassItems[0]) => {
    setChilledGlassItems(prev => [...prev, customObj]);
  };

  const filteredDrinks = MENU_DRINKS.filter(d => d.category === selectedCategory);

  return (
    <div className="min-h-screen bg-frost-bg text-frost-dark dark:bg-frost-dark dark:text-frost-bg transition-colors duration-500 font-sans">
      
      {/* Dynamic Sub-zero Floating Header Nav */}
      <nav className="fixed top-0 w-full z-40 bg-white/70 dark:bg-frost-dark/70 backdrop-blur-xl border-b border-zinc-200/50 dark:border-white/5 transition-all duration-300 py-3">
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Logo matching raw design base64 properties */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-cyan-glow flex items-center justify-center glow-azure">
              <Coffee className="w-4.5 h-4.5 text-white stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base leading-none text-primary dark:text-white uppercase tracking-wider text-stroke-ice">
                Ice Cafe
              </span>
              <span className="text-[9px] text-[#0ea5e9] tracking-widest font-mono uppercase font-bold">
                sub-zero brew
              </span>
            </div>
          </a>

          {/* Nav List */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-xs uppercase font-semibold tracking-wider hover:text-primary dark:hover:text-cyan-glow transition-colors">
              The Menu
            </a>
            <a href="#about" className="text-xs uppercase font-semibold tracking-wider hover:text-primary dark:hover:text-cyan-glow transition-colors">
              Our Story
            </a>
            <a href="#location" className="text-xs uppercase font-semibold tracking-wider hover:text-primary dark:hover:text-cyan-glow transition-colors">
              Locations
            </a>
          </div>

          {/* Tools Suite (Cart & Theme) */}
          <div className="flex items-center gap-4">
            {/* Theme switcher */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700/80 text-frost-slate dark:text-zinc-200 transition-colors cursor-pointer"
              title="Toggle aesthetic tone"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* My Glass Cart Button with animated count badges */}
            <button
              onClick={() => setIsGlassOpen(true)}
              className="relative p-2 rounded-xl bg-primary/10 hover:bg-primary-light/10 text-primary dark:text-cyan-glow transition-all duration-300 flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold font-mono">
                {chilledGlassItems.length}
              </span>
              {chilledGlassItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-orange-400 glow-azure animate-ping" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Banner Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Slow Zoom Backdrop */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-neutral-950/40 dark:bg-black/60 z-10" />
          <img 
            alt="Glacial Luxury Cafe View" 
            className="w-full h-full object-cover animate-slow-zoom" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3R-FfwC3bqMsd4au1cnmRzAGbj1asLtxVaUfwvfy9orZdwzpAC8snWFMqBQj2Koqv6BfjvlSmkEWE-MhSI38o-Hwo6yeKu5xqDgh5qeZu07aFpOnyCFF_sbmaEzi7prBrbujpXdW4YLWIJUaJuv0KlvwFKdZsL-425IBsMfCfORbdk_CXIc-SlZYfOlMYbGzsnSw2yk7JX1fRbzOaLasejGalgvmNhN35U1cEe5sKaiBfMxSF_DfmkSvC1rB54DvgqUeKxnDlxrU"
          />
        </div>

        {/* Content Overlay */}
        <div className="relative z-20 text-center px-6 max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-xs font-bold text-primary-light uppercase tracking-widest block font-mono">
              ★ Sub-Zero Brewing Pioneers ★
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight select-none">
              Experience the Coolest <br />Coffee in Town
            </h1>
            <p className="text-sm sm:text-lg text-white/95 font-light leading-relaxed max-w-xl mx-auto">
              Welcome to the future of frozen hospitality. Ethically sourced beans slow-extracted over glacial ice sheets to deliver pristine aroma, sans the standard acidity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <a 
              href="#menu" 
              className="w-full sm:w-auto bg-primary-light hover:bg-cyan-glow text-white font-bold px-8 py-3.5 rounded-full hover:scale-105 transition-all duration-300 shadow-xl shadow-primary-light/10 text-sm tracking-wider uppercase text-center"
            >
              Explore Menu
            </a>
          </motion.div>
        </div>

        {/* Animated bounce scroll down indicator pointer */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce hidden md:block">
          <div className="w-6 h-10 rounded-full border-2 border-white/60 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Frozen Philosophy Section */}
      <section id="about" className="py-24 px-4 sm:px-8 bg-zinc-50 dark:bg-zinc-950 transition-colors">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold text-[#0ea5e9] tracking-widest block font-mono">Our Heritage</span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-frost-dark dark:text-white leading-tight">
              Our Frozen Philosophy
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-cyan-glow mx-auto rounded-full" />
            <p className="text-xs text-frost-slate pt-2 font-light">
              We replace standard high-heat caffeine extraction models with chilled cryo-distillation methods designed to lock in subtle bean florals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm group hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Compass className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg text-frost-dark dark:text-white mb-3">
                Ultimate Chill
              </h3>
              <p className="text-xs text-frost-slate leading-relaxed font-light">
                We master the intricate chemistry of sub-zero ice brewing, ensuring beans maintain their dynamic, multi-layered profiles without sour accents.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm group hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-[#00abbb]/10 flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-[#00abbb]" />
              </div>
              <h3 className="font-display font-semibold text-lg text-frost-dark dark:text-white mb-3">
                Sustainably Sourced
              </h3>
              <p className="text-xs text-frost-slate leading-relaxed font-light">
                Each single-origin coffee bean is ethically harvested from organic, high-altitude micro-lots that protect rainforest biodiversity.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm group hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-primary-light/10 flex items-center justify-center mb-6">
                <Layers className="w-7 h-7 text-primary-light" />
              </div>
              <h3 className="font-display font-semibold text-lg text-frost-dark dark:text-white mb-3">
                Crafted Layers
              </h3>
              <p className="text-xs text-frost-slate leading-relaxed font-light">
                From slow nitrogen-infused block drippers to premium hand-distilled botanicals, we compose visuals with gorgeous photographic precision.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* The Ice Collection Menu Section */}
      <section id="menu" className="py-24 px-4 sm:px-8 bg-white dark:bg-[#101213] transition-colors">
        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* Header Layout */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-primary-light tracking-widest block font-mono">
                Artisanal Menu
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ice-gradient">
                The Ice Collection
              </h2>
              <p className="text-xs text-frost-slate font-light">
                Chilled selections for the sensory sophisticated. Customize sweetness, ice cores, and premium foams inside.
              </p>
            </div>

            {/* Filter Toggle Pill Slider */}
            <div className="flex bg-zinc-100 dark:bg-zinc-850 p-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 self-start md:self-auto select-none font-mono">
              {(['iced', 'milkshakes', 'mocktails'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase font-semibold px-5 py-2.5 rounded-full transition-all tracking-wider cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-primary text-white shadow-md'
                      : 'text-frost-slate hover:text-frost-dark'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredDrinks.map((drink) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={drink.id}
                  onClick={() => setSelectedDrink(drink)}
                  className="group bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-primary-light/30 transition-all duration-500 flex flex-col justify-between cursor-pointer"
                >
                  {/* Card Image Area */}
                  <div className="aspect-[4/5] overflow-hidden relative bg-zinc-100">
                    <img 
                      src={drink.image} 
                      alt={drink.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    
                    {/* Dark gradient mapping to make sure overlays read nicely */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Tag label */}
                    <span className="absolute top-4 left-4 inline-block px-3.5 py-1 rounded-full bg-cyan-glow/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest leading-none">
                      {drink.tag}
                    </span>

                    {/* Price and Title overlay matching exactly screenshots overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-1">
                      <div className="flex justify-between items-baseline gap-2">
                        <h3 className="font-display font-semibold text-lg md:text-xl truncate text-white leading-tight">
                          {drink.name}
                        </h3>
                        <span className="text-base font-bold text-primary-light font-mono shrink-0">
                          ${drink.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-white/70 text-xs font-light line-clamp-2 leading-relaxed">
                        {drink.description}
                      </p>
                    </div>
                  </div>

                  {/* Expand customization action bar */}
                  <div className="px-6 py-3 bg-zinc-100/50 dark:bg-zinc-950/40 border-t border-zinc-100 dark:border-zinc-850 flex items-center justify-between text-[11px] text-[#0ea5e9] group-hover:text-primary transition-colors font-medium">
                    <span>View Details & Customization</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>



      {/* Capturing the Vibe Gallery Section conforming to screenshot layout images */}
      <section className="py-24 px-4 sm:px-8 bg-zinc-50 dark:bg-zinc-950 transition-colors">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="text-center max-w-lg mx-auto space-y-1">
            <span className="text-xs uppercase font-bold text-[#0ea5e9] tracking-widest block font-mono">
              Visual Anthology
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-frost-dark dark:text-white">
              Capturing the Vibe
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-primary to-cyan-glow mx-auto rounded-full" />
            <p className="text-xs text-frost-slate pt-2 font-light">
              Tap any atmosphere capture card below to review visual prompts and inspiration details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VIBE_IMAGES.map((img, i) => (
              <div
                onClick={() => setLightboxImage(img)}
                key={i}
                className="group relative h-72 rounded-2xl overflow-hidden glass-panel-heavy border-zinc-200 dark:border-zinc-800 shadow-sm cursor-pointer hover:shadow-2xl hover:border-primary-light/50 hover:scale-[1.02] transition-all duration-500"
              >
                <img 
                  src={img.url} 
                  alt={img.caption} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Visual shade overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* Info Overlay bottom */}
                <div className="absolute bottom-0 inset-x-0 p-5 space-y-1.5 text-white">
                  <span className="text-[9px] bg-white/20 text-white px-2 py-0.5 rounded-full font-mono uppercase font-bold tracking-wider">
                    {img.tag}
                  </span>
                  <p className="text-[10px] text-white/80 line-clamp-2 leading-relaxed font-light">
                    {img.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Testimonials section matching screenshot text prompts */}
      <section className="py-24 px-4 sm:px-8 bg-white dark:bg-[#101213] transition-colors relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel heading */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs uppercase font-bold text-primary-light tracking-widest block font-mono">Reviews</span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-ice-gradient leading-tight">
              What Our Chilled <br />Community Says
            </h2>
            <p className="text-xs text-frost-slate font-light leading-relaxed">
              Read real stories from trendsetters who keep things cool in the crystal district.
            </p>
          </div>

          {/* Right list of cards reviews */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMUNITY_REVIEWS.map((rev) => (
              <div 
                key={rev.id}
                className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-5 relative group"
              >
                <div className="space-y-3">
                  {/* Star layout matching screenshot */}
                  <div className="flex gap-1">
                    {[...Array(rev.stars)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 text-cyan-glow fill-cyan-glow" />
                    ))}
                  </div>

                  <p className="text-xs text-frost-dark dark:text-zinc-200 italic leading-relaxed font-light">
                    "{rev.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-zinc-200/50 dark:border-zinc-800">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${rev.avatarColor}`}>
                    {rev.name[0]}
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-frost-dark dark:text-zinc-200 leading-none">
                      {rev.name}
                    </h5>
                    <span className="text-[9px] text-frost-slate uppercase tracking-wider block pt-0.5">
                      {rev.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Locations & Booking Reservations Seating Schedulers conforming to screenshot */}
      <section id="location" className="py-24 px-4 sm:px-8 bg-zinc-50 dark:bg-zinc-950 transition-colors">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center max-w-lg mx-auto space-y-2">
            <span className="text-xs uppercase font-bold text-[#0ea5e9] tracking-widest block font-mono">Locations</span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-frost-dark dark:text-white">
              Visit the Flagship Frost
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-cyan-glow mx-auto rounded-full" />
            <p className="text-xs text-frost-slate pt-2 font-light">
              Walk into our crystal sanctuary in the Crystal District and experience our premium sub-zero cold siphons.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Blueprint visual card exactly mirroring screenshots */}
            <div className="lg:col-span-5 h-[340px] lg:h-auto rounded-3xl overflow-hidden relative shadow-xl min-h-[300px]">
              <img 
                alt="Flagship Interior Blueprints" 
                className="w-full h-full object-cover opacity-90"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM_sUJcI1wkpF2FfwDZOdbJrsesbPgcRzVt9AmstHOZ9XKgN7tPxUPAY8ZcE6aTSIs8eUR4bGPWfvg4ql81IaPGNq1rIlU-LdMhGjju2nCAt_EkKJ9ju36DVz_gtIU3lo95kBkwMDuxVHJ45Wlahw8SfLg_il-1fOzHrg92dAbTgYlizA0mbc-D5vHKwIIKaaBdJlPCxo3hKzS5UyzNcjFLkNf4bu_w6wErDSDqBOvEU3X2nK8J76PFYPZftsjKSHNu64DemcrVLE"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />

              {/* Bottom tag block overlay info matching screenshot exactly */}
              <div className="absolute bottom-6 left-6 right-6 glass-panel p-5 rounded-2xl border-white/40">
                <h4 className="font-display font-semibold text-base text-frost-dark dark:text-white leading-tight">
                  The Glass Flagship
                </h4>
                <p className="text-[11px] text-frost-slate font-light pt-0.5">
                  123 Glacial Ave, Crystal District Main Siphon
                </p>
              </div>
            </div>

            {/* Right Quick details columns list */}
            <div className="lg:col-span-7 flex flex-col justify-between spacing-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* Detail 1 */}
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4.5 rounded-2xl flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-frost-dark dark:text-white uppercase tracking-wider">
                      Opening Hours
                    </h5>
                    <p className="text-xs text-frost-slate font-light pt-1">
                      Mon - Sun <br />07:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>

                {/* Detail 2 */}
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-805 p-4.5 rounded-2xl flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-frost-dark dark:text-white uppercase tracking-wider">
                      Contact Frost
                    </h5>
                    <p className="text-xs text-frost-slate font-light pt-1">
                      +1 (555) 0123-COOL <br />Siphon Desk #7
                    </p>
                  </div>
                </div>

                {/* Detail 3 */}
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-805 p-4.5 rounded-2xl flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-frost-dark dark:text-white uppercase tracking-wider">
                      Main Email
                    </h5>
                    <p className="text-xs text-frost-slate font-light pt-1">
                      hello@icecafe.premium <br />careers@icecafe
                    </p>
                  </div>
                </div>

              </div>

              {/* Newsletter loop form exactly mirrored screenshot */}
              <div className="bg-white/40 dark:bg-zinc-900/40 border border-white/20 dark:border-white/5 backdrop-blur-md rounded-2xl p-6 mt-8 grow flex flex-col justify-center">
                <h4 className="font-display font-medium text-sm text-frost-dark dark:text-white uppercase tracking-wider mb-2">
                  Stay in the Loop
                </h4>
                <p className="text-[11px] text-frost-slate mb-4 font-light leading-relaxed">
                  Join our weekly VIP loop. Get cryo-recipe leaks, exclusive invitation slates, and premium barista updates directly.
                </p>
                <form 
                  onSubmit={(e) => { e.preventDefault(); alert('Stay cool! You have been successfully slated into our dynamic weekly loop.'); }}
                  className="flex gap-2"
                >
                  <input 
                    type="email" 
                    required
                    placeholder="Enter email address"
                    aria-label="Enter email address"
                    className="flex-grow bg-white/70 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/80 rounded-full px-5 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-frost-dark dark:text-white"
                  />
                  <button 
                    type="submit" 
                    className="p-2.5 bg-primary bg-primary hover:bg-primary-light text-white rounded-full transition-transform active:scale-95"
                    title="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>

          </div>



        </div>
      </section>

      {/* Footer conforming to specified HTML footer specs with structured explore items */}
      <footer className="bg-white dark:bg-[#0c0d0e] border-t border-zinc-200 dark:border-zinc-800 relative z-10 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-zinc-200 dark:border-zinc-800">
            
            {/* Ice cafe footer summary */}
            <div className="md:col-span-4 space-y-4">
              <a href="#" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                  <Coffee className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-display font-bold text-base text-frost-dark dark:text-white uppercase tracking-wider text-stroke-ice">
                  Ice Cafe
                </span>
              </a>
              <p className="text-xs text-frost-slate font-light leading-relaxed">
                Crafting the future of frozen hospitality, one curated sip at a time. Designed with pristine minimalist geometries and Instagram-worthy precision.
              </p>
            </div>

            {/* Middle links explore columns exactly conforming to specs */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
              
              <div className="space-y-4">
                <h4 className="text-[11px] font-bold text-primary dark:text-white uppercase tracking-wider">
                  Explore
                </h4>
                <ul className="space-y-2 text-xs text-frost-slate">
                  <li><a href="#menu" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Menu Options</a></li>
                  <li><a href="#location" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Locations</a></li>
                  <li><a href="#about" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Philosophy</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-[11px] font-bold text-primary dark:text-white uppercase tracking-wider">
                  Company
                </h4>
                <ul className="space-y-2 text-xs text-frost-slate">
                  <li><a href="#about" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Our Story</a></li>
                  <li><a href="#about" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Sustainability</a></li>
                  <li><a href="#location" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Ice Careers</a></li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-[11px] font-bold text-primary dark:text-white uppercase tracking-wider">
                  Follow
                </h4>
                <ul className="space-y-2 text-xs text-frost-slate">
                  <li><a href="#" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">TikTok Feed</a></li>
                  <li><a href="#" className="hover:text-primary dark:hover:text-cyan-glow transition-colors">Vibe Reels</a></li>
                </ul>
              </div>

            </div>

          </div>

          {/* Sub footer privacy disclaimer */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-frost-slate font-light">
            <p>© 2026 Ice Cafe. Crafted for the chillingly sophisticated.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Lightbox dialog modal for atmospheres */}
      <AnimatePresence>
        {lightboxImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-3xl w-full bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 bg-black/40 text-white rounded-full p-2 hover:bg-black/60 transition-colors z-20"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-[4/3] w-full bg-black relative">
                <img 
                  src={lightboxImage.url} 
                  alt={lightboxImage.caption} 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div className="p-6 bg-zinc-900 text-white space-y-1">
                <span className="text-[10px] text-[#0ea5e9] font-mono font-bold uppercase tracking-widest block">
                  {lightboxImage.tag} capture
                </span>
                <p className="text-sm text-zinc-200 font-light leading-relaxed">
                  {lightboxImage.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Drink Detail Modal customizer */}
      {selectedDrink && (
        <DrinkDetailModal
          drink={selectedDrink}
          isOpen={!!selectedDrink}
          onClose={() => setSelectedDrink(null)}
          onAddToGlass={handleAddToChilledGlass}
        />
      )}

      {/* My Chilled Glass Cart Drawer Panel */}
      <MyChilledGlass
        isOpen={isGlassOpen}
        onClose={() => setIsGlassOpen(false)}
        items={chilledGlassItems}
        onRemoveItem={(idx) => setChilledGlassItems(prev => prev.filter((_, i) => i !== idx))}
        onClearGlass={() => setChilledGlassItems([])}
      />

    </div>
  );
}
