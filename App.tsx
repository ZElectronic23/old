
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { 
    HRModule, 
    ProjectsModule, 
    SalesModule, 
    CustomersModule, 
    InventoryModule, 
    MaintenanceModule, 
    AccountingModule, 
    LegalModule 
} from './components/Modules';
import { ViewState, Language } from './types';
import { Bell, Search, Menu, Globe } from 'lucide-react';
import { Login } from './components/Login';
import { TRANSLATIONS } from './constants';

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [lang, setLang] = useState<Language>('ar');

    // Handle direction change based on language
    useEffect(() => {
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const t = TRANSLATIONS[lang];

    const renderContent = () => {
        const commonProps = { lang };
        switch (currentView) {
            case ViewState.DASHBOARD: return <DashboardView {...commonProps} />;
            case ViewState.HR: return <HRModule {...commonProps} />;
            case ViewState.PROJECTS: return <ProjectsModule {...commonProps} />;
            case ViewState.SALES: return <SalesModule {...commonProps} />;
            case ViewState.CUSTOMERS: return <CustomersModule {...commonProps} />;
            case ViewState.INVENTORY: return <InventoryModule {...commonProps} />;
            case ViewState.MAINTENANCE: return <MaintenanceModule {...commonProps} />;
            case ViewState.ACCOUNTING: return <AccountingModule {...commonProps} />;
            case ViewState.LEGAL: return <LegalModule {...commonProps} />;
            default: return null;
        }
    };

    const getViewTitle = () => {
        const key = Object.keys(ViewState).find(key => ViewState[key as keyof typeof ViewState] === currentView);
        if (key) {
            const translationKey = key.toLowerCase() as keyof typeof t;
            return t[translationKey] || key;
        }
        return 'Z.Electronic';
    };

    if (!isAuthenticated) {
        return <Login onLogin={() => setIsAuthenticated(true)} lang={lang} setLang={setLang} />;
    }

    return (
        <div className={`flex min-h-screen bg-[#222] text-gray-100 font-cairo ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
            
            <Sidebar 
                currentView={currentView} 
                onChangeView={setCurrentView} 
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                lang={lang}
                onLogout={() => setIsAuthenticated(false)}
            />

            {/* Main Content Wrapper */}
            <div className={`flex-1 transition-all duration-300 relative ${lang === 'ar' ? 'lg:mr-72' : 'lg:ml-72'}`}>
                
                {/* Header */}
                <header className="glass-panel sticky top-0 z-30 px-4 md:px-8 py-4 flex justify-between items-center mb-6 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                        <button 
                            className="lg:hidden p-2 text-gray-300 hover:text-[#dba935]"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        
                        <div>
                            <h2 className="text-lg md:text-xl font-bold text-[#dba935] drop-shadow-sm">{getViewTitle()}</h2>
                            <div className="hidden md:flex items-center gap-2 text-xs text-gray-400 mt-1">
                                <span className="material-icons text-[#dba935] text-xs">event</span>
                                {currentTime.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                <span className="mx-2">|</span>
                                <span className="font-mono">{currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                        <div className="relative hidden md:block group">
                            <div className={`absolute top-2.5 h-4 w-4 text-gray-400 group-focus-within:text-[#dba935] transition-colors ${lang === 'ar' ? 'left-3' : 'right-3'}`}>
                                <Search className="w-full h-full" />
                            </div>
                            <input 
                                type="text" 
                                placeholder={t.generalSearch}
                                className={`w-40 lg:w-64 py-2 bg-black/40 border border-[#dba935]/30 rounded-full text-sm text-white focus:outline-none focus:border-[#dba935] focus:ring-1 focus:ring-[#dba935] transition-all ${lang === 'ar' ? 'pl-9 pr-4' : 'pr-9 pl-4'}`}
                            />
                        </div>
                        
                        <button 
                            className="p-2 text-gray-400 hover:text-[#dba935] transition-colors"
                            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                            title="Switch Language"
                        >
                            <Globe className="w-5 h-5" />
                        </button>

                        <button className="relative p-2 text-[#dba935] hover:bg-[#dba935]/20 rounded-full transition-colors border border-[#dba935]/30">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        </button>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="px-4 md:px-8 pb-8 min-h-[calc(100vh-100px)]">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}
