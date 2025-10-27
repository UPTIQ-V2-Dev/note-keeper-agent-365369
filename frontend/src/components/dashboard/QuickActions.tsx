import { PlusCircle, Upload, Search, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

export const QuickActions = () => {
    const actions = [
        {
            title: 'Create Note',
            description: 'Start writing a new note',
            icon: PlusCircle,
            href: '/notes/new',
            color: 'bg-blue-500 hover:bg-blue-600',
            iconColor: 'text-white'
        },
        {
            title: 'Upload Document',
            description: 'Extract data from files',
            icon: Upload,
            href: '/upload',
            color: 'bg-green-500 hover:bg-green-600',
            iconColor: 'text-white'
        },
        {
            title: 'Search Notes',
            description: 'Find existing content',
            icon: Search,
            href: '/search',
            color: 'bg-purple-500 hover:bg-purple-600',
            iconColor: 'text-white'
        },
        {
            title: 'View All Notes',
            description: 'Browse your collection',
            icon: FileText,
            href: '/notes',
            color: 'bg-orange-500 hover:bg-orange-600',
            iconColor: 'text-white'
        }
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Get started with common tasks</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='grid grid-cols-2 lg:grid-cols-4 gap-3'>
                    {actions.map(action => {
                        const Icon = action.icon;

                        return (
                            <Link
                                key={action.title}
                                to={action.href}
                            >
                                <Button
                                    variant='outline'
                                    className='h-auto p-4 flex flex-col items-center gap-2 w-full hover:bg-accent'
                                >
                                    <div className={`p-2 rounded-md ${action.color}`}>
                                        <Icon className={`h-5 w-5 ${action.iconColor}`} />
                                    </div>
                                    <div className='text-center'>
                                        <div className='font-medium text-sm'>{action.title}</div>
                                        <div className='text-xs text-muted-foreground'>{action.description}</div>
                                    </div>
                                </Button>
                            </Link>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
};
