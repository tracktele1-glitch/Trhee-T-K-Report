'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface MainLayoutProps {
    children: React.ReactNode;
    user?: { displayName: string; avatarUrl?: string };
}

const MainLayout = ({ children, user }: MainLayoutProps) => {
    return (
        <div className="flex h-screen bg-dark-50 dark:bg-dark-950">
            <Sidebar user={user} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Topbar />
                <main className="flex-1 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export { MainLayout };
