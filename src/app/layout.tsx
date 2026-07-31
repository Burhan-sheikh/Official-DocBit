import './globals.css';
import type { ReactNode } from 'react';
export const metadata = { title: 'DocBit Phase 1', description: 'Backend verification tools' };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
