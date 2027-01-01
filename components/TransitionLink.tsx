import Link from 'next/link';
import { ComponentProps } from 'react';

// Native links preserve modified clicks, browser history, and prefetching.
export default function TransitionLink(props: ComponentProps<typeof Link>) {
    return <Link {...props} />;
}
