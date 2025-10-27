import { ReactNode, useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { cn } from '../../lib/utils';

interface MainLayoutProps {
    children: ReactNode;
    className?: string;
}

export const MainLayout = ({ children, className }: MainLayoutProps) => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className='min-h-screen bg-background'>
            <div className='flex'>
                <Sidebar />

                <div className='flex-1 flex flex-col'>
                    <Header
                        searchValue={searchQuery}
                        onSearchChange={setSearchQuery}
                    />

                    <main className={cn('flex-1 overflow-auto', className)}>{children}</main>
                </div>
            </div>
        </div>
    );
};
