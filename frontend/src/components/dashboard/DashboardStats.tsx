import { FileText, Database, Upload, Activity } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { NoteStats } from '../../types/note';

interface DashboardStatsProps {
    stats: NoteStats;
}

export const DashboardStats = ({ stats }: DashboardStatsProps) => {
    const statItems = [
        {
            title: 'Total Notes',
            value: stats.totalNotes,
            description: 'All notes in your collection',
            icon: FileText,
            color: 'text-blue-600'
        },
        {
            title: 'Text Notes',
            value: stats.textNotes,
            description: 'Hand-written notes',
            icon: FileText,
            color: 'text-green-600'
        },
        {
            title: 'Document Notes',
            value: stats.documentNotes,
            description: 'Uploaded documents',
            icon: Upload,
            color: 'text-purple-600'
        },
        {
            title: 'AI Extracted',
            value: stats.extractedNotes,
            description: 'AI-processed data',
            icon: Database,
            color: 'text-orange-600'
        }
    ];

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {statItems.map(item => {
                const Icon = item.icon;

                return (
                    <Card key={item.title}>
                        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <CardTitle className='text-sm font-medium'>{item.title}</CardTitle>
                            <Icon className={`h-4 w-4 ${item.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className='text-2xl font-bold'>{item.value}</div>
                            <CardDescription className='text-xs text-muted-foreground'>
                                {item.description}
                            </CardDescription>
                        </CardContent>
                    </Card>
                );
            })}

            <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                    <CardTitle className='text-sm font-medium'>Recent Activity</CardTitle>
                    <Activity className='h-4 w-4 text-red-600' />
                </CardHeader>
                <CardContent>
                    <div className='text-2xl font-bold'>{stats.recentActivity}</div>
                    <CardDescription className='text-xs text-muted-foreground'>
                        Notes modified this week
                    </CardDescription>
                </CardContent>
            </Card>
        </div>
    );
};
