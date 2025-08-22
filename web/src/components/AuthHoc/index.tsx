import { isUserLoggedIn } from '@/utils/methods';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const withAuth = (WrappedComponent: any) => {
    return (props: any) => {
        const router = useRouter();
        const isAuthenticated = isUserLoggedIn()

        useEffect(() => {
            if (!isAuthenticated) {
                router.replace('/login');
            }
        }, [isAuthenticated]);

        if (!isAuthenticated) {
            return null;
        }

        return <WrappedComponent {...props} />;
    };
};

export default withAuth;
