import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
    title: 'Freedom Compass 🧭 | Tự Do Tài Chính',
    description: 'Theo dõi hành trình tự do tài chính. Quản lý chi tiêu thông minh với 3 hũ ngân sách.',
    keywords: ['tự do tài chính', 'quản lý chi tiêu', 'ngân sách', 'freedom compass'],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body className="min-h-screen bg-surface-900 text-slate-100 antialiased">
                <AuthProvider>
                    <Navbar />
                    <main className="lg:ml-64 pb-20 lg:pb-0 min-h-screen">
                        {children}
                    </main>
                </AuthProvider>
            </body>
        </html>
    );
}
