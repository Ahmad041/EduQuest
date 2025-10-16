import { Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const spinnerVariants = cva('animate-spin text-primary', {
    variants: {
        size: {
            default: 'h-8 w-8',
            sm: 'h-4 w-4',
            lg: 'h-16 w-16',
            icon: 'h-5 w-5',
        },
    },
    defaultVariants: {
        size: 'default',
    },
});

type SpinnerProps = VariantProps<typeof spinnerVariants>;

// Buat komponen Spinner
const Spinner = ({ size }: SpinnerProps) => {
    return (
        <div role="status">
            <Loader2 className={cn(spinnerVariants({ size }))} />
            <span className="sr-only">Loading...</span>
        </div>
    );
};

export { Spinner, spinnerVariants };
