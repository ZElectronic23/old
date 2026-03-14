
import React from 'react';
import { MOCK_EMPLOYEES, MOCK_INVENTORY, MOCK_PROJECTS, MOCK_SALES, MOCK_TICKETS, MOCK_MAINTENANCE, TRANSLATIONS } from '../constants';
import { Plus, Search, MoreVertical, MapPin, AlertTriangle, Package, FileText, CheckCircle, Clock, DollarSign, Wrench, ShieldCheck, User } from 'lucide-react';
import { Language } from '../types';

interface ModuleProps {
    lang: Language;
}

// --- Shared Components ---
const ActionHeader = ({ title, btnText, lang }: { title: string, btnText: string, lang: Language }) => (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[#dba935] drop-shadow-sm font-cairo border-l-4 md:border-l-0 md:border-r-4 border-[#dba935] pl-3 md:pl-0 md:pr-3">{title}</h2>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64 group">
                <div className={`absolute top-2.5 h-5 w-5 text-gray-400 group-focus-within:text-[#dba935] ${lang === 'ar' ? 'left-3' : 'right-3'}`}>
                    <Search className="w-full h-full" />
                </div>
                <input 
                    type="text" 
                    placeholder={TRANSLATIONS[lang].search}
                    className={`w-full py-2 rounded-lg bg-black/40 border border-[#dba935]/30 text-white focus:border-[#dba935] focus:ring-1 focus:ring-[#dba935] outline-none transition-all ${lang === 'ar' ? 'pl-10 pr-4' : 'pr-10 pl-4'}`}
                />
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#dba935] hover:bg-[#b88a20] text-black px-4 py-2 rounded-lg font-bold transition-colors shadow-[0_0_10px_rgba(219,169,53,0.3)]">
                <Plus className="w-5 h-5" />
                <span>{btnText}</span>
            </button>
        </div>
    </div>
);

// --- HR Module ---
export const HRModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].hr} btnText="New Employee" lang={lang} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_EMPLOYEES.map((emp) => (
                    <div key={emp.id} className="glass-card rounded-lg p-5 hover:scale-[1.02] transition-all group relative border border-[#dba935]/10 hover:border-[#dba935]/40">
                        <button className={`absolute top-4 text-gray-400 hover:text-[#dba935] ${lang === 'ar' ? 'left-4' : 'right-4'}`}>
                            <MoreVertical className="w-5 h-5" />
                        </button>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-14 h-14 rounded-full bg-[#dba935]/10 flex items-center justify-center text-xl font-bold text-[#dba935] border border-[#dba935]/50 shadow-[0_0_10px_rgba(219,169,53,0.2)]">
                                {emp.name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white group-hover:text-[#dba935] transition-colors">{emp.name}</h3>
                                <p className="text-gray-400 text-sm">{emp.role}</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm border-b border-gray-700 pb-2">
                                <span className="text-gray-400">Department</span>
                                <span className="font-medium text-gray-200">{emp.department}</span>
                            </div>
                            <div className="flex justify-between text-sm border-b border-gray-700 pb-2">
                                <span className="text-gray-400">Rating</span>
                                <span className="font-medium text-[#dba935]">★ {emp.rating}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Projects</span>
                                <span className="font-medium text-gray-200">{emp.projectsCount}</span>
                            </div>
                            <div className="pt-3 border-t border-[#dba935]/20 flex justify-between items-center">
                                <span className={`text-xs px-2 py-1 rounded-full border ${emp.status === 'Active' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
                                    {emp.status}
                                </span>
                                <button className="text-[#dba935] text-sm hover:underline">View Profile</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Projects Module ---
export const ProjectsModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].projects} btnText="New Project" lang={lang} />
            <div className="overflow-x-auto rounded-lg border border-[#dba935]/20">
                <table className="w-full text-start border-collapse">
                    <thead className="bg-[#dba935]/10 text-[#dba935] text-xs uppercase font-semibold border-b border-[#dba935]/30">
                        <tr>
                            <th className="px-6 py-4 text-start">Project Name</th>
                            <th className="px-6 py-4 text-start">Client</th>
                            <th className="px-6 py-4 text-start">Budget</th>
                            <th className="px-6 py-4 text-start">Progress</th>
                            <th className="px-6 py-4 text-start">Status</th>
                            <th className="px-6 py-4 text-start">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                        {MOCK_PROJECTS.map((proj) => (
                            <tr key={proj.id} className="hover:bg-[#dba935]/5 transition-colors text-gray-300">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-white">{proj.name}</div>
                                    <div className="text-xs text-gray-500">ID: {proj.id}</div>
                                </td>
                                <td className="px-6 py-4 text-gray-400">{proj.client}</td>
                                <td className="px-6 py-4 font-medium text-[#dba935]">${proj.budget.toLocaleString()}</td>
                                <td className="px-6 py-4 min-w-[150px]">
                                    <div className="w-full bg-gray-700 rounded-full h-2.5 mb-1 border border-gray-600">
                                        <div className="bg-[#dba935] h-2.5 rounded-full shadow-[0_0_8px_rgba(219,169,53,0.5)] transition-all duration-1000" style={{ width: `${proj.progress}%` }}></div>
                                    </div>
                                    <span className="text-xs text-gray-400">{proj.progress}%</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border
                                        ${proj.status === 'Completed' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                                          proj.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                                          proj.status === 'Planning' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                          'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                                        {proj.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button className="text-gray-400 hover:text-[#dba935] transition-colors">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// --- Sales Module ---
export const SalesModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].sales} btnText="Create Invoice" lang={lang} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                 <div className="glass-card p-5 rounded-lg border-l-4 border-[#dba935] flex items-center justify-between">
                     <div>
                         <p className="text-gray-400 text-sm">Total Sales (Monthly)</p>
                         <h3 className="text-2xl font-bold text-white">$124,500</h3>
                     </div>
                     <DollarSign className="w-8 h-8 text-[#dba935] opacity-50" />
                 </div>
                 <div className="glass-card p-5 rounded-lg border-l-4 border-green-500 flex items-center justify-between">
                     <div>
                         <p className="text-gray-400 text-sm">Paid Invoices</p>
                         <h3 className="text-2xl font-bold text-white">45</h3>
                     </div>
                     <CheckCircle className="w-8 h-8 text-green-500 opacity-50" />
                 </div>
                 <div className="glass-card p-5 rounded-lg border-l-4 border-red-500 flex items-center justify-between">
                     <div>
                         <p className="text-gray-400 text-sm">Pending Amount</p>
                         <h3 className="text-2xl font-bold text-white">$32,000</h3>
                     </div>
                     <Clock className="w-8 h-8 text-red-500 opacity-50" />
                 </div>
            </div>

            <div className="glass-panel rounded-lg overflow-hidden border border-[#dba935]/20">
                <table className="w-full text-start">
                    <thead className="bg-[#dba935]/10 text-[#dba935] text-xs uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-4 text-start">Invoice ID</th>
                            <th className="px-6 py-4 text-start">Customer</th>
                            <th className="px-6 py-4 text-start">Date</th>
                            <th className="px-6 py-4 text-start">Amount</th>
                            <th className="px-6 py-4 text-start">Status</th>
                            <th className="px-6 py-4 text-start">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                        {MOCK_SALES.map((sale) => (
                            <tr key={sale.id} className="hover:bg-[#dba935]/5 transition-colors text-gray-300">
                                <td className="px-6 py-4 font-mono text-sm">{sale.id}</td>
                                <td className="px-6 py-4 font-medium">{sale.customer}</td>
                                <td className="px-6 py-4 text-gray-400">{sale.date}</td>
                                <td className="px-6 py-4 font-bold text-[#dba935]">${sale.amount.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-medium border ${
                                        sale.status === 'Paid' ? 'bg-green-500/10 text-green-400 border-green-500/30' : 
                                        sale.status === 'Pending' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                                        'bg-red-500/10 text-red-400 border-red-500/30'}`}>
                                        {sale.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button className="text-[#dba935] hover:underline text-sm">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// --- Customers Module ---
export const CustomersModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].customers} btnText="New Ticket" lang={lang} />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="glass-card p-4 rounded-lg lg:col-span-1 h-fit">
                    <h3 className="text-[#dba935] font-bold mb-4 border-b border-[#dba935]/20 pb-2">Ticket Summary</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-300">Open Tickets</span>
                            <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs">5</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-300">In Progress</span>
                            <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">3</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-300">Resolved (Today)</span>
                            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">8</span>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-3 space-y-4">
                    {MOCK_TICKETS.map(ticket => (
                        <div key={ticket.id} className="glass-card p-4 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between hover:border-[#dba935]/50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className={`w-2 h-12 rounded-full ${ticket.priority === 'High' ? 'bg-red-500' : ticket.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                                <div>
                                    <h4 className="font-bold text-white">{ticket.subject}</h4>
                                    <p className="text-sm text-gray-400">{ticket.customer} • {ticket.date}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 mt-4 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                                <span className={`px-3 py-1 rounded-full text-xs border ${
                                    ticket.status === 'Open' ? 'bg-red-500/10 text-red-400 border-red-500/30' : 
                                    ticket.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' : 
                                    'bg-green-500/10 text-green-400 border-green-500/30'
                                }`}>{ticket.status}</span>
                                <User className="w-5 h-5 text-gray-500 hover:text-[#dba935]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Inventory Module ---
export const InventoryModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].inventory} btnText="Add Item" lang={lang} />
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {['Cairo Branch', 'Giza Branch', 'Alex Branch', 'Upper Egypt'].map((loc, i) => (
                    <div key={i} className="glass-card p-3 md:p-4 rounded-lg flex items-center gap-3 hover:bg-[#dba935]/10 cursor-pointer transition-colors">
                        <div className="p-2 bg-[#dba935]/20 text-[#dba935] rounded-lg border border-[#dba935]/30">
                            <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        <span className="font-semibold text-gray-200 text-sm md:text-base">{loc}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-4">
                {MOCK_INVENTORY.map((item) => (
                    <div key={item.id} className="glass-card flex flex-col md:flex-row items-center justify-between p-4 rounded-lg hover:border-[#dba935] transition-all group gap-4">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="w-12 h-12 bg-black/40 rounded-lg flex items-center justify-center text-gray-500 group-hover:text-[#dba935] transition-colors border border-[#dba935]/20">
                                <Package className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-white group-hover:text-[#dba935] transition-colors">{item.name}</h4>
                                <p className="text-sm text-gray-400">{item.category} • {item.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full md:w-auto gap-8">
                            <div className="text-center">
                                <p className="text-xs text-gray-500 mb-1">Quantity</p>
                                <p className="font-bold text-lg text-white">{item.stock}</p>
                            </div>
                            <div className="w-32">
                                <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full justify-center border
                                    ${item.status === 'In Stock' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                                      item.status === 'Low Stock' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' : 
                                      'bg-red-500/20 text-red-400 border-red-500/30'}`}>
                                    {item.status !== 'In Stock' && <AlertTriangle className="w-3 h-3" />}
                                    {item.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Maintenance Module ---
export const MaintenanceModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].maintenance} btnText="New Request" lang={lang} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 {MOCK_MAINTENANCE.map(req => (
                     <div key={req.id} className="glass-card p-5 rounded-xl border border-[#dba935]/20 hover:border-[#dba935] transition-all group">
                         <div className="flex justify-between items-start mb-4">
                             <div className="p-3 bg-black/40 rounded-lg text-[#dba935]">
                                 <Wrench className="w-6 h-6" />
                             </div>
                             <span className={`px-2 py-1 rounded text-xs font-bold ${
                                 req.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                             }`}>{req.status}</span>
                         </div>
                         <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#dba935] transition-colors">{req.device}</h3>
                         <p className="text-gray-400 text-sm mb-4">Issue: {req.issue}</p>
                         <div className="flex justify-between items-center text-sm pt-4 border-t border-gray-700">
                             <span className="text-gray-500">Tech: {req.technician}</span>
                             <span className="text-[#dba935] font-bold">${req.cost}</span>
                         </div>
                     </div>
                 ))}
            </div>
        </div>
    );
};

// --- Accounting Module ---
export const AccountingModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#dba935]">{TRANSLATIONS[lang].accounting}</h2>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-black/40 text-gray-300 rounded-lg hover:text-[#dba935] border border-transparent hover:border-[#dba935]/30">Expenses</button>
                    <button className="px-4 py-2 bg-[#dba935] text-black font-bold rounded-lg shadow-[0_0_10px_rgba(219,169,53,0.3)]">Income Statement</button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="glass-card p-6 rounded-xl text-center">
                    <p className="text-gray-400 mb-2">Net Profit (YTD)</p>
                    <h3 className="text-4xl font-bold text-[#dba935] drop-shadow-md">$245,000</h3>
                    <span className="text-green-400 text-sm">▲ 15% vs last year</span>
                </div>
                <div className="glass-card p-6 rounded-xl text-center">
                    <p className="text-gray-400 mb-2">Total Expenses</p>
                    <h3 className="text-4xl font-bold text-white">$120,500</h3>
                    <span className="text-red-400 text-sm">▼ 5% (Good)</span>
                </div>
            </div>

            <div className="glass-panel border border-[#dba935]/20 rounded-xl p-6 flex flex-col items-center justify-center text-center py-12">
                <FileText className="w-16 h-16 text-[#dba935] opacity-20 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Generate Financial Report</h3>
                <p className="text-gray-400 max-w-md mb-6">Create comprehensive balance sheets, profit & loss statements, and cash flow reports.</p>
                <button className="px-6 py-3 border border-[#dba935] text-[#dba935] rounded-lg hover:bg-[#dba935] hover:text-black transition-all font-bold">Download Report PDF</button>
            </div>
        </div>
    );
};

// --- Legal Module ---
export const LegalModule: React.FC<ModuleProps> = ({ lang }) => {
    return (
        <div className="glass-panel rounded-xl p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ActionHeader title={TRANSLATIONS[lang].legal} btnText="New Contract" lang={lang} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="glass-card p-5 rounded-xl flex items-start gap-4">
                        <div className="p-3 bg-[#dba935]/10 rounded-lg text-[#dba935]">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-white mb-1">Employment Contract - Senior Eng.</h4>
                            <p className="text-xs text-gray-400 mb-3">Ref: CN-2024-00{i}</p>
                            <div className="w-full bg-gray-700 h-1.5 rounded-full mb-2">
                                <div className="bg-green-500 h-1.5 rounded-full w-3/4"></div>
                            </div>
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>Signed by both parties</span>
                                <span>Exp: 2025</span>
                            </div>
                        </div>
                        <button className="text-gray-400 hover:text-[#dba935]"><MoreVertical className="w-5 h-5" /></button>
                    </div>
                ))}
            </div>
        </div>
    );
};
