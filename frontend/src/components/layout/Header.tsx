import { Search, Bell, Settings, FileText, PlusCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

interface HeaderProps {
    onSearchChange?: (query: string) => void;
    searchValue?: string;
}

export const Header = ({ onSearchChange, searchValue }: HeaderProps) => {
    return (
        <header className='h-16 border-b bg-background flex items-center justify-between px-4 lg:px-6'>
            <div className='flex items-center gap-4 flex-1'>
                <div className='flex items-center gap-2'>
                    <FileText className='h-6 w-6 text-primary' />
                    <h1 className='text-xl font-bold'>Notes Keeper</h1>
                </div>

                <div className='flex-1 max-w-md'>
                    <div className='relative'>
                        <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
                        <Input
                            placeholder='Search notes, tags, or content...'
                            className='pl-10'
                            value={searchValue}
                            onChange={e => onSearchChange?.(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className='flex items-center gap-2'>
                <Button
                    size='sm'
                    className='gap-2'
                >
                    <PlusCircle className='h-4 w-4' />
                    New Note
                </Button>

                <Button
                    variant='ghost'
                    size='sm'
                    className='relative'
                >
                    <Bell className='h-4 w-4' />
                    <Badge
                        variant='destructive'
                        className='absolute -top-1 -right-1 h-4 w-4 p-0 text-xs'
                    >
                        3
                    </Badge>
                </Button>

                <Button
                    variant='ghost'
                    size='sm'
                >
                    <Settings className='h-4 w-4' />
                </Button>
            </div>
        </header>
    );
};
