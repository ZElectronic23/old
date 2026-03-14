
import React, { useEffect, useState } from 'react';
import { StatCard } from './StatCard';
import { Users, Briefcase, DollarSign, AlertCircle, Headphones, Clock, FileText, Scale } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { MOCK_PROJECTS, MOCK_SALES, MOCK_EMPLOYEES, TRANSLATIONS } from '../constants';
import { fetchDashboardData } from '../services/api';
import { Language } from '../types';

interface DashboardViewProps {
    lang: Language;
}

const dataSales = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 2000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
];

const dataStatus = [
    { name: 'Completed', value: 4, color: '#10b981' },
    { name: 'In Progress', value: 8, color: '#3b82f6' },
    { name: 'Overdue', value: 2, color: '#ef4444' },
    { name: 'Planning', value: 3, color: '#f59e0b' },
];

export const DashboardView: React.FC<DashboardViewProps> = ({ lang }) => {
    const [loading, setLoading] = useState(false);
    const t = TRANSLATIONS[lang];

    // Simulate fetching data on mount
    useEffect(() => {
        setLoading(true);
        fetchDashboardData().finally(() => setLoading(false));
    }, []);

    const currentUser = MOCK_EMPLOYEES[0];

    return (
        <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
            {/* Profile Section */}
            <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10 border border-[#dba935]/40 shadow-[0_0_30px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                 {/* Decorative background glow */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#dba935]/5 rounded-full blur-3xl -z-10 transition-all group-hover:bg-[#dba935]/10"></div>
                 
                 <div className="relative shrink-0">
                    <img 
                        id="profileImg" 
                        className="w-24 h-24 md:w-32 md:h-32 rounded-full border-[3px] border-[#dba935] object-cover shadow-[0_0_20px_rgba(219,169,53,0.5)] hover:scale-105 transition-transform duration-300" 
                        src="https://i.ibb.co/hM49d7W/User.webp" 
                        alt="User Profile" 
                    />
                 </div>
                 <div className="space-y-2 text-center md:text-start flex-1">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#dba935] drop-shadow-md font-cairo">{currentUser.name}</h2>
                    <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-gray-300 text-sm md:text-base justify-center md:justify-start">
                        <p><strong className="text-[#dba935]">Job Title:</strong> {currentUser.role}</p>
                        <span className="hidden md:inline text-[#dba935]">|</span>
                        <p><strong className="text-[#dba935]">Dept:</strong> {currentUser.department}</p>
                    </div>
                    <div className="pt-2">
                        <span className="inline-block px-3 py-1 bg-[#dba935]/20 border border-[#dba935]/40 rounded-full text-[#dba935] text-xs font-bold">
                            {t.welcome}
                        </span>
                    </div>
                 </div>
            </div>

            {/* Quick Access Grid - Responsive */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
                 {[
                    { icon: Briefcase, label: t.projects },
                    { icon: Clock, label: 'Timeline' }, // You might want to translate this key too
                    { icon: FileText, label: 'Reports' },
                    { icon: Scale, label: t.legal },
                    { icon: AlertCircle, label: 'Violations' }
                 ].map((item, idx) => (
                    <div key={idx} className="glass-card p-4 md:p-6 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:-translate-y-2 transition-transform duration-300 group hover:bg-[#dba935]/10">
                        <item.icon className="w-8 h-8 md:w-10 md:h-10 text-[#dba935] mb-1 group-hover:scale-110 transition-transform" />
                        <span className="text-gray-300 text-sm md:text-base font-bold group-hover:text-[#dba935] text-center">{item.label}</span>
                    </div>
                 ))}
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <StatCard title={t.totalRevenue} value="450,000" trend="+12%" trendUp={true} icon={DollarSign} />
                <StatCard title={t.activeProjects} value="14" trend="+2" trendUp={true} icon={Briefcase} />
                <StatCard title={t.inventoryAlerts} value="3" trend="Critical" trendUp={false} icon={AlertCircle} />
                <StatCard title={t.activeTickets} value="12" trend="+4 Today" trendUp={false} icon={Headphones} />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-panel p-6 rounded-xl shadow-lg border border-[#dba935]/20">
                    <h3 className="text-lg font-bold text-[#dba935] mb-6 border-b border-[#dba935]/30 pb-2">{t.revenueAnalysis}</h3>
                    <div className="h-64 md:h-80 w-full" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dataSales}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#1f1f1f', color: '#dba935', borderRadius: '8px', border: '1px solid #dba935' }}
                                    cursor={{fill: 'rgba(219, 169, 53, 0.1)'}}
                                />
                                <Bar dataKey="value" fill="#dba935" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-xl shadow-lg border border-[#dba935]/20">
                    <h3 className="text-lg font-bold text-[#dba935] mb-6 border-b border-[#dba935]/30 pb-2">{t.projectStatus}</h3>
                    <div className="h-64 md:h-80 w-full" dir="ltr">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={dataStatus}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {dataStatus.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1f1f1f', color: '#fff', borderRadius: '8px', border: 'none' }} />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#9ca3af', fontSize: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Tables Section - Hidden on very small mobile for simplicity, or keep with scroll */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-panel rounded-xl overflow-hidden shadow-lg border border-[#dba935]/20">
                    <div className="p-5 border-b border-[#dba935]/20 flex justify-between items-center bg-black/20">
                        <h3 className="text-lg font-bold text-[#dba935]">{t.recentProjects}</h3>
                        <button className="text-gray-400 text-xs md:text-sm hover:text-[#dba935] transition-colors">{t.viewAll}</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-start">
                            <thead className="bg-[#dba935]/10 text-[#dba935] text-xs uppercase font-semibold">
                                <tr>
                                    <th className="px-4 py-3 md:px-6 md:py-4 text-start">{t.client}</th>
                                    <th className="px-4 py-3 md:px-6 md:py-4 text-start">{t.status}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700/50">
                                {MOCK_PROJECTS.slice(0, 3).map((project) => (
                                    <tr key={project.id} className="hover:bg-[#dba935]/5 transition-colors text-gray-300">
                                        <td className="px-4 py-3 md:px-6 md:py-4">
                                            <div className="font-medium text-sm md:text-base">{project.name}</div>
                                            <div className="text-xs text-gray-500">{project.client}</div>
                                        </td>
                                        <td className="px-4 py-3 md:px-6 md:py-4">
                                            <span className={`px-2 py-1 rounded text-[10px] md:text-xs font-medium border ${
                                                project.status === 'Completed' ? 'bg-green-500/10 text-green-400 border-green-500/30' : 
                                                project.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' :
                                                project.status === 'Planning' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' :
                                                'bg-gray-500/10 text-gray-400 border-gray-500/30'}`}>
                                                {project.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="glass-panel rounded-xl overflow-hidden shadow-lg border border-[#dba935]/20">
                    <div className="p-5 border-b border-[#dba935]/20 flex justify-between items-center bg-black/20">
                        <h3 className="text-lg font-bold text-[#dba935]">{t.recentInvoices}</h3>
                        <button className="text-gray-400 text-xs md:text-sm hover:text-[#dba935] transition-colors">{t.viewAll}</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-start">
                            <thead className="bg-[#dba935]/10 text-[#dba935] text-xs uppercase font-semibold">
                                <tr>
                                    <th className="px-4 py-3 md:px-6 md:py-4 text-start">{t.client}</th>
                                    <th className="px-4 py-3 md:px-6 md:py-4 text-start">{t.amount}</th>
                                    <th className="px-4 py-3 md:px-6 md:py-4 text-start">{t.status}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700/50">
                                {MOCK_SALES.slice(0, 3).map((sale) => (
                                    <tr key={sale.id} className="hover:bg-[#dba935]/5 transition-colors text-gray-300">
                                        <td className="px-4 py-3 md:px-6 md:py-4 font-medium text-sm md:text-base">{sale.customer}</td>
                                        <td className="px-4 py-3 md:px-6 md:py-4 font-bold text-[#dba935] text-sm md:text-base">{sale.amount.toLocaleString()}</td>
                                        <td className="px-4 py-3 md:px-6 md:py-4">
                                            <span className={`px-2 py-1 rounded text-[10px] md:text-xs font-medium border ${
                                                sale.status === 'Paid' ? 'bg-green-500/10 text-green-400 border-green-500/30' : 
                                                sale.status === 'Pending' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                                                'bg-red-500/10 text-red-400 border-red-500/30'}`}>
                                                {sale.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
