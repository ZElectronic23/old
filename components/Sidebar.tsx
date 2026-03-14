
import React from 'react';
import { ViewState, Language } from '../types';
import { MENU_ITEMS, TRANSLATIONS } from '../constants';
import { Logo } from './Logo';
import { X, LogOut } from 'lucide-react';

interface SidebarProps {
    currentView: string;
    onChangeView: (view: ViewState) => void;
    isOpen: boolean;
    onClose: () => void;
    lang: Language;
    onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, isOpen, onClose, lang, onLogout }) => {
    const t = TRANSLATIONS[lang];
    const isRTL = lang === 'ar';

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <div className={`
                fixed top-0 bottom-0 z-50 w-72 glass-panel shadow-2xl transition-transform duration-300 ease-out flex flex-col
                ${isRTL ? 'right-0' : 'left-0'}
                ${isOpen ? 'translate-x-0' : (isRTL ? 'translate-x-full' : '-translate-x-full')}
                lg:translate-x-0
            `}>
                {/* Header */}
                <div className="p-6 border-b border-[#dba935]/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Logo className="w-10 h-10 drop-shadow-[0_0_10px_rgba(219,169,53,0.5)]" />
                        <div>
                            <h1 className="text-xl font-bold tracking-wider text-[#dba935] font-cairo">Z.Electronic</h1>
                        </div>
                    </div>
                    <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-[#dba935]">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
                    {MENU_ITEMS.map((item) => {
                        const isActive = currentView === item.id;
                        const Icon = item.icon;
                        const label = t[item.labelKey as keyof typeof t];
                        
                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    onChangeView(item.id as ViewState);
                                    if (window.innerWidth < 1024) onClose();
                                }}
                                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                                    isActive 
                                    ? 'bg-[#dba935] text-black shadow-[0_0_20px_rgba(219,169,53,0.3)] font-bold' 
                                    : 'text-gray-300 hover:bg-[#dba935]/10 hover:text-[#dba935]'
                                }`}
                            >
                                <Icon className={`w-5 h-5 z-10 ${isActive ? 'text-black' : 'text-gray-400 group-hover:text-[#dba935]'}`} />
                                <span className="z-10 relative font-cairo">{label}</span>
                                {isActive && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full animate-pulse" />}
                            </button>
                        );
                    })}
                </nav>

                {/* User Footer */}
                <div className="p-4 border-t border-[#dba935]/20 bg-black/20">
                    <div className="bg-black/40 rounded-xl p-3 flex items-center gap-3 border border-[#dba935]/10 mb-2">
                        <img 
                            src="https://i.ibb.co/hM49d7W/User.webp" 
                            alt="User" 
                            className="w-10 h-10 rounded-full border border-[#dba935] object-cover"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#dba935] truncate">Admin User</p>
                            <p className="text-xs text-gray-400 truncate">admin@z-electronic.com</p>
                        </div>
                    </div>
                    <button 
                        onClick={onLogout}
                        className="w-full flex items-center justify-center gap-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 py-2 rounded-lg transition-colors text-sm"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>{t.logout}</span>
                    </button>
                </div>
            </div>
        </>
    );
};
