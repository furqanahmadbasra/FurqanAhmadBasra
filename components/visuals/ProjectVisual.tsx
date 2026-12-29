import Image from 'next/image';

interface ProjectVisualProps {
  src: string;
  alt: string;
  priority?: boolean;
  size?: 'compact' | 'featured' | 'detail';
  className?: string;
}

export function ProjectVisual({
  src,
  alt,
  priority = false,
  size = 'compact',
  className = '',
}: ProjectVisualProps) {
  const heightClass =
    size === 'featured'
      ? 'aspect-[16/10] max-h-[320px]'
      : size === 'detail'
      ? 'aspect-[16/10] max-h-[350px]'
      : 'aspect-[16/10] max-h-[215px]';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-white/10 bg-[#06070B] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.9)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={
          size === 'compact'
            ? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px'
            : '(max-width: 1024px) 100vw, 680px'
        }
        className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"
      />
    </div>
  );
}
