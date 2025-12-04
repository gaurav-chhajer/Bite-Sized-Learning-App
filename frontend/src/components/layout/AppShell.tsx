
import { ReactNode } from 'react';
import NavBar from '../ui/NavBar';
import DarkModeToggle from '../ui/DarkModeToggle';

export const AppShell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background text-white">
    <NavBar />
    <main className="pt-24 pb-10 px-4 md:px-8 max-w-5xl mx-auto">
      <div className="flex justify-end">
        <DarkModeToggle />
      </div>
      {children}
    </main>
  </div>
);
