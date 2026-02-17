'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
    Compass,
    TrendingUp,
    TrendingDown,
    Target,
    ArrowRight,
    Wallet,
    PiggyBank,
    ArrowLeftRight,
} from 'lucide-react';
import { BUCKET_CONFIG } from '@/types';

// Demo data — replace with Firestore queries
const DEMO_DATA = {
    totalAssets: 450000000,
    monthlyExpenses: 18000000,
    targetMonths: 24,
    recentTransactions: [
        { id: '1', description: 'Tiền nhà tháng 2', amount: -8000000, category: 'chi-phi-song', date: '2026-02-15' },
        { id: '2', description: 'Lương tháng 2', amount: 35000000, category: 'income', date: '2026-02-14' },
        { id: '3', description: 'Cà phê Highlands', amount: -65000, category: 'tro-choi-dia-vi', date: '2026-02-14' },
        { id: '4', description: 'Sách "Psychology of Money"', amount: -250000, category: 'mua-thoi-gian', date: '2026-02-13' },
    ],
    bucketSpending: {
        sinhTon: { allocated: 12000000, spent: 9500000 },
        huongThu: { allocated: 3000000, spent: 1200000 },
        tuDo: { allocated: 3000000, spent: 800000 },
    },
    accounts: [
        { name: 'Vietcombank', balance: 120000000, icon: '🏦' },
        { name: 'Tiền mặt', balance: 15000000, icon: '💵' },
        { name: 'Chứng khoán VNDirect', balance: 315000000, icon: '📈' },
    ],
};

function formatVND(amount: number): string {
    const absAmount = Math.abs(amount);
    if (absAmount >= 1000000) {
        return `${(amount / 1000000).toFixed(1)}M`;
    }
    if (absAmount >= 1000) {
        return `${(amount / 1000).toFixed(0)}K`;
    }
    return amount.toLocaleString('vi-VN');
}

function formatFullVND(amount: number): string {
    return amount.toLocaleString('vi-VN') + ' ₫';
}

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading || !mounted) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!user) return null;

    const freedomMonths = Math.floor(DEMO_DATA.totalAssets / DEMO_DATA.monthlyExpenses);
    const progressPercent = Math.min((freedomMonths / DEMO_DATA.targetMonths) * 100, 100);

    return (
        <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between animate-fade-in">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-white">
                        Xin chào, {user.displayName?.split(' ')[0] || 'bạn'} 👋
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Hành trình tự do tài chính của bạn</p>
                </div>
                <div className="w-12 h-12 rounded-2xl gradient-brand flex items-center justify-center shadow-lg glow-emerald">
                    <Compass className="w-6 h-6 text-white" />
                </div>
            </div>

            {/* Freedom Runway Card — Hero */}
            <div className="glass-card p-6 lg:p-8 glow-emerald animate-slide-up">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Runway Tự do</p>
                        <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-5xl lg:text-6xl font-extrabold gradient-text stat-number">{freedomMonths}</span>
                            <span className="text-xl text-slate-400 font-medium">tháng</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 text-sm font-medium">
                        <Target className="w-4 h-4" />
                        Mục tiêu: {DEMO_DATA.targetMonths} tháng
                    </div>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Tiến trình đến mục tiêu</span>
                        <span className="text-emerald-400 font-semibold">{progressPercent.toFixed(0)}%</span>
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-bar-fill gradient-brand"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-700/50">
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Tổng tài sản</p>
                        <p className="text-lg font-bold text-white mt-1 stat-number flex items-center gap-1.5">
                            <TrendingUp className="w-4 h-4 text-emerald-400" />
                            {formatFullVND(DEMO_DATA.totalAssets)}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Chi tiêu / tháng</p>
                        <p className="text-lg font-bold text-white mt-1 stat-number flex items-center gap-1.5">
                            <TrendingDown className="w-4 h-4 text-red-400" />
                            {formatFullVND(DEMO_DATA.monthlyExpenses)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Two Column Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Budget Buckets Summary */}
                <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <PiggyBank className="w-5 h-5 text-emerald-400" />
                            3 Hũ Ngân sách
                        </h2>
                        <button
                            onClick={() => router.push('/budget')}
                            className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 transition-colors"
                        >
                            Chi tiết <ArrowRight className="w-3 h-3" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {(Object.keys(DEMO_DATA.bucketSpending) as Array<keyof typeof DEMO_DATA.bucketSpending>).map((key) => {
                            const config = BUCKET_CONFIG[key];
                            const data = DEMO_DATA.bucketSpending[key];
                            const percent = (data.spent / data.allocated) * 100;
                            return (
                                <div key={key} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className={`text-sm px-2 py-0.5 rounded-lg ${config.bgColor}`}>{config.emoji}</span>
                                            <span className="text-sm font-medium text-slate-300">{config.label}</span>
                                        </div>
                                        <span className="text-sm text-slate-400 stat-number">
                                            {formatVND(data.spent)} / {formatVND(data.allocated)}
                                        </span>
                                    </div>
                                    <div className="progress-bar">
                                        <div
                                            className={`progress-bar-fill ${percent > 90 ? 'bg-red-500' : percent > 70 ? 'bg-amber-500' : 'bg-emerald-500'
                                                }`}
                                            style={{ width: `${Math.min(percent, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Accounts Overview */}
                <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            <Wallet className="w-5 h-5 text-emerald-400" />
                            Tài khoản
                        </h2>
                        <button
                            onClick={() => router.push('/accounts')}
                            className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 transition-colors"
                        >
                            Tất cả <ArrowRight className="w-3 h-3" />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {DEMO_DATA.accounts.map((acc, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800/60 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{acc.icon}</span>
                                    <span className="text-sm font-medium text-slate-300">{acc.name}</span>
                                </div>
                                <span className="text-sm font-bold text-white stat-number">
                                    {formatFullVND(acc.balance)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <ArrowLeftRight className="w-5 h-5 text-emerald-400" />
                        Giao dịch gần đây
                    </h2>
                    <button
                        onClick={() => router.push('/transactions')}
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 transition-colors"
                    >
                        Xem tất cả <ArrowRight className="w-3 h-3" />
                    </button>
                </div>

                <div className="space-y-2">
                    {DEMO_DATA.recentTransactions.map((tx) => (
                        <div
                            key={tx.id}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/40 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${tx.amount > 0 ? 'bg-emerald-500/15' : 'bg-slate-700/50'
                                        }`}
                                >
                                    {tx.amount > 0 ? '💰' : tx.category === 'chi-phi-song' ? '🏠' : tx.category === 'mua-thoi-gian' ? '⏰' : '⚠️'}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-200">{tx.description}</p>
                                    <p className="text-xs text-slate-500">{tx.date}</p>
                                </div>
                            </div>
                            <span
                                className={`text-sm font-bold stat-number ${tx.amount > 0 ? 'text-emerald-400' : 'text-slate-300'
                                    }`}
                            >
                                {tx.amount > 0 ? '+' : ''}{formatVND(tx.amount)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
