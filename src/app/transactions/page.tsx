'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef, TouchEvent } from 'react';
import { ArrowLeftRight, Inbox, CheckCircle2, SkipForward, AlertTriangle } from 'lucide-react';
import { CATEGORY_CONFIG, TransactionCategory } from '@/types';

interface DemoTransaction {
    id: string;
    description: string;
    amount: number;
    date: string;
    accountName: string;
    category: TransactionCategory | null;
    status: 'uncategorized' | 'categorized';
}

const DEMO_UNCATEGORIZED: DemoTransaction[] = [
    { id: 'u1', description: 'Grab - Di chuyển', amount: -45000, date: '2026-02-17', accountName: 'Vietcombank', category: null, status: 'uncategorized' },
    { id: 'u2', description: 'Circle K', amount: -85000, date: '2026-02-17', accountName: 'Tiền mặt', category: null, status: 'uncategorized' },
    { id: 'u3', description: 'Kindle Unlimited', amount: -119000, date: '2026-02-16', accountName: 'Vietcombank', category: null, status: 'uncategorized' },
    { id: 'u4', description: 'Phở Lý Quốc Sư', amount: -55000, date: '2026-02-16', accountName: 'Tiền mặt', category: null, status: 'uncategorized' },
    { id: 'u5', description: 'Nike Air Max', amount: -3200000, date: '2026-02-15', accountName: 'Vietcombank', category: null, status: 'uncategorized' },
];

const DEMO_CATEGORIZED: DemoTransaction[] = [
    { id: 'c1', description: 'Tiền nhà tháng 2', amount: -8000000, date: '2026-02-15', accountName: 'Vietcombank', category: 'chi-phi-song', status: 'categorized' },
    { id: 'c2', description: 'Lương tháng 2', amount: 35000000, date: '2026-02-14', accountName: 'Vietcombank', category: 'income', status: 'categorized' },
    { id: 'c3', description: 'Sách "Psychology of Money"', amount: -250000, date: '2026-02-13', accountName: 'Tiền mặt', category: 'mua-thoi-gian', status: 'categorized' },
];

function formatVND(amount: number) {
    return Math.abs(amount).toLocaleString('vi-VN') + ' ₫';
}

export default function TransactionsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const [tab, setTab] = useState<'inbox' | 'all'>('inbox');
    const [uncategorized, setUncategorized] = useState(DEMO_UNCATEGORIZED);
    const [categorized, setCategorized] = useState(DEMO_CATEGORIZED);
    const [swipeX, setSwipeX] = useState(0);
    const [swiping, setSwiping] = useState(false);
    const touchStart = useRef(0);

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

    const currentCard = uncategorized[0];

    const handleTouchStart = (e: TouchEvent) => {
        touchStart.current = e.touches[0].clientX;
        setSwiping(true);
    };

    const handleTouchMove = (e: TouchEvent) => {
        if (!swiping) return;
        const diff = e.touches[0].clientX - touchStart.current;
        setSwipeX(diff);
    };

    const handleTouchEnd = () => {
        setSwiping(false);
        if (Math.abs(swipeX) > 100 && currentCard) {
            const category: TransactionCategory = swipeX > 0 ? 'mua-thoi-gian' : 'tro-choi-dia-vi';
            categorizeTransaction(currentCard.id, category);
        }
        setSwipeX(0);
    };

    const categorizeTransaction = (id: string, category: TransactionCategory) => {
        const tx = uncategorized.find((t) => t.id === id);
        if (!tx) return;
        setUncategorized((prev) => prev.filter((t) => t.id !== id));
        setCategorized((prev) => [{ ...tx, category, status: 'categorized' as const }, ...prev]);
    };

    const skipTransaction = () => {
        if (!currentCard) return;
        setUncategorized((prev) => [...prev.slice(1), prev[0]]);
    };

    return (
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="animate-fade-in">
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                    <ArrowLeftRight className="w-6 h-6 text-emerald-400" />
                    Giao dịch
                </h1>
                <p className="text-slate-400 mt-1 text-sm">Phân loại chi tiêu vào 3 hũ ngân sách</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
                <button
                    onClick={() => setTab('inbox')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'inbox'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'text-slate-400 hover:text-white border border-transparent'
                        }`}
                >
                    <Inbox className="w-4 h-4 inline mr-2" />
                    Hộp thư ({uncategorized.length})
                </button>
                <button
                    onClick={() => setTab('all')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === 'all'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'text-slate-400 hover:text-white border border-transparent'
                        }`}
                >
                    <CheckCircle2 className="w-4 h-4 inline mr-2" />
                    Đã phân loại ({categorized.length})
                </button>
            </div>

            {/* Inbox Tab — Swipeable Cards */}
            {tab === 'inbox' && (
                <div className="space-y-6 animate-slide-up">
                    {uncategorized.length === 0 ? (
                        <div className="glass-card p-12 text-center">
                            <div className="text-5xl mb-4">🎉</div>
                            <h3 className="text-xl font-bold text-white mb-2">Tuyệt vời!</h3>
                            <p className="text-slate-400">Tất cả giao dịch đã được phân loại</p>
                        </div>
                    ) : (
                        <>
                            {/* Swipe hints */}
                            <div className="flex items-center justify-between text-xs text-slate-500 px-4">
                                <span className="flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3 text-amber-500" />
                                    ← Trò chơi địa vị
                                </span>
                                <span className="flex items-center gap-1">
                                    Mua thời gian →
                                    <span className="text-emerald-400">⏰</span>
                                </span>
                            </div>

                            {/* Card Stack */}
                            <div className="relative h-64">
                                {/* Background cards */}
                                {uncategorized.slice(1, 3).map((tx, i) => (
                                    <div
                                        key={tx.id}
                                        className="absolute inset-0 glass-card p-6"
                                        style={{
                                            transform: `scale(${1 - (i + 1) * 0.04}) translateY(${(i + 1) * 8}px)`,
                                            opacity: 1 - (i + 1) * 0.15,
                                            zIndex: 10 - i,
                                        }}
                                    />
                                ))}

                                {/* Active card */}
                                {currentCard && (
                                    <div
                                        className="absolute inset-0 glass-card p-6 cursor-grab active:cursor-grabbing swipe-card z-20"
                                        style={{
                                            transform: `translateX(${swipeX}px) rotate(${swipeX * 0.05}deg)`,
                                        }}
                                        onTouchStart={handleTouchStart}
                                        onTouchMove={handleTouchMove}
                                        onTouchEnd={handleTouchEnd}
                                    >
                                        {/* Swipe overlay */}
                                        {swipeX > 50 && (
                                            <div className="absolute inset-0 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
                                                <span className="text-emerald-400 text-lg font-bold">⏰ Mua thời gian</span>
                                            </div>
                                        )}
                                        {swipeX < -50 && (
                                            <div className="absolute inset-0 rounded-2xl bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-center">
                                                <span className="text-amber-400 text-lg font-bold">⚠️ Trò chơi địa vị</span>
                                            </div>
                                        )}

                                        <div className={`${Math.abs(swipeX) > 50 ? 'opacity-20' : ''} transition-opacity`}>
                                            <p className="text-xs text-slate-500 mb-2">{currentCard.date} • {currentCard.accountName}</p>
                                            <h3 className="text-xl font-bold text-white mb-4">{currentCard.description}</h3>
                                            <p className="text-3xl font-extrabold text-red-400 stat-number">
                                                -{formatVND(currentCard.amount)}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Action buttons */}
                            {currentCard && (
                                <div className="grid grid-cols-4 gap-2">
                                    <button
                                        onClick={() => categorizeTransaction(currentCard.id, 'chi-phi-song')}
                                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-all text-blue-400"
                                    >
                                        <span className="text-xl">🏠</span>
                                        <span className="text-xs font-medium">Chi phí sống</span>
                                    </button>
                                    <button
                                        onClick={() => categorizeTransaction(currentCard.id, 'mua-thoi-gian')}
                                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all text-emerald-400"
                                    >
                                        <span className="text-xl">⏰</span>
                                        <span className="text-xs font-medium">Mua thời gian</span>
                                    </button>
                                    <button
                                        onClick={() => categorizeTransaction(currentCard.id, 'tro-choi-dia-vi')}
                                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition-all text-amber-400"
                                    >
                                        <span className="text-xl">⚠️</span>
                                        <span className="text-xs font-medium">Địa vị</span>
                                    </button>
                                    <button
                                        onClick={skipTransaction}
                                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-700/30 border border-slate-700/50 hover:bg-slate-700/50 transition-all text-slate-400"
                                    >
                                        <SkipForward className="w-5 h-5" />
                                        <span className="text-xs font-medium">Bỏ qua</span>
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}

            {/* All Transactions Tab */}
            {tab === 'all' && (
                <div className="space-y-2 animate-slide-up">
                    {categorized.map((tx) => {
                        const catConfig = tx.category ? CATEGORY_CONFIG[tx.category] : null;
                        return (
                            <div
                                key={tx.id}
                                className="flex items-center justify-between p-4 glass-card"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-800/60 flex items-center justify-center text-lg">
                                        {catConfig?.emoji || '❓'}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-200">{tx.description}</p>
                                        <p className="text-xs text-slate-500">
                                            {tx.date} • {tx.accountName}
                                            {catConfig && (
                                                <span className="ml-2 text-emerald-400">• {catConfig.label}</span>
                                            )}
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`text-sm font-bold stat-number ${tx.amount > 0 ? 'text-emerald-400' : 'text-slate-300'
                                        }`}
                                >
                                    {tx.amount > 0 ? '+' : '-'}{formatVND(tx.amount)}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
