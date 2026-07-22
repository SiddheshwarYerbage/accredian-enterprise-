import './globals.css';

export const metadata = {
  title: 'Accredian Enterprise',
  description: 'Premium enterprise solutions platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[var(--background)] text-[var(--foreground)] min-h-screen">
        {children}
      </body>
    </html>
  );
}
