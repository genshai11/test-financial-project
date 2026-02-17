'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PiggyBank, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';
import { BUCKET_CONFIG, BudgetBucket } from '@/types';

interface BucketData {
    allocated: number;
    spent: number;
    categories: { name: string; amount: number }[];
}

const DEMO_BUDGET = {
    month: '2026-02',
    totalIncome: 35000000,
    buckets: {
        sinhTon: {
            allocated: 18000000,
            spent: 12500000,
            categories: [
                { name: 'Tiền nhà', amount: 8000000 },
                { name: 'Điện nước', amount: 1200000 },
                { name: 'Ăn uống', amount: 2500000 },
                { name: 'Di chuyển', amount: 800000 },
            ],
        },
        huongThu: {
            allocated: 7000000,
            spent: 3200000,
            categories: [
                { name: 'Cà phê & đồ uống', amount: 1500000 },
                { name: 'Quần áo', amount: 1200000 },
                { name: 'Giải trí', amount: 500000 },
            ],
        },
        tuDo: {
            allocated: 10000000,
            spent: 2800000,
            categories: [
                { name: 'Đầu tư chứng khoán', amount: 2000000 },
                { name: 'Sách & khóa học', amount: 500000 },
                { name: 'Tiết kiệm', amount: 300000 },
            ],
        },
    } as Record<BudgetBucket, BucketData>,
};

function formatVND(amount: number) {
    return amount.toLocaleString('vi-VN') + ' ₫';
}

function formatShortVND(amount: number) {
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(0)}K`;
    return amount.toString();
}

export default function BudgetPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const [expandedBucket, setExpandedBucket] = useState<BudgetBucket | null>(null);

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

    const totalAllocated = Object.values(DEMO_BUDGET.buckets).reduce((s, b) => s + b.allocated, 0);
    const unallocated = DEMO_BUDGET.totalIncome - totalAllocated;
    const isZeroBased = unallocated === 0;

    return (
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="animate-fade-in">
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                    <PiggyBank className="w-6 h-6 text-emerald-400" />
                    3 Hũ Ngân sách
                </h1>
                <p className="text-slate-400 mt-1 text-sm">Tháng {DEMO_BUDGET.month} • Zero-based budgeting</p>
            </div>

            {/* Income & Allocation Summary */}
            <div className="glass-card p-6 animate-slide-up">
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Thu nhập</p>
                        <p className="text-lg font-bold text-white mt-1 stat-number">{formatShortVND(DEMO_BUDGET.totalIncome)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Đã phân bổ</p>
                        <p className="text-lg font-bold text-emerald-400 mt-1 stat-number">{formatShortVND(totalAllocated)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Chưa phân bổ</p>
                        <p className={`text-lg font-bold mt-1 stat-number ${unallocated > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                            {formatShortVND(unallocated)}
                        </p>
                    </div>
                </div>

                {/* Zero-based status */}
                <div className={`mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium ${isZeroBased
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                    {isZeroBased ? (
                        <>
                            <CheckCircle2 className="w-4 h-4" />
                            Zero-based ✓ — Mỗi đồng đã có mục đích
                        </>
                    ) : (
                        <>
                            <AlertTriangle className="w-4 h-4" />
                            Còn {formatVND(unallocated)} chưa được phân bổ
                        </>
                    )}
                </div>
            </div>

            {/* Bucket Cards */}
            <div className="space-y-4">
                {(Object.keys(DEMO_BUDGET.buckets) as BudgetBucket[]).map((key, i) => {
                    const config = BUCKET_CONFIG[key];
                    const data = DEMO_BUDGET.buckets[key];
                    const percent = (data.spent / data.allocated) * 100;
                    const remaining = data.allocated - data.spent;
                    const isExpanded = expandedBucket === key;
                    const isOverBudget = data.spent > data.allocated;

                    return (
                        <div
                            key={key}
                            className="glass-card overflow-hidden animate-slide-up cursor-pointer"
                            style={{ animationDelay: `${i * 0.1}s` }}
                            onClick={() => setExpandedBucket(isExpanded ? null : key)}
                        >
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-12 h-12 rounded-2xl ${config.bgColor} flex items-center justify-center text-2xl`}>
                                            {config.emoji}
                                        </div>
                                        <div>
                                            <h3 className={`text-lg font-bold ${config.color}`}>{config.label}</h3>
                                            <p className="text-xs text-slate-500">
                                                {((data.allocated / DEMO_BUDGET.totalIncome) * 100).toFixed(0)}% thu nhập
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-sm font-medium ${isOverBudget ? 'text-red-400' : 'text-slate-400'}`}>
                                            Còn lại
                                        </p>
                                        <p className={`text-xl font-bold stat-number ${isOverBudget ? 'text-red-400' : remaining < data.allocated * 0.2 ? 'text-amber-400' : 'text-white'
                                            }`}>
                                            {formatShortVND(remaining)}
                                        </p>
                                    </div>
                                </div>

                                {/* Progress */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-slate-500">
                                        <span>Đã chi: {formatShortVND(data.spent)}</span>
                                        <span>Ngân sách: {formatShortVND(data.allocated)}</span>
                                    </div>
                                    <div className="progress-bar h-3 rounded-full">
                                        <div
                                            className={`progress-bar-fill rounded-full ${isOverBudget ? 'bg-red-500' : percent > 80 ? 'bg-amber-500' : key === 'tuDo' ? 'bg-emerald-500' : key === 'huongThu' ? 'bg-amber-400' : 'bg-blue-500'
                                                }`}
                                            style={{ width: `${Math.min(percent, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Expanded categories */}
                            {isExpanded && (
                                <div className="px-6 pb-6 pt-2 border-t border-slate-700/50 animate-fade-in">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Chi tiết danh mục</p>
                                    <div className="space-y-2">
                                        {data.categories.map((cat, j) => (
                                            <div key={j} className="flex items-center justify-between py-2">
                                                <span className="text-sm text-slate-300">{cat.name}</span>
                                                <span className="text-sm font-medium text-slate-400 stat-number">{formatVND(cat.amount)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Freedom Tip */}
            <div className="glass-card p-5 border-l-4 border-emerald-500 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-emerald-400 mb-1">💡 Mẹo từ Naval Ravikant</p>
                        <p className="text-sm text-slate-400 italic">
                            &ldquo;Wealth is assets that earn while you sleep.&rdquo; — Tài sản thực sự là thứ sinh lời ngay cả khi bạn ngủ.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
