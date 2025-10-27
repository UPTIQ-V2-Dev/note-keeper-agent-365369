import { formatDistanceToNow } from 'date-fns';
import { FileText, Database, Upload, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Note } from '../../types/note';

interface RecentNotesProps {
    notes: Note[];
}

export const RecentNotes = ({ notes }: RecentNotesProps) => {
    const getTypeIcon = (type: Note['type']) => {
        switch (type) {
            case 'text':
                return FileText;
            case 'document':
                return Upload;
            case 'extracted':
                return Database;
            default:
                return FileText;
        }
    };

    const getTypeColor = (type: Note['type']) => {
        switch (type) {
            case 'text':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            case 'document':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            case 'extracted':
                return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
        }
    };

    const truncateContent = (content: string, maxLength: number = 120) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + '...';
    };

    return (
        <Card>
            <CardHeader className='flex flex-row items-center justify-between'>
                <div>
                    <CardTitle>Recent Notes</CardTitle>
                    <CardDescription>Your latest notes and documents</CardDescription>
                </div>
                <Button
                    variant='ghost'
                    size='sm'
                    asChild
                >
                    <Link to='/notes'>
                        View All
                        <ExternalLink className='ml-2 h-4 w-4' />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className='space-y-4'>
                    {notes.length === 0 ? (
                        <div className='text-center py-8 text-muted-foreground'>
                            <FileText className='h-12 w-12 mx-auto mb-4 opacity-50' />
                            <p>No notes yet</p>
                            <p className='text-sm'>Create your first note to get started</p>
                        </div>
                    ) : (
                        notes.map(note => {
                            const TypeIcon = getTypeIcon(note.type);

                            return (
                                <div
                                    key={note.id}
                                    className='flex items-start gap-3 p-3 rounded-lg border hover:bg-accent transition-colors'
                                >
                                    <div className='flex-shrink-0 mt-1'>
                                        <TypeIcon className='h-4 w-4 text-muted-foreground' />
                                    </div>

                                    <div className='flex-1 min-w-0'>
                                        <div className='flex items-start justify-between gap-2 mb-2'>
                                            <Link
                                                to={`/notes/${note.id}`}
                                                className='font-medium text-sm hover:text-primary truncate'
                                            >
                                                {note.title}
                                            </Link>
                                            <span className='text-xs text-muted-foreground flex-shrink-0'>
                                                {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                                            </span>
                                        </div>

                                        <p className='text-sm text-muted-foreground mb-2'>
                                            {truncateContent(note.content)}
                                        </p>

                                        <div className='flex items-center gap-2 flex-wrap'>
                                            <Badge
                                                variant='secondary'
                                                className={`text-xs ${getTypeColor(note.type)}`}
                                            >
                                                {note.type}
                                            </Badge>

                                            {note.tags.slice(0, 3).map(tag => (
                                                <Badge
                                                    key={tag}
                                                    variant='outline'
                                                    className='text-xs'
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}

                                            {note.tags.length > 3 && (
                                                <Badge
                                                    variant='outline'
                                                    className='text-xs'
                                                >
                                                    +{note.tags.length - 3} more
                                                </Badge>
                                            )}

                                            {note.extractedData && (
                                                <Badge
                                                    variant='secondary'
                                                    className='text-xs bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                                                >
                                                    AI Extracted
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </CardContent>
        </Card>
    );
};
