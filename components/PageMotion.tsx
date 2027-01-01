'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Content is visible by default; motion is a progressive enhancement. */
export default function PageMotion({
    children,
}: {
    children: React.ReactNode;
}) {
    const scope = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    useGSAP(
        () => {
            const media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.utils
                    .toArray<HTMLElement>('[data-reveal]', scope.current!)
                    .forEach((element) => {
                        const variant = element.dataset.reveal;
                        gsap.fromTo(
                            element,
                            variant === 'line'
                                ? { scaleX: 0, transformOrigin: 'left' }
                                : {
                                      opacity: 0,
                                      x: variant === 'row' ? 18 : 0,
                                      y: variant === 'row' ? 0 : 28,
                                      scale: variant === 'image' ? 0.98 : 1,
                                  },
                            {
                                opacity: 1,
                                x: 0,
                                y: 0,
                                scale: 1,
                                scaleX: 1,
                                duration: variant === 'line' ? 1 : 0.8,
                                delay: Number(element.dataset.delay || 0),
                                ease: 'power3.out',
                                clearProps: 'transform,opacity,visibility',
                                scrollTrigger: {
                                    trigger: element,
                                    start: 'top 94%',
                                    once: true,
                                },
                            },
                        );
                    });

                const revealFocused = (event: FocusEvent) => {
                    const target =
                        event.target instanceof Element
                            ? event.target.closest<HTMLElement>('[data-reveal]')
                            : null;
                    if (target) {
                        gsap.killTweensOf(target);
                        gsap.set(target, {
                            clearProps: 'transform,opacity,visibility',
                        });
                    }
                };
                const container = scope.current;
                container?.addEventListener('focusin', revealFocused);
                return () =>
                    container?.removeEventListener('focusin', revealFocused);
            });
            return () => media.revert();
        },
        { scope, dependencies: [pathname], revertOnUpdate: true },
    );

    return <div ref={scope}>{children}</div>;
}
