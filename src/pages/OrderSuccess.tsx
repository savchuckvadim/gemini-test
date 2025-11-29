import React, { useEffect } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../shared/ui/Button';
import confetti from 'canvas-confetti';

interface OrderSuccessProps {
  onNavigate: (page: string) => void;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({ onNavigate }) => {
  
  useEffect(() => {
    // Fire confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4ade80', '#ffffff']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
         colors: ['#4ade80', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-brand-dark p-8 rounded-2xl border border-brand-green/20 text-center shadow-[0_0_50px_rgba(74,222,128,0.1)]">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green/10 rounded-full mb-6 text-brand-green">
          <CheckCircle className="h-10 w-10" />
        </div>
        
        <h1 className="text-3xl font-display font-bold text-white mb-2">¡Pedido Confirmado!</h1>
        <p className="text-gray-400 mb-8">
          Gracias por tu compra. Hemos enviado un email de confirmación a tu correo. Tu pedido llegará en 24-48h.
        </p>

        <div className="bg-white/5 rounded-lg p-4 mb-8 text-sm text-left">
           <div className="flex justify-between text-gray-400 mb-1">
             <span>Nº Pedido:</span>
             <span className="text-white font-mono">#LV-{Math.floor(Math.random() * 10000)}</span>
           </div>
           <div className="flex justify-between text-gray-400">
             <span>Estado:</span>
             <span className="text-brand-green">Procesando</span>
           </div>
        </div>

        <Button onClick={() => onNavigate('home')} className="w-full" icon={<ArrowRight className="h-4 w-4"/>}>
          Volver al Inicio
        </Button>
      </div>
    </div>
  );
};