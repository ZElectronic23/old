
import React, { useState } from 'react';
import { Logo } from './Logo';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface LoginProps {
    onLogin: () => void;
    lang: Language;
    setLang: (lang: Language) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, lang, setLang }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const t = TRANSLATIONS[lang];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate network delay
        setTimeout(() => {
            setIsLoading(false);
            onLogin();
        }, 1500);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
            {/* Background overlay with some texture */}
            <div className="absolute inset-0 bg-black/70 z-0"></div>
            
            {/* Animated circles background effect */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#dba935]/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#dba935]/10 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>

            <div className="w-full max-w-md p-8 relative z-10 mx-4">
                <div className="glass-card rounded-2xl p-10 border border-[#dba935]/40 shadow-[0_0_50px_rgba(219,169,53,0.15)] backdrop-blur-xl">
                    <div className="flex flex-col items-center mb-8">
                        <Logo className="w-32 h-32 drop-shadow-[0_0_15px_rgba(219,169,53,0.5)] mb-4" />
                        <h2 className="text-2xl font-bold text-[#dba935] tracking-widest text-center">Z.ELECTRONIC</h2>
                        <p className="text-gray-400 text-sm tracking-wider">MODERN TECHNOLOGY</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm font-medium block mx-1">{t.username}</label>
                            <input 
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-black/40 border border-[#dba935]/30 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-[#dba935] focus:ring-1 focus:ring-[#dba935] outline-none transition-all text-center"
                                required
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm font-medium block mx-1">{t.password}</label>
                            <input 
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black/40 border border-[#dba935]/30 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-[#dba935] focus:ring-1 focus:ring-[#dba935] outline-none transition-all text-center"
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-[#dba935] to-[#b88a20] text-black font-bold py-3.5 rounded-xl shadow-[0_0_20px_rgba(219,169,53,0.3)] hover:shadow-[0_0_30px_rgba(219,169,53,0.5)] transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                </span>
                            ) : t.loginBtn}
                        </button>
                    </form>

                    <div className="mt-8 flex justify-center">
                        <button 
                            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                            className="text-[#dba935] text-sm hover:underline flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity"
                        >
                            <span className="material-icons text-sm">language</span>
                            {lang === 'ar' ? 'English' : 'العربية'}
                        </button>
                    </div>
                </div>
                
                <p className="text-center text-gray-500 text-xs mt-8">© 2024 Z.Electronic ERP System. All rights reserved.</p>
            </div>
        </div>
    );
};
