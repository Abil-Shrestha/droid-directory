"use client"
import PatternBorderDroids from '@/components/projects/pattern-border-droids';
import DroidCardDroids from '@/components/projects/droid-card-droids';
import { droids } from '@/components/droids/droids-data';

export default function Home() {
    return (
        <>
        <div className='px-6 py-8 md:px-8 md:py-10 lg:px-12 lg:py-12'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                {droids.map((item, index) => (
                    <DroidCardDroids key={index} project={item} locked={index !== 0} />
                ))}
            </div>
        </div>
        <PatternBorderDroids />
        </>
    );
}
