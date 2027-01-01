import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/** Use the existing project copy for cards and search descriptions. */
export function getProjectSummary(description: string) {
    return description
        .split(/<br\s*\/?\s*>/i)[0]
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}
