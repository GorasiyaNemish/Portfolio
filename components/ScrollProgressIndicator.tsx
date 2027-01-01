'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollProgressIndicator() {
    const bar = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const height =
                document.documentElement.scrollHeight - window.innerHeight;
            if (bar.current)
                bar.current.style.transform = `scaleX(${height > 0 ? Math.min(1, window.scrollY / height) : 0})`;
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const resize = new ResizeObserver(onScroll);
        resize.observe(document.body);
        window.addEventListener('scroll', onScroll, { passive: true });
        update();
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            window.removeEventListener('scroll', onScroll);
        };
    }, [pathname]);
    return <div className="reading-progress" ref={bar} aria-hidden="true" />;
}
