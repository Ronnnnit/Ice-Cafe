import { DrinkItem, DrinkCustomization } from '../types';
import { X, Sparkles, Flame, Droplet, Trash2, Send, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MyChilledGlassProps {
  isOpen: boolean;
  onClose: () => void;
  items: Array<{
    drink: DrinkItem;
    customization: DrinkCustomization;
    finalPrice: number;
    finalCalories: number;
    finalCaffeine: number;
  }>;
  onRemoveItem: (index: number) => void;
  onClearGlass: () => void;
}

export default function MyChilledGlass({ isOpen, onClose, items, onRemoveItem, onClearGlass }: MyChilledGlassProps) {
  const totalPrice = items.reduce((sum, item) => sum + item.finalPrice, 0);
  const totalCalories = items.reduce((sum, item) => sum + item.finalCalories, 0);
  const totalCaffeine = items.reduce((sum, item) => sum + item.finalCaffeine, 0);

  const handleOrderSubmit = () => {
    alert(`⚡ Sub-Zero order of ${items.length} premium drinks submitted to the bar! Total: $${totalPrice.toFixed(2)}. Prepare to stay cool!`);
    onClearGlass();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Slider Shell */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md glass-panel-heavy shadow-2xl flex flex-col h-full bg-white/95 dark:bg-zinc-950/95"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-primary/10 rounded-xl">
                    <ShoppingBag className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-frost-dark dark:text-white leading-tight">My Chilled Glass</h3>
                    <span className="text-xs text-frost-slate block font-light">{items.length} custom-crafted sips</span>
                  </div>
                </div>

                <button 
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-frost-slate hover:bg-zinc-100 dark:hover:bg-zinc-805 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scroll">
                {items.length === 0 ? (
                  <div className="text-center py-20 text-frost-slate space-y-3">
                    <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center mx-auto opacity-70">
                      <Sparkles className="w-6 h-6 text-primary-light" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-medium text-frost-dark dark:text-zinc-200 text-sm">Glass is Dry</h4>
                      <p className="text-xs font-light max-w-[240px] mx-auto leading-relaxed">Customize your drinks in "The Ice Collection" above to watch your personal creations populate here.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item, idx) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        key={idx}
                        className="bg-white/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 flex justify-between gap-3 relative group"
                      >
                        {/* Drink Thumb */}
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 relative bg-zinc-100">
                          <img src={item.drink.image} alt={item.drink.name} className="w-full h-full object-cover" />
                        </div>

                        {/* Middle Info */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display font-bold text-xs text-frost-dark dark:text-white truncate">
                              {item.drink.name}
                            </h4>
                            <span className="text-xs font-bold text-primary dark:text-cyan-glow">
                              ${item.finalPrice.toFixed(2)}
                            </span>
                          </div>
                          <p className="text-[10px] text-zinc-400 font-light line-clamp-1 block">
                            {item.customization.milkProfile} • {item.customization.iceLevel} Ice • {item.customization.sweetness}
                          </p>
                          {item.customization.extraToppings.length > 0 && (
                            <p className="text-[9px] text-[#0ea5e9] font-medium truncate block">
                              + {item.customization.extraToppings.join(', ')}
                            </p>
                          )}

                          {/* Quick calorie check */}
                          <div className="flex items-center gap-2 pt-1 text-[9px] text-[#888]">
                            <span className="flex items-center gap-0.5">
                              <Flame className="w-3 h-3 text-orange-400" />
                              {item.finalCalories} kcal
                            </span>
                            <span>•</span>
                            <span>{item.finalCaffeine}mg caffeine</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col justify-between items-end shrink-0">
                          <button
                            onClick={() => onRemoveItem(idx)}
                            className="p-1 rounded-md text-frost-slate hover:text-red-500 hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors pointer-events-auto cursor-pointer"
                            title="Melt / Clear sip"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer pricing totals */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 space-y-4">
                  {/* Calorie offset */}
                  <div className="grid grid-cols-2 gap-3 text-center border-b border-zinc-200 dark:border-zinc-800 pb-3">
                    <div>
                      <span className="text-[10px] text-frost-slate uppercase block leading-none mb-1">Total Caloric Load</span>
                      <span className="text-sm font-semibold font-mono text-orange-400">{totalCalories} kcal</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-frost-slate uppercase block leading-none mb-1">Total Caffeine Siphon</span>
                      <span className="text-sm font-semibold font-mono text-primary-light">{totalCaffeine} mg</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-frost-slate block">Subtotal</span>
                      <span className="text-2xl font-bold font-display text-frost-dark dark:text-white">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={handleOrderSubmit}
                      className="bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-full flex items-center gap-2 transition-all duration-300 shadow-md shadow-primary/20 cursor-pointer active:scale-95 text-xs inline-flex"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Place Chilled Order
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
