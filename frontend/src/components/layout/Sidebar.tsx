import { Home, FileText, Upload, Search, Settings, Tags, BarChart3, Archive } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/badge';

const navigationItems = [
    {
        title: 'Dashboard',
        href: '/',
        icon: Home
    },
    {
        title: 'All Notes',
        href: '/notes',
        icon: FileText,
        badge: '24'
    },
    {
        title: 'Upload Document',
        href: '/upload',
        icon: Upload
    },
    {
        title: 'Search',
        href: '/search',
        icon: Search
    },
    {
        title: 'Tags',
        href: '/tags',
        icon: Tags,
        badge: '15'
    },
    {
        title: 'Analytics',
        href: '/analytics',
        icon: BarChart3
    },
    {
        title: 'Archive',
        href: '/archive',
        icon: Archive
    }
];

const bottomItems = [
    {
        title: 'Settings',
        href: '/settings',
        icon: Settings
    }
];

export const Sidebar = () => {
    const location = useLocation();

    const isActive = (href: string) => {
        if (href === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(href);
    };

    return (
        <aside className='w-64 border-r bg-background flex flex-col'>
            <div className='flex-1 p-4'>
                <nav className='space-y-2'>
                    {navigationItems.map(item => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                to={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                    active
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                )}
                            >
                                <Icon className='h-4 w-4 flex-shrink-0' />
                                <span className='flex-1'>{item.title}</span>
                                {item.badge && (
                                    <Badge
                                        variant={active ? 'secondary' : 'outline'}
                                        className='ml-auto text-xs'
                                    >
                                        {item.badge}
                                    </Badge>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className='border-t p-4'>
                <nav className='space-y-2'>
                    {bottomItems.map(item => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                to={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                                    active
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                )}
                            >
                                <Icon className='h-4 w-4 flex-shrink-0' />
                                <span>{item.title}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </aside>
    );
};
