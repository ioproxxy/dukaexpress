
import React from 'react';
import type { View } from '../types';
import { ChartBarIcon, ShoppingCartIcon, ArchiveBoxIcon, CurrencyDollarIcon } from './icons/Icons';

interface HeaderProps {
    activeView: View;
    setActiveView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
    const navItems: { view: View; label: string, icon: React.ReactNode }[] = [
        { view: 'dashboard', label: 'Dashboard', icon: <ChartBarIcon /> },
        { view: 'sales', label: 'Sales', icon: <ShoppingCartIcon /> },
        { view: 'inventory', label: 'Inventory', icon: <ArchiveBoxIcon /> },
        { view: 'debts', label: 'Debts', icon: <CurrencyDollarIcon /> },
    ];

    return (
        <header className="bg-primary shadow-md md:sticky md:top-0 md:z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <span className="text-2xl font-bold text-white">Duka Express</span>
                    </div>
                    <nav className="hidden md:flex space-x-4">
                        {navItems.map(item => (
                            <button
                                key={item.view}
                                onClick={() => setActiveView(item.view)}
                                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                    activeView === item.view
                                        ? 'bg-white text-primary'
                                        : 'text-primary-light hover:bg-primary-hover hover:text-white'
                                }`}
                            >
                                <span className="mr-2">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
            {/* Mobile navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 flex justify-around z-20">
                 {navItems.map(item => (
                    <button
                        key={item.view}
                        onClick={() => setActiveView(item.view)}
                        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs font-medium transition-colors ${
                            activeView === item.view
                                ? 'text-primary'
                                : 'text-muted hover:text-primary'
                        }`}
                    >
                        {item.icon}
                        <span className="mt-1">{item.label}</span>
                    </button>
                ))}
            </nav>
        </header>
    );
};

export default Header;
