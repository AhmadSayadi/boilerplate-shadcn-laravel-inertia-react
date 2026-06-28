import { Link } from '@inertiajs/react';
import { Command } from 'lucide-react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-background pt-6 sm:justify-center sm:pt-0">
            <div>
                <Link href="/">
                    <Command className="h-10 w-10 text-foreground" />
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden rounded-xl border bg-card px-6 py-4 shadow-sm sm:max-w-md">
                {children}
            </div>
        </div>
    );
}
