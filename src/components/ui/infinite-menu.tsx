"use client";
import ImagePreview from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { GalleryItem, InfiniteGridMenu } from './infinite-menu-renderer';
import './InfiniteMenu.css';

const defaultItems = [
    {
        image: 'https://picsum.photos/900/900?grayscale',
        link: 'https://google.com/',
        title: '',
        description: ''
    }
];

export default function InfiniteMenu({ items = defaultItems, scale = 1.0 }: { items: GalleryItem[], scale?: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
    const [isMoving, setIsMoving] = useState(false);
    const [fallback, setFallback] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        let sketch: InfiniteGridMenu | null = null;

        const handleActiveItem = (index: number) => {
            setActiveItem(items[index] ?? defaultItems[0]);
        };

        if (!canvas || fallback) return;
        let disposed = false;
        let visibility: IntersectionObserver | undefined;
        const start = async () => {
            if (disposed) return;
            try {
                const { InfiniteGridMenu } = await import('./infinite-menu-renderer');
                if (disposed || sketch) return;
                sketch = new InfiniteGridMenu(
                    canvas,
                    items.length ? items : defaultItems,
                    handleActiveItem,
                    setIsMoving,
                    scale
                );
            } catch (error) {
                if (disposed) return;
                console.warn('Using static gallery preview', error);
                setFallback(true);
                return;
            }
            if (typeof IntersectionObserver === 'undefined') {
                sketch.setVisible(true);
            } else {
                visibility = new IntersectionObserver(entries => {
                    sketch?.setVisible(entries[entries.length - 1].isIntersecting);
                });
                visibility.observe(canvas);
            }
        };

        const preload = typeof IntersectionObserver !== 'undefined'
            ? new IntersectionObserver(entries => {
                if (entries.some(entry => entry.isIntersecting)) {
                    preload?.disconnect();
                    start();
                }
            }, { rootMargin: '400px 0px' })
            : null;
        if (preload) preload.observe(canvas);
        else start();

        const handleResize = () => {
            if (sketch) {
                sketch.resize();
            }
        };

        const handleContextLoss = () => setFallback(true);
        canvas.addEventListener('webglcontextlost', handleContextLoss);
        window.addEventListener('resize', handleResize);

        return () => {
            disposed = true;
            preload?.disconnect();
            canvas.removeEventListener('webglcontextlost', handleContextLoss);
            window.removeEventListener('resize', handleResize);
            visibility?.disconnect();
            sketch?.dispose();
        };
    }, [items, scale, fallback]);

    if (fallback) {
        const preview = activeItem ?? items[0] ?? defaultItems[0];
        return (
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <ImagePreview src={preview.image} alt="" fill unoptimized className="object-cover" />
                <h2 className="face-title active">{preview.title}</h2>
                <p className="face-description active">{preview.description}</p>
            </div>
        );
    }

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <canvas id="infinite-grid-menu-canvas" ref={canvasRef} />

            {activeItem && (
                <>
                    <h2 className={`face-title ${isMoving ? 'inactive' : 'active'}`}>{activeItem.title}</h2>

                    <p className={`face-description ${isMoving ? 'inactive' : 'active'}`}> {activeItem.description}</p>

                    {activeItem.link && activeItem.link !== '#' && (
                        <a
                            href={activeItem.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${activeItem.title} in a new tab`}
                            tabIndex={isMoving ? -1 : 0}
                            className={`action-button ${isMoving ? 'inactive' : 'active'}`}
                        >
                            <p className="action-button-icon" aria-hidden="true">&#x2197;</p>
                        </a>
                    )}
                </>
            )}
        </div>
    );
}
