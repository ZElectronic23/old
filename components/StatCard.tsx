import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    trend?: string;
    trendUp?: boolean;
    icon: LucideIcon;
    color?: string; 
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendUp, icon: Icon }) => {
    return (
        <div className="glass-card rounded-xl p-6 hover:-translate-y-1 transition-transform duration-300 group">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-[#dba935]/10 border border-[#dba935]/30 text-[#dba935] group-hover:bg-[#dba935] group-hover:text-black transition-colors">
                    <Icon className="w-6 h-6" />
                </div>
                {trend && (
                    <span className={`text-xs font-bold px-2 py-1 rounded-full border ${trendUp ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
                        {trend}
                    </span>
                )}
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
            <p className="text-2xl font-bold text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{value}</p>
        </div>
    );
};