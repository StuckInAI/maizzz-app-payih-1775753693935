import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MAIZ - Table Booking',
  description: 'Reserve your perfect table at the best restaurants',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
