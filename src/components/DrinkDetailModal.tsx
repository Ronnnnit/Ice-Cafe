import { useState, useMemo } from 'react';
import { DrinkItem, DrinkCustomization } from '../types';
import { X, Check, Flame, Pocket, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DrinkDetailModalProps {
  drink: DrinkItem;
  isOpen: boolean;
  onClose: () => void;
  onAddToGlass: (customObj: {
    drink: DrinkItem;
    customization: DrinkCustomization;
    finalPrice: number;
    finalCalories: number;
    finalCaffeine: number;
  }) => void;
}

export default function DrinkDetailModal({ drink, isOpen, onClose, onAddToGlass }: DrinkDetailModalProps) {
  const [iceLevel, setIceLevel] = useState<DrinkCustomization['iceLevel']>('Normal');
  const [sweetness, setSweetness] = useState<DrinkCustomization['sweetness']>('Standard');
  const [milkProfile, setMilkProfile] = useState<DrinkCustomization['milkProfile']>('Standard Whole Milk');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);

  // Fixed toppings dictionary for calculation
  const TOPPING_OPTIONS = useMemo(() => [
    { name: 'Whipped Cloud Swirl', price: 0.75, calories: 85, caffeine: 0 },
    { name: 'Organic Caramel Drizzle', price: 0.50, calories: 40, caffeine: 0 },
    { name: 'Double Espresso Charge', price: 1.50, calories: 8, caffeine: 90 },
    { name: 'Dutch Cocoa Flakes', price: 0.60, calories: 30, caffeine: 2 },
    { name: 'Fresh Mint Leaf Crown', price: 0.25, calories: 0, caffeine: 0 }
  ], []);

  // Compute final price and nutritional details
  const finalPrice = useMemo(() => {
    let base = drink.price;
    // Premium milk profile upcharge
    if (milkProfile === 'Oat Milk' || milkProfile === 'Almond Cream') {
      base += 0.80;
    } else if (milkProfile === 'Hokkaido Soy') {
      base += 0.95;
    }
    // Toppings pricing
    selectedToppings.forEach((toppingName) => {
      const topObj = TOPPING_OPTIONS.find(t => t.name === toppingName);
      if (topObj) base += topObj.price;
    });
    return parseFloat(base.toFixed(2));
  }, [drink.price, milkProfile, selectedToppings, TOPPING_OPTIONS]);

  const finalCalories = useMemo(() => {
    let baseCal = drink.nutritional.calories;
    // Sweetness profile modifications
    if (sweetness === 'Untouched') baseCal -= 60;
    else if (sweetness === 'Half Sweet') baseCal -= 30;
    else if (sweetness === 'Sweet Rush') baseCal += 40;

    // Milk profile calories
    if (milkProfile === 'Oat Milk') baseCal -= 40;
    else if (milkProfile === 'Almond Cream') baseCal -= 80;
    else if (milkProfile === 'Hokkaido Soy') baseCal -= 20;

    // Toppings calories
    selectedToppings.forEach((toppingName) => {
      const topObj = TOPPING_OPTIONS.find(t => t.name === toppingName);
      if (topObj) baseCal += topObj.calories;
    });

    return Math.max(10, baseCal);
  }, [drink.nutritional.calories, sweetness, milkProfile, selectedToppings, TOPPING_OPTIONS]);

  const finalCaffeine = useMemo(() => {
    let baseCaf = drink.nutritional.caffeine;
    // Toppings caffeine additions
    selectedToppings.forEach((toppingName) => {
      const topObj = TOPPING_OPTIONS.find(t => t.name === toppingName);
      if (topObj) baseCaf += topObj.caffeine;
    });
    return baseCaf;
  }, [drink.nutritional.caffeine, selectedToppings, TOPPING_OPTIONS]);

  const handleToppingToggle = (name: string) => {
    setSelectedToppings(prev => 
      prev.includes(name) ? prev.filter(t => t !== name) : [...prev, name]
    );
  };

  const handleAddSubmit = () => {
    onAddToGlass({
      drink,
      customization: {
        iceLevel,
        sweetness,
        milkProfile,
        extraToppings: selectedToppings
      },
      finalPrice,
      finalCalories,
      finalCaffeine
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden glass-panel-heavy rounded-2xl shadow-2xl flex flex-col md:flex-row z-10"
          >
            {/* Left side: Premium Image & Quick Info */}
            <div className="w-full md:w-5/12 bg-black relative flex flex-col justify-end p-6 min-h-[250px] md:min-h-full">
              <img 
                src={drink.image} 
                alt={drink.name}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />

              {/* Tag overlay */}
              <div className="absolute top-4 left-4 z-10 bg-primary-light/90 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                {drink.tag}
              </div>

              {/* Description */}
              <div className="relative z-10 text-white space-y-2">
                <span className="text-[11px] font-semibold text-cyan-glow uppercase tracking-wider block">
                  {drink.category} Selection
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight">
                  {drink.name}
                </h3>
                <p className="text-white/80 text-xs font-light leading-relaxed">
                  {drink.description}
                </p>

                {/* Micro metrics */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/20 text-center">
                  <div className="bg-white/10 rounded-lg p-2 backdrop-blur-md">
                    <span className="text-[9px] text-white/60 uppercase block">Calories</span>
                    <span className="text-sm font-bold text-white flex items-center justify-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                      {finalCalories}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2 backdrop-blur-md">
                    <span className="text-[9px] text-white/60 uppercase block">Caffeine</span>
                    <span className="text-sm font-bold text-white">
                      {finalCaffeine}<span className="text-[9px] font-normal text-white/60">mg</span>
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2 backdrop-blur-md">
                    <span className="text-[9px] text-white/60 uppercase block">Base sugar</span>
                    <span className="text-sm font-bold text-white">
                      {drink.nutritional.sugar}<span className="text-[9px] font-normal text-white/60">g</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Options Customizer Form */}
            <div className="w-full md:w-7/12 p-6 overflow-y-auto max-h-[50vh] md:max-h-[85vh] flex flex-col justify-between custom-scroll bg-white/70 dark:bg-frost-dark/80">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-frost-slate hover:text-primary dark:hover:text-cyan-glow transition-colors bg-white/50 dark:bg-zinc-800/50 p-1.5 rounded-full z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div>
                  <h4 className="font-display font-medium text-lg text-frost-dark dark:text-white border-b border-zinc-200 dark:border-zinc-700/80 pb-2 mb-4">
                    Sub-Zero Customizer
                  </h4>
                  
                  {/* Ice level */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-frost-slate uppercase tracking-wider block">
                      Condensation & Ice Core
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['None', 'Light', 'Normal', 'Extra Cold'] as const).map((level) => (
                        <button
                          key={level}
                          onClick={() => setIceLevel(level)}
                          className={`text-xs py-2 px-1 text-center rounded-xl transition-all border font-medium ${
                            iceLevel === level
                              ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                              : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-frost-dark dark:text-zinc-300 hover:border-primary/50'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sweetness */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-frost-slate uppercase tracking-wider block">
                    Nectar Sweetness
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['Untouched', 'Half Sweet', 'Standard', 'Sweet Rush'] as const).map((sweet) => (
                      <button
                        key={sweet}
                        onClick={() => setSweetness(sweet)}
                        className={`text-xs py-2 px-1 text-center rounded-xl transition-all border font-medium ${
                          sweetness === sweet
                            ? 'bg-cyan-glow border-cyan-glow text-white shadow-md shadow-cyan-glow/20'
                            : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-frost-dark dark:text-zinc-300 hover:border-cyan-glow/50'
                        }`}
                      >
                        {sweet === 'Untouched' ? 'No Sugar' : sweet}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Milk Profile */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-frost-slate uppercase tracking-wider block">
                    Cream & Milk Profile
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Standard Whole Milk', 'Oat Milk', 'Almond Cream', 'Hokkaido Soy'] as const).map((milk) => (
                      <button
                        key={milk}
                        onClick={() => setMilkProfile(milk)}
                        className={`text-xs py-2.5 px-3 text-left rounded-xl transition-all border font-medium flex justify-between items-center ${
                          milkProfile === milk
                            ? 'bg-zinc-100 dark:bg-zinc-700 border-primary text-primary dark:text-cyan-glow'
                            : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-frost-dark dark:text-zinc-300 hover:border-primary/30'
                        }`}
                      >
                        <span>{milk}</span>
                        {milkProfile === milk ? (
                          <Check className="w-4 h-4 text-primary dark:text-cyan-glow" />
                        ) : (
                          <span className="text-[10px] text-frost-slate">
                            {['Oat Milk', 'Almond Cream'].includes(milk) ? '+$0.80' : milk === 'Hokkaido Soy' ? '+$0.95' : 'Free'}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Extra Toppings */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-frost-slate uppercase tracking-wider block">
                    Luxury Frost Toppings
                  </label>
                  <div className="space-y-2">
                    {TOPPING_OPTIONS.map((topping) => {
                      const isSelected = selectedToppings.includes(topping.name);
                      return (
                        <div
                          key={topping.name}
                          onClick={() => handleToppingToggle(topping.name)}
                          className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                            isSelected 
                              ? 'bg-primary-light/10 border-primary-light/50 text-frost-dark dark:text-white font-medium'
                              : 'bg-white/60 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700/80 text-frost-slate hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                              isSelected ? 'bg-primary-light border-primary-light text-white' : 'border-zinc-300'
                            }`}>
                              {isSelected && <Check className="w-3 h-3" />}
                            </div>
                            <span className="text-xs">{topping.name}</span>
                          </div>
                          <div className="text-right flex items-center gap-3">
                            <span className="text-[10px] text-orange-400">
                              {topping.calories > 0 ? `+${topping.calories} kcal` : ''}
                            </span>
                            <span className="text-xs font-bold text-frost-dark dark:text-zinc-200">
                              +${topping.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom bar: Price & Add to Glass */}
              <div className="mt-8 pt-4 border-t border-zinc-200 dark:border-zinc-700/80 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-frost-slate uppercase font-medium block">Custom Price</span>
                  <div className="text-2xl font-bold font-display text-primary dark:text-cyan-glow">
                    ${finalPrice.toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={handleAddSubmit}
                  className="bg-primary hover:bg-primary-light text-white font-semibold text-sm px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 active:scale-95 shadow-lg shadow-primary/20"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Glass
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
