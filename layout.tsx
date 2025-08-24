import './globals.css';
import React from 'react';

export const metadata = {
  title: 'AI Prompt Store',
  description: 'Discover and manage AI prompts',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="p-4 bg-blue-600 text-white text-xl font-bold">AI Prompt Store</header>
        <main className="p-6">{children}</main>
        <footer className="p-4 mt-8 text-center text-sm text-gray-500 border-t">
          © {new Date().getFullYear()} AI Prompt Store. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
