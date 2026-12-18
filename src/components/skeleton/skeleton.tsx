interface SkeletonProps {
    className?: string;
}

export default function Skeleton({
    className = "",
}: SkeletonProps) {
    return (
        <div 
            aria-hidden="true"
            className={`block animate-pulse rounded bg-[#e2e2e2] motion-reduce:animate-none ${className}`}
        />
    );
}