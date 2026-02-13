
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Valentine for UTSHA',
    description: 'A special question for a special person',
}

import { Outfit, Dancing_Script, Pixelify_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing' });
const pixelifySans = Pixelify_Sans({ subsets: ['latin'], variable: '--font-pixel', weight: ['400', '500', '600', '700'] });

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning={true}>
            <body className={`${outfit.variable} ${dancingScript.variable} ${pixelifySans.variable}`} suppressHydrationWarning={true}>{children}</body>
        </html>
    );

}
