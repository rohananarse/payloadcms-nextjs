const DEFAULTS = [
    { value: '30+', label: 'Years Experience' },
    { value: 'ISO', label: 'In-House Tool Room' },
    { value: '450+', label: 'Custom Engineering Projects' },
];

export default function LegacyCounter({
    stat1Value, stat1Label,
    stat2Value, stat2Label,
    stat3Value, stat3Label,
}: {
    stat1Value?: string; stat1Label?: string;
    stat2Value?: string; stat2Label?: string;
    stat3Value?: string; stat3Label?: string;
}) {
    const stats = [
        { value: stat1Value || DEFAULTS[0].value, label: stat1Label || DEFAULTS[0].label },
        { value: stat2Value || DEFAULTS[1].value, label: stat2Label || DEFAULTS[1].label },
        { value: stat3Value || DEFAULTS[2].value, label: stat3Label || DEFAULTS[2].label },
    ];

    return (
        <section className="bg-surface-container-low border-y border-outline-variant py-12 px-5 md:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1 border-l-2 border-primary-container pl-6">
                        <span className="font-display-lg text-headline-lg text-primary-container">{stat.value}</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">{stat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
