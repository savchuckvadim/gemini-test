import React, { useState } from 'react';
import { CartItem } from '../shared/types';
import { Input } from '../shared/ui/Input';
import { Button } from '../shared/ui/Button';
import { useSeo } from '../shared/lib/useSeo';
import { CreditCard, Truck, ShieldCheck, Lock } from 'lucide-react';

interface CheckoutProps {
  cart: CartItem[];
  total: number;
  onSuccess: () => void;
  onNavigate: (page: string) => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ cart, total, onSuccess, onNavigate }) => {
  useSeo({ title: 'Finalizar Compra', description: 'Pago seguro en Luminaria Verde' });

  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', address: '', city: '', zip: '', country: 'España'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    window.scrollTo(0, 0);
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call to Stripe/Payment Gateway
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    onSuccess();
  };

  if (cart.length === 0) {
    return (
       <div className="pt-32 min-h-screen bg-brand-black text-center px-4">
         <h1 className="text-2xl text-white mb-4">Tu cesta está vacía</h1>
         <Button onClick={() => onNavigate('catalog')}>Volver al Catálogo</Button>
       </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-brand-black pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-bold text-white mb-8">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Form Area */}
          <div className="lg:col-span-2">
            
            {/* Steps Indicator */}
            <div className="flex items-center mb-8">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold ${step >= 1 ? 'bg-brand-green text-brand-black' : 'bg-white/10 text-gray-400'}`}>1</div>
              <div className={`h-1 w-12 mx-2 ${step >= 2 ? 'bg-brand-green' : 'bg-white/10'}`}></div>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold ${step >= 2 ? 'bg-brand-green text-brand-black' : 'bg-white/10 text-gray-400'}`}>2</div>
            </div>

            {step === 1 ? (
              <form onSubmit={handleSubmitShipping} className="bg-brand-dark p-8 rounded-xl border border-white/5 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <Truck className="mr-2 text-brand-green" /> Datos de Envío
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input name="firstName" label="Nombre" required onChange={handleInputChange} />
                  <Input name="lastName" label="Apellidos" required onChange={handleInputChange} />
                  <Input name="email" label="Email" type="email" className="md:col-span-2" required onChange={handleInputChange} />
                  <Input name="address" label="Dirección" className="md:col-span-2" required onChange={handleInputChange} />
                  <Input name="city" label="Ciudad" required onChange={handleInputChange} />
                  <Input name="zip" label="Código Postal" required onChange={handleInputChange} />
                  <Input name="country" label="País" value="España" disabled />
                  <Input name="phone" label="Teléfono" type="tel" required />
                </div>
                <div className="mt-8 flex justify-end">
                  <Button type="submit">Continuar a Pago</Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handlePayment} className="bg-brand-dark p-8 rounded-xl border border-white/5 animate-fade-in">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center">
                  <CreditCard className="mr-2 text-brand-green" /> Pago Seguro
                </h2>
                
                <div className="mb-6 p-4 bg-brand-green/10 border border-brand-green/20 rounded-lg flex items-start">
                  <Lock className="h-5 w-5 text-brand-green mr-3 mt-0.5" />
                  <div className="text-sm text-gray-300">
                    <p className="font-bold text-white mb-1">Transacción Encriptada</p>
                    Tus datos de pago se procesan de forma segura a través de Stripe. No almacenamos tu tarjeta.
                  </div>
                </div>

                <div className="space-y-6">
                  <Input name="cardName" label="Titular de la tarjeta" placeholder="Como aparece en la tarjeta" required />
                  <Input name="cardNumber" label="Número de tarjeta" placeholder="0000 0000 0000 0000" required />
                  <div className="grid grid-cols-2 gap-6">
                    <Input name="exp" label="Caducidad (MM/YY)" placeholder="MM/YY" required />
                    <Input name="cvc" label="CVC" placeholder="123" required />
                  </div>
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <button type="button" onClick={() => setStep(1)} className="text-gray-400 hover:text-white underline text-sm">
                    Volver a datos de envío
                  </button>
                  <Button type="submit" isLoading={loading}>Pagar {total}€</Button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
             <div className="bg-white/5 rounded-xl border border-white/5 p-6 sticky top-24">
                <h3 className="text-lg font-bold text-white mb-4">Resumen del Pedido</h3>
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar mb-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-start text-sm">
                      <div className="flex items-center">
                        <span className="bg-white/10 px-2 py-0.5 rounded text-xs mr-2 text-gray-300">{item.quantity}x</span>
                        <span className="text-gray-300">{item.name}</span>
                      </div>
                      <span className="text-white font-mono">{item.price * item.quantity}€</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>{total}€</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Envío</span>
                    <span className="text-brand-green">Gratis</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Impuestos (21%)</span>
                    <span>{(total * 0.21).toFixed(2)}€</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">Total</span>
                    <span className="text-2xl font-bold text-brand-green">{total}€</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center text-xs text-gray-500">
                   <ShieldCheck className="h-4 w-4 mr-2" /> Garantía de devolución 30 días
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};