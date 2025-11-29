import React from 'react';
import { CartItem } from '../../shared/types';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '../../shared/ui/Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, onClose, items, onRemove, onUpdateQty, onCheckout 
}) => {
  if (!isOpen) return null;

  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="absolute inset-y-0 right-0 max-w-md w-full flex bg-brand-dark border-l border-white/10 shadow-2xl animate-slide-in-right">
        <div className="flex-1 flex flex-col pt-6 pb-6 overflow-hidden">
          <div className="px-6 flex items-start justify-between">
            <h2 className="text-2xl font-display font-bold text-white flex items-center">
              <ShoppingBag className="mr-2 text-brand-green" /> Tu Cesta
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 mt-8">
            {items.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">
                <p>Tu cesta está vacía.</p>
                <Button variant="ghost" onClick={onClose} className="mt-4 text-brand-green">
                  Seguir comprando
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map(item => (
                  <div key={item.id} className="flex bg-white/5 p-3 rounded-lg border border-white/5">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-white/10 bg-black/20">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-white">
                          <h3>{item.name}</h3>
                          <p className="ml-4 font-mono">{item.price * item.quantity}€</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.manufacturer}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <div className="flex items-center space-x-2 bg-black/40 rounded px-2 border border-white/5">
                          <button onClick={() => onUpdateQty(item.id, -1)} className="p-1 hover:text-brand-green"><Minus className="h-3 w-3"/></button>
                          <span className="font-mono text-white w-4 text-center">{item.quantity}</span>
                          <button onClick={() => onUpdateQty(item.id, 1)} className="p-1 hover:text-brand-green"><Plus className="h-3 w-3"/></button>
                        </div>
                        <button onClick={() => onRemove(item.id)} className="font-medium text-red-400 hover:text-red-300 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 px-6 py-6 bg-brand-black">
            <div className="flex justify-between text-base font-medium text-white mb-4">
              <p>Subtotal</p>
              <p className="font-mono text-xl">{total}€</p>
            </div>
            <p className="mt-0.5 text-sm text-gray-500 mb-6">Impuestos y envío calculados al finalizar.</p>
            <Button 
              className="w-full"
              disabled={items.length === 0}
              onClick={onCheckout}
            >
              Tramitar Pedido
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
