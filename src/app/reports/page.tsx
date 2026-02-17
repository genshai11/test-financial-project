'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { BUCKET_CONFIG, BudgetBucket } from '@/types';

// Simple bar chart component (no dependency needed for demo)
function BarChartSimple({ data, max }: { data: { label: string; value: number; color: string }[]; max: number }) {
    return (
        <div className="space-y-3">
            {data.map((item, i) => (
                <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">{item.label}</span>
                        <span className="text-white font-medium stat-number">{formatShortVND(item.value)}</span>
                    </div>
                    <div className="progress-bar h-6 rounded-lg">
                        <div
                            className={`progress-bar-fill rounded-lg ${item.color} flex items-center pl-2`}
                            style={{ width: `${Math.max((item.value / max) * 100, 2)}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

function formatShortVND(amount: number) {
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M ₫`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K ₫`;
    return amount.toLocaleString('vi-VN') + ' ₫';
}

function formatVND(amount: number) {
    return amount.toLocaleString('vi-VN') + ' ₫';
}

const DEMO_MONTHLY_SPENDING = [
    { month: 'T9', total: 16500000, sinhTon: 11000000, huongThu: 3000000, tuDo: 2500000 },
    { month: 'T10', total: 19200000, sinhTon: 12000000, huongThu: 4200000, tuDo: 3000000 },
    { month: 'T11', total: 17800000, sinhTon: 11500000, huongThu: 3300000, tuDo: 3000000 },
    { month: 'T12', total: 22000000, sinhTon: 13000000, huongThu: 5000000, tuDo: 4000000 },
    { month: 'T1', total: 18500000, sinhTon: 12500000, huongThu: 3500000, tuDo: 2500000 },
    { month: 'T2', total: 15300000, sinhTon: 10200000, huongThu: 2800000, tuDo: 2300000 },
];

const DEMO_CATEGORY_BREAKDOWN = [
    { name: 'Tiền nhà', amount: 8000000, bucket: 'sinhTon' as BudgetBucket },
    { name: 'Ăn uống', amount: 3500000, bucket: 'sinhTon' as BudgetBucket },
    { name: 'Đầu tư', amount: 2000000, bucket: 'tuDo' as BudgetBucket },
    { name: 'Cà phê & đồ uống', amount: 1500000, bucket: 'huongThu' as BudgetBucket },
    { name: 'Di chuyển', amount: 1200000, bucket: 'sinhTon' as BudgetBucket },
    { name: 'Quần áo', amount: 1200000, bucket: 'huongThu' as BudgetBucket },
    { name: 'Điện nước', amount: 1200000, bucket: 'sinhTon' as BudgetBucket },
    { name: 'Sách & học', amount: 500000, bucket: 'tuDo' as BudgetBucket },
];

export default function ReportsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState('T2');

    useEffect(() => {
        setMounted(true);
        if (!loading && !user) router.push('/login');
    }, [user, loading, router]);

    if (loading || !mounted || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const currentMonth = DEMO_MONTHLY_SPENDING.find((m) => m.month === selectedMonth) || DEMO_MONTHLY_SPENDING[5];
    const prevMonth = DEMO_MONTHLY_SPENDING[DEMO_MONTHLY_SPENDING.indexOf(currentMonth) - 1];
    const changePercent = prevMonth ? ((currentMonth.total - prevMonth.total) / prevMonth.total) * 100 : 0;
    const maxCategoryAmount = Math.max(...DEMO_CATEGORY_BREAKDOWN.map((c) => c.amount));

    return (
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="animate-fade-in">
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-emerald-400" />
                    Báo cáo
                </h1>
                <p className="text-slate-400 mt-1 text-sm">Phân tích chi tiêu theo thời gian</p>
            </div>

            {/* Month Selector */}
            <div className="flex gap-2 overflow-x-auto pb-2 animate-slide-up">
                {DEMO_MONTHLY_SPENDING.map((m) => (
                    <button
                        key={m.month}
                        onClick={() => setSelectedMonth(m.month)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${selectedMonth === m.month
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'text-slate-500 hover:text-white border border-transparent'
                            }`}
                    >
                        {m.month}/2026
                    </button>
                ))}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 animate-slide-up" style={{ animationDelay: '0.05s' }}>
                <div className="glass-card p-4">
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Tổng chi</p>
                    <p className="text-xl font-bold text-white mt-1 stat-number">{formatShortVND(currentMonth.total)}</p>
                    <p className={`text-xs mt-1 flex items-center gap-1 ${changePercent <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {changePercent <= 0 ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                        {Math.abs(changePercent).toFixed(1)}%
                    </p>
                </div>
                {(Object.keys(BUCKET_CONFIG) as BudgetBucket[]).map((key) => {
                    const config = BUCKET_CONFIG[key];
                    const value = currentMonth[key as keyof typeof currentMonth] as number;
                    return (
                        <div key={key} className="glass-card p-4">
                            <p className="text-xs text-slate-500 uppercase tracking-wider">{config.emoji} {config.label}</p>
                            <p className={`text-xl font-bold mt-1 stat-number ${config.color}`}>{formatShortVND(value)}</p>
                            <p className="text-xs text-slate-500 mt-1">
                                {((value / currentMonth.total) * 100).toFixed(0)}% tổng chi
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Monthly Trend Chart */}
            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Xu hướng chi tiêu 6 tháng
                </h3>

                {/* Simple bar chart */}
                <div className="flex items-end gap-2 h-48">
                    {DEMO_MONTHLY_SPENDING.map((m) => {
                        const maxTotal = Math.max(...DEMO_MONTHLY_SPENDING.map((d) => d.total));
                        const heightPercent = (m.total / maxTotal) * 100;
                        const isSelected = m.month === selectedMonth;
                        return (
                            <div
                                key={m.month}
                                className="flex-1 flex flex-col items-center gap-2 cursor-pointer"
                                onClick={() => setSelectedMonth(m.month)}
                            >
                                <span className={`text-xs font-medium stat-number ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`}>
                                    {formatShortVND(m.total)}
                                </span>
                                <div className="w-full flex flex-col items-center" style={{ height: '160px' }}>
                                    <div className="w-full mt-auto flex flex-col rounded-t-lg overflow-hidden">
                                        <div
                                            className={`w-full transition-all duration-500 ${isSelected ? 'bg-emerald-500' : 'bg-emerald-500/40'}`}
                                            style={{ height: `${(m.tuDo / m.total) * heightPercent * 1.6}px` }}
                                        />
                                        <div
                                            className={`w-full transition-all duration-500 ${isSelected ? 'bg-amber-500' : 'bg-amber-500/40'}`}
                                            style={{ height: `${(m.huongThu / m.total) * heightPercent * 1.6}px` }}
                                        />
                                        <div
                                            className={`w-full transition-all duration-500 ${isSelected ? 'bg-blue-500' : 'bg-blue-500/40'}`}
                                            style={{ height: `${(m.sinhTon / m.total) * heightPercent * 1.6}px` }}
                                        />
                                    </div>
                                </div>
                                <span className={`text-xs font-medium ${isSelected ? 'text-white' : 'text-slate-600'}`}>
                                    {m.month}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-slate-700/50">
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded bg-blue-500" />
                        <span className="text-slate-400">Sinh tồn</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded bg-amber-500" />
                        <span className="text-slate-400">Hưởng thụ</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 rounded bg-emerald-500" />
                        <span className="text-slate-400">Tự do</span>
                    </div>
                </div>
            </div>

            {/* Category Breakdown */}
            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-6">
                    Chi tiết theo danh mục — {selectedMonth}/2026
                </h3>
                <BarChartSimple
                    max={maxCategoryAmount}
                    data={DEMO_CATEGORY_BREAKDOWN.map((cat) => ({
                        label: `${BUCKET_CONFIG[cat.bucket].emoji} ${cat.name}`,
                        value: cat.amount,
                        color: cat.bucket === 'sinhTon' ? 'bg-blue-500' : cat.bucket === 'huongThu' ? 'bg-amber-500' : 'bg-emerald-500',
                    }))}
                />
            </div>
        </div>
    );
}
