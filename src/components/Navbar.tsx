'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
    LayoutDashboard,
    ArrowLeftRight,
    PiggyBank,
    Wallet,
    BarChart3,
    LogOut,
    Compass,
} from 'lucide-react';

const navItems = [
    { href: '/', label: 'Tổng quan', icon: LayoutDashboard },
    { href: '/transactions', label: 'Giao dịch', icon: ArrowLeftRight },
    { href: '/budget', label: 'Ngân sách', icon: PiggyBank },
    { href: '/accounts', label: 'Tài khoản', icon: Wallet },
    { href: '/reports', label: 'Báo cáo', icon: BarChart3 },
];

export default function Navbar() {
    const pathname = usePathname();
    const { user, signOut } = useAuth();

    if (!user) return null;

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-64 border-r border-slate-800 bg-surface-900/95 backdrop-blur-xl z-50">
                <div className="p-6 border-b border-slate-800">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-lg">
                            <Compass className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white tracking-tight">Freedom</h1>
                            <p className="text-xs text-emerald-400 font-medium -mt-0.5">Compass 🧭</p>
                        </div>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-emerald-500/15 text-emerald-400 shadow-sm'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : ''}`} />
                                {item.label}
                                {isActive && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-4 py-2 mb-2">
                        <div className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center text-white text-xs font-bold">
                            {user.displayName?.[0] || user.email?.[0] || '?'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{user.displayName || 'User'}</p>
                            <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={signOut}
                        className="flex items-center gap-3 px-4 py-2.5 w-full rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                    >
                        <LogOut className="w-4 h-4" />
                        Đăng xuất
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Nav */}
            <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-900/95 backdrop-blur-xl border-t border-slate-800 z-50 safe-area-bottom">
                <div className="flex items-center justify-around px-2 py-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${isActive
                                        ? 'text-emerald-400'
                                        : 'text-slate-500 hover:text-slate-300'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : ''}`} />
                                <span>{item.label}</span>
                                {isActive && (
                                    <div className="w-1 h-1 rounded-full bg-emerald-400 -mt-0.5" />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
