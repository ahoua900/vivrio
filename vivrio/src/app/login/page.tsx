'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';

type Tab = 'login' | 'register';
type Role = 'buyer' | 'seller';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('register');
  const [role, setRole] = useState<Role>('buyer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/');
  };

  const handleGuestContinue = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Logo and tagline */}
      <div className="flex flex-col items-center pt-12 pb-6 px-6">
        {/* Vivrio Logo SVG - two leaves + stem */}
        <div className="mb-3">
          <svg viewBox="0 0 48 48" width="56" height="56">
            <path d="M24 41 C24 27 15 21 8.5 19 C8.5 31 16 39 24 41 Z" fill="#2E9460"/>
            <path d="M24 41 C24 23 33 15 41 13 C41 29 31 39 24 41 Z" fill="#1E7A4D"/>
            <path d="M24 43 L24 29" stroke="#176039" strokeWidth="2.6" strokeLinecap="round"/>
          </svg>
        </div>
        <h1 className="text-[30px] font-bold tracking-tight text-[#1A1A1A]">Vivrio</h1>
        <p className="text-[15px] text-[#6B6B6B] mt-1 text-center">
          Le marché des produits vivriers en gros
        </p>
      </div>

      {/* Form area */}
      <div className="flex-1 px-6 pb-8">
        {/* Segmented control */}
        <div className="bg-[#F0F0F1] rounded-xl p-1 flex mb-6">
          <button
            type="button"
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'login'
                ? 'bg-white text-[#1A1A1A] shadow-sm'
                : 'text-[#8A8A8A]'
            }`}
          >
            Connexion
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === 'register'
                ? 'bg-white text-[#1A1A1A] shadow-sm'
                : 'text-[#8A8A8A]'
            }`}
          >
            Inscription
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role selector - only for registration */}
          {activeTab === 'register' && (
            <div>
              <label className="block text-[13px] font-semibold text-[#1A1A1A] mb-2">
                Je suis
              </label>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  className={`flex-1 text-center rounded-[10px] py-3 text-sm font-semibold transition-all ${
                    role === 'buyer'
                      ? 'border-[1.5px] border-[#1E7A4D] bg-[#E9F3EE] text-[#1E7A4D]'
                      : 'border border-[#DADADC] text-[#6B6B6B]'
                  }`}
                >
                  Acheteur
                </button>
                <button
                  type="button"
                  onClick={() => setRole('seller')}
                  className={`flex-1 text-center rounded-[10px] py-3 text-sm font-semibold transition-all ${
                    role === 'seller'
                      ? 'border-[1.5px] border-[#1E7A4D] bg-[#E9F3EE] text-[#1E7A4D]'
                      : 'border border-[#DADADC] text-[#6B6B6B]'
                  }`}
                >
                  Vendeur
                </button>
              </div>
            </div>
          )}

          {/* Full name - only for registration */}
          {activeTab === 'register' && (
            <div>
              <label
                htmlFor="fullName"
                className="block text-[13px] font-semibold text-[#1A1A1A] mb-1.5"
              >
                Nom complet
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex : Kouassi Aya"
                className="w-full h-12 px-4 rounded-xl border border-[#E8E8EA] bg-white text-[#1A1A1A] text-sm placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1E7A4D] focus:ring-1 focus:ring-[#1E7A4D] transition-colors"
              />
            </div>
          )}

          {/* Phone number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-[13px] font-semibold text-[#1A1A1A] mb-1.5"
            >
              Num&eacute;ro de t&eacute;l&eacute;phone
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+225 07 00 00 00 00"
              className="w-full h-12 px-4 rounded-xl border border-[#E8E8EA] bg-white text-[#1A1A1A] text-sm placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1E7A4D] focus:ring-1 focus:ring-[#1E7A4D] transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-[13px] font-semibold text-[#1A1A1A] mb-1.5"
            >
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-12 px-4 pr-12 rounded-xl border border-[#E8E8EA] bg-white text-[#1A1A1A] text-sm placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1E7A4D] focus:ring-1 focus:ring-[#1E7A4D] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8A8A]"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Forgot password - login only */}
          {activeTab === 'login' && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-[#1E7A4D] font-medium"
              >
                Mot de passe oubli&eacute; ?
              </button>
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full h-12 bg-[#1E7A4D] hover:bg-[#176039] active:bg-[#114A2C] text-white text-sm font-semibold rounded-xl transition-colors"
          >
            {activeTab === 'login' ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-[#E8E8EA]" />
          <span className="text-sm text-[#8A8A8A]">ou</span>
          <div className="flex-1 h-px bg-[#E8E8EA]" />
        </div>

        {/* Guest button */}
        <button
          type="button"
          onClick={handleGuestContinue}
          className="w-full h-12 border border-[#E8E8EA] text-[#1A1A1A] text-sm font-semibold rounded-xl hover:bg-[#F7F7F8] transition-colors"
        >
          Continuer en visiteur
        </button>

        {/* Footer terms */}
        <p className="text-xs text-[#8A8A8A] text-center mt-6 leading-relaxed px-4">
          En continuant, vous acceptez nos{' '}
          <span className="text-[#1E7A4D] font-medium">Conditions d&apos;utilisation</span>{' '}
          et notre{' '}
          <span className="text-[#1E7A4D] font-medium">Politique de confidentialit&eacute;</span>.
        </p>
      </div>
    </div>
  );
}
