'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Wallet, Plus, TrendingUp, Landmark, Banknote, BarChart3, X } from 'lucide-react';

interface AccountItem {
    id: string;
    name: string;
    type: string;
    balance: number;
    icon: string;
    change: number; // percent change this month
}

const DEMO_ACCOUNTS: AccountItem[] = [
    { id: '1', name: 'Vietcombank', type: 'bank', balance: 120000000, icon: '🏦', change: 2.3 },
    { id: '2', name: 'Tiền mặt', type: 'cash', balance: 15000000, icon: '💵', change: -5.1 },
    { id: '3', name: 'VNDirect - Chứng khoán', type: 'investment', balance: 315000000, icon: '📈', change: 8.4 },
    { id: '4', name: 'MoMo', type: 'ewallet', balance: 2500000, icon: '📱', change: 0 },
    { id: '5', name: 'Tiết kiệm Techcombank', type: 'bank', balance: 50000000, icon: '🏛️', change: 0.6 },
];

function formatVND(amount: number) {
    return amount.toLocaleString('vi-VN') + ' ₫';
}

const TYPE_LABELS: Record<string, { label: string; icon: typeof Wallet }> = {
    bank: { label: 'Ngân hàng', icon: Landmark },
    cash: { label: 'Tiền mặt', icon: Banknote },
    investment: { label: 'Đầu tư', icon: TrendingUp },
    ewallet: { label: 'Ví điện tử', icon: Wallet },
};

export default function AccountsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);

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

    const totalAssets = DEMO_ACCOUNTS.reduce((s, a) => s + a.balance, 0);
    const groupedAccounts = DEMO_ACCOUNTS.reduce((groups, acc) => {
        const type = acc.type;
        if (!groups[type]) groups[type] = [];
        groups[type].push(acc);
        return groups;
    }, {} as Record<string, AccountItem[]>);

    return (
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                        <Wallet className="w-6 h-6 text-emerald-400" />
                        Tài khoản
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Quản lý tất cả tài sản</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center gap-2 text-sm"
                >
                    <Plus className="w-4 h-4" />
                    Thêm
                </button>
            </div>

            {/* Total Assets Card */}
            <div className="glass-card p-6 glow-emerald animate-slide-up">
                <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Tổng tài sản</p>
                <p className="text-4xl font-extrabold gradient-text mt-2 stat-number">{formatVND(totalAssets)}</p>
                <p className="text-sm text-emerald-400 mt-2 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    +4.2% so với tháng trước
                </p>
            </div>

            {/* Asset Distribution */}
            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Phân bổ tài sản
                </h3>
                <div className="flex rounded-xl overflow-hidden h-4 mb-4">
                    {Object.entries(groupedAccounts).map(([type, accounts], i) => {
                        const groupTotal = accounts.reduce((s, a) => s + a.balance, 0);
                        const percent = (groupTotal / totalAssets) * 100;
                        const colors = ['bg-emerald-500', 'bg-blue-500', 'bg-amber-500', 'bg-purple-500'];
                        return (
                            <div
                                key={type}
                                className={`${colors[i % colors.length]} transition-all duration-500`}
                                style={{ width: `${percent}%` }}
                                title={`${TYPE_LABELS[type]?.label}: ${percent.toFixed(1)}%`}
                            />
                        );
                    })}
                </div>
                <div className="flex flex-wrap gap-4">
                    {Object.entries(groupedAccounts).map(([type, accounts], i) => {
                        const groupTotal = accounts.reduce((s, a) => s + a.balance, 0);
                        const percent = (groupTotal / totalAssets) * 100;
                        const dotColors = ['bg-emerald-500', 'bg-blue-500', 'bg-amber-500', 'bg-purple-500'];
                        return (
                            <div key={type} className="flex items-center gap-2 text-sm">
                                <div className={`w-2.5 h-2.5 rounded-full ${dotColors[i % dotColors.length]}`} />
                                <span className="text-slate-400">{TYPE_LABELS[type]?.label}</span>
                                <span className="text-white font-medium">{percent.toFixed(1)}%</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Account Groups */}
            {Object.entries(groupedAccounts).map(([type, accounts], groupIdx) => {
                const TypeIcon = TYPE_LABELS[type]?.icon || Wallet;
                return (
                    <div key={type} className="space-y-3 animate-slide-up" style={{ animationDelay: `${0.15 + groupIdx * 0.05}s` }}>
                        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider flex items-center gap-2 px-1">
                            <TypeIcon className="w-4 h-4" />
                            {TYPE_LABELS[type]?.label || type}
                        </h3>
                        {accounts.map((acc) => (
                            <div
                                key={acc.id}
                                className="glass-card p-4 flex items-center justify-between hover:border-emerald-500/30 transition-all cursor-pointer"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-800/60 flex items-center justify-center text-2xl">
                                        {acc.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-white">{acc.name}</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">{TYPE_LABELS[acc.type]?.label}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-base font-bold text-white stat-number">{formatVND(acc.balance)}</p>
                                    {acc.change !== 0 && (
                                        <p className={`text-xs font-medium mt-0.5 ${acc.change > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                            {acc.change > 0 ? '+' : ''}{acc.change}%
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                );
            })}

            {/* Add Account Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="glass-card p-6 w-full max-w-md animate-slide-up">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white">Thêm tài khoản</h3>
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="text-slate-400 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-slate-400 mb-1.5 block">Tên tài khoản</label>
                                <input type="text" placeholder="VD: Vietcombank" className="input-dark" />
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 mb-1.5 block">Loại</label>
                                <select className="input-dark">
                                    <option value="bank">🏦 Ngân hàng</option>
                                    <option value="cash">💵 Tiền mặt</option>
                                    <option value="investment">📈 Đầu tư</option>
                                    <option value="ewallet">📱 Ví điện tử</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 mb-1.5 block">Số dư hiện tại</label>
                                <input type="number" placeholder="0" className="input-dark" />
                            </div>
                            <button className="btn-primary w-full mt-2">Thêm tài khoản</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
