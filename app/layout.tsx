import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';

const beVietnam = Be_Vietnam_Pro({ variable: '--font-app', subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  title: 'Ôn Tập Tin Học Ứng Dụng',
  description: 'Thi thử và ôn tập 140 câu hỏi Tin học ứng dụng có đáp án, lời giải chi tiết.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body className={beVietnam.variable}>{children}</body></html>;
}
