
import React from 'react';
import { Link } from 'react-router-dom';

export default function Plans() {
  const plans = [
    { name: 'Starter', price: 'R$49', features: ['1 Bot', 'Suporte Básico'] },
    { name: 'Pro', price: 'R$97', features: ['3 Bots', 'Suporte 24h', 'Webhooks'], highlight: true },
    { name: 'Premium', price: 'R$197', features: ['Bots Ilimitados', 'Consultoria VIP'] },
  ];

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-10 text-center">Nossos Planos</h1>
      
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {plans.map((plan) => (
          <div 
            key={plan.name} 
            className={`p-8 rounded-2xl border transition-all ${plan.highlight ? 'border-[#ff2fa0] bg-[#ff2fa011] scale-105' : 'border-white/10 bg-[#1a0b25]'}`}
          >
            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <p className="text-4xl font-black text-[#ff2fa0] mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-8 opacity-70">
              {plan.features.map(f => <li key={f} className="text-sm">✓ {f}</li>)}
            </ul>
            <button className={`w-full py-2 rounded-lg font-bold text-sm ${plan.highlight ? 'bg-[#ff2fa0] text-white' : 'bg-white/10 hover:bg-white/20'}`}>
              Assinar agora
            </button>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/dashboard">
          <button className="px-8 py-3 rounded-[10px] bg-[#ff2fa0] text-white font-bold hover:bg-[#e62a90] transition-colors">
            Voltar para o Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}
