"use client";

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Application } from '@splinetool/runtime';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-neutral-900/50 animate-pulse" />,
});

interface SplineWrapperProps {
    scene: string;
    className?: string;
    onLoad?: (spline: Application) => void;
}

export default function SplineWrapper({ scene, className, onLoad }: SplineWrapperProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const splineRef = useRef<Application | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleLoad = (spline: Application) => {
        splineRef.current = spline;
        setIsLoaded(true);
        if (onLoad) onLoad(spline);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (splineRef.current) {
                        if (entry.isIntersecting) {
                            // console.log('Spline playing');
                            // Use try-catch because sometimes the instance might not be fully ready or methods might differ
                            try {
                                // @ts-ignore - The types for react-spline might not perfectly match the runtime instance
                                if (typeof splineRef.current.play === 'function') {
                                    // @ts-ignore
                                    splineRef.current.play();
                                }
                            } catch (e) {
                                console.error("Error playing spline:", e);
                            }
                        } else {
                            // console.log('Spline stopped');
                            try {
                                // @ts-ignore
                                if (typeof splineRef.current.stop === 'function') {
                                    // @ts-ignore
                                    splineRef.current.stop();
                                }
                            } catch (e) {
                                console.error("Error stopping spline:", e);
                            }
                        }
                    }
                });
            },
            {
                threshold: 0.1, // Trigger when 10% of the component is visible
            }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => {
            if (containerRef.current) {
                observer.unobserve(containerRef.current);
            }
        };
    }, [isLoaded]);

    return (
        <div ref={containerRef} className={className}>
            <Spline
                scene={scene}
                className="w-full h-full"
                onLoad={handleLoad}
            />
        </div>
    );
}
