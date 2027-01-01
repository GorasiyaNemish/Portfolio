import { MY_EXPERIENCE } from '@/lib/data';
import AnimatedListSection from './AnimatedListSection';

export default function Experiences() {
    return (
        <AnimatedListSection
            id="my-experience"
            title="Experience"
            items={MY_EXPERIENCE}
        />
    );
}
