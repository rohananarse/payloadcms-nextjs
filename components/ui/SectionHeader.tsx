interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    className?: string;
}

export default function SectionHeader({
    eyebrow,
    title,
    description,
    className = '',
}: SectionHeaderProps) {
    return (
        <div className={`section-header ${className}`}>
            {eyebrow && (
                <p className="section-header-eyebrow">
                    {eyebrow}
                </p>
            )}
            <h2 className="section-header-title">
                {title}
            </h2>
            {description && (
                <p className="section-header-desc">
                    {description}
                </p>
            )}
        </div>
    );
}
