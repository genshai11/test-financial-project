// === Firestore Document Types ===

export type Currency = 'VND' | 'USD';

export type AccountType = 'cash' | 'bank' | 'investment' | 'ewallet';

export type TransactionStatus = 'uncategorized' | 'categorized';

export type TransactionCategory =
    | 'chi-phi-song'    // Cost of Living
    | 'mua-thoi-gian'   // Buying Time
    | 'tro-choi-dia-vi' // Status Game
    | 'income';

export type BudgetBucket = 'sinhTon' | 'huongThu' | 'tuDo';

// === Documents ===

export interface UserProfile {
    uid: string;
    displayName: string;
    email: string;
    targetFreedomMonths: number;
    currency: Currency;
    createdAt: string;
}

export interface Account {
    id?: string;
    userId: string;
    name: string;
    type: AccountType;
    balance: number;
    icon: string;
    createdAt: string;
}

export interface Transaction {
    id?: string;
    userId: string;
    accountId: string;
    amount: number;
    category: TransactionCategory | null;
    bucket: BudgetBucket | null;
    description: string;
    date: string;
    status: TransactionStatus;
    createdAt: string;
}

export interface Budget {
    id?: string;
    userId: string;
    month: string; // YYYY-MM
    totalIncome: number;
    buckets: {
        sinhTon: number;   // Sinh tồn — Survival
        huongThu: number;   // Hưởng thụ — Enjoyment
        tuDo: number;       // Tự do — Freedom
    };
    createdAt: string;
}

export interface BudgetAllocation {
    id?: string;
    userId: string;
    budgetId: string;
    bucket: BudgetBucket;
    category: string;
    allocated: number;
    spent: number;
}

// === UI Helpers ===

export const BUCKET_CONFIG: Record<BudgetBucket, { label: string; emoji: string; color: string; bgColor: string }> = {
    sinhTon: {
        label: 'Sinh tồn',
        emoji: '🏠',
        color: 'text-blue-400',
        bgColor: 'bg-blue-500/20',
    },
    huongThu: {
        label: 'Hưởng thụ',
        emoji: '✨',
        color: 'text-amber-400',
        bgColor: 'bg-amber-500/20',
    },
    tuDo: {
        label: 'Tự do',
        emoji: '🚀',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/20',
    },
};

export const CATEGORY_CONFIG: Record<TransactionCategory, { label: string; emoji: string; bucket: BudgetBucket | null }> = {
    'chi-phi-song': { label: 'Chi phí sống', emoji: '🏠', bucket: 'sinhTon' },
    'mua-thoi-gian': { label: 'Mua thời gian', emoji: '⏰', bucket: 'tuDo' },
    'tro-choi-dia-vi': { label: 'Trò chơi địa vị', emoji: '⚠️', bucket: 'huongThu' },
    'income': { label: 'Thu nhập', emoji: '💰', bucket: null },
};
