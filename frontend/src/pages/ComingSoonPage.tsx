import { Construction } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

interface ComingSoonPageProps {
    title: string;
    description?: string;
}

export const ComingSoonPage = ({ title, description }: ComingSoonPageProps) => {
    return (
        <MainLayout>
            <div className='flex items-center justify-center min-h-[calc(100vh-4rem)] p-6'>
                <Card className='w-full max-w-md'>
                    <CardHeader className='text-center'>
                        <div className='mx-auto mb-4 p-3 bg-muted rounded-full w-fit'>
                            <Construction className='h-8 w-8 text-muted-foreground' />
                        </div>
                        <CardTitle className='text-2xl'>{title}</CardTitle>
                        <CardDescription>
                            {description || 'This feature is currently under development and will be available soon.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className='text-center'>
                        <Button asChild>
                            <Link to='/'>Back to Dashboard</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </MainLayout>
    );
};
