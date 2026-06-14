import { fetchCollection, fetchFromStrapi, getStrapiMediaUrl } from '@/lib/strapi';
import type { CapabilitiesPage, Machinery, ToolRoomCard } from '@/lib/types/cms';

export const metadata = {
    title: 'SAMPADA ENGINEERING - Precision Machinery & Capabilities',
    description: 'High-precision machinery and industrial equipment including blanking systems, forming solutions, and in-house tooling.',
};

export default async function CapabilitiesPage() {
    const revalidateSeconds = Number(process.env.REVALIDATE_TIME || 3600);
    const fetchOptions = { next: { revalidate: revalidateSeconds } } as RequestInit;

    const capabilitiesPage = await fetchFromStrapi<CapabilitiesPage>('/capabilities-page?populate=heroImage', fetchOptions)
        .then((res) => (Array.isArray(res.data) ? res.data[0] : res.data))
        .catch(() => null);

    const machineryData = await fetchCollection<Machinery>('machineries', {
        populate: ['image'],
        sort: 'sortOrder:asc',
        // @ts-ignore - fetchOptions forwarded for ISR
        fetchOptions,
    }).catch((err) => {
        console.error('Error fetching machineries:', err);
        return [];
    });

    const toolRoomCards = await fetchCollection<ToolRoomCard>('tool-room-cards', {
        populate: ['image'],
        sort: 'sortOrder:asc',
        // @ts-ignore - fetchOptions forwarded for ISR
        fetchOptions,
    }).catch((err) => {
        console.error('Error fetching tool room cards:', err);
        return [];
    });

    return (
        <main className="pt-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            {/* Hero Section */}
            <section className="relative h-[716px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        className="w-full h-full object-cover"
                        style={{ opacity: 0.5 }}
                        src={capabilitiesPage?.heroImage ? getStrapiMediaUrl(capabilitiesPage.heroImage) : 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC2CiKL_FB7bd7Odk0kkplwNLP5ScTMgP8FP--heA_mez2iQ98jOQyLiWW33nJPEUUXBmwqcRufM6hMpinKEAdwTdLEgDn3JUd_oNKyLGtH89wLU6itgGjr8LWv-FcD_aJaWbeEsQtXDoESZbcsl8BQEc6prVXJOAwYPaXyWDR5BYtfAZ-Q7jTZ5b-FmpzrxG9hlE6n8-Ue16MHafuZZW6amfNkvq5rAD4DfXZalw5Vg0pe3FU1UaTw92h_HEzZq6cHohZNzI6C-o'}
                        alt="Capabilities hero"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
                </div>
                <div className="relative z-10 px-5 md:px-16 w-full max-w-7xl mx-auto">
                    <div className="max-w-2xl">
                        <span className="font-label-caps text-label-caps text-primary border-l-4 border-primary pl-4 mb-4 block">ESTABLISHED 1995</span>
                        <h1 className="font-headline-lg md:font-display-lg text-on-surface mb-6 leading-tight">
                            {capabilitiesPage?.heroTitle || 'PRECISION MACHINERY & CAPABILITIES'}
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-8">
                            {capabilitiesPage?.heroDescription || 'High-stakes heavy engineering where precision is our only currency. Modern infrastructure for aerospace, automotive, and industrial tooling.'}
                        </p>
                        <button className="bg-primary-container text-on-primary-container px-8 py-4 font-label-caps text-label-caps shadow-2xl shadow-primary/20 hover:scale-105 transition-transform">
                            {capabilitiesPage?.heroCtaText || 'EXPLORE INVENTORY'}
                        </button>
                    </div>
                </div>
            </section>

            {/* Machinery Showcases */}
            {machineryData.map((machinery) => (
                <section
                    key={machinery.id}
                    className={`py-24 px-5 md:px-16 ${machinery.order === 'second' ? 'bg-surface-container-low' : ''}`}
                >
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className={machinery.order === 'second' ? 'md:order-2' : 'md:order-1'}>
                            <div
                                className="p-8 rounded-lg"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: 'inset 0 0 20px rgba(255, 107, 0, 0.05)',
                                }}
                            >
                                <span className="font-label-caps text-label-caps text-primary mb-4 block">{machinery.label}</span>
                                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">{machinery.title}</h2>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
                                    {machinery.description}
                                </p>

                                {machinery.specs && machinery.specs.length > 0 && (
                                    <div className="grid grid-cols-2 gap-6 border-t border-outline-variant pt-8">
                                        {machinery.specs.map((spec) => (
                                            <div key={spec.label}>
                                                <span className="font-label-caps text-[10px] text-outline block mb-1">{spec.label}</span>
                                                <span className="font-headline-md text-headline-md text-on-surface">{spec.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {machinery.features && machinery.features.length > 0 && (
                                    <ul className="space-y-4 mt-8">
                                        {machinery.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                                                <span className="text-on-surface font-body-md">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                        <div className={machinery.order === 'second' ? 'md:order-1' : 'md:order-2'}>
                            <div className="relative group">
                                <div
                                    className="absolute -inset-1 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"
                                    style={{ background: 'rgba(255, 107, 0, 0.2)' }}
                                />
                                <img
                                    className="relative rounded-lg w-full aspect-[4/3] object-cover"
                                    style={{
                                        filter: 'grayscale(0.2)',
                                        transition: 'all 0.5s duration-500',
                                    }}
                                    src={machinery.image ? getStrapiMediaUrl(machinery.image) : ''}
                                    alt={machinery.title}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* In-House Tool Room */}
            {toolRoomCards.length >= 4 && (
                <section className="py-24 px-5 md:px-16">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-16 text-center">
                            <span className="font-label-caps text-label-caps text-primary block mb-2">PRECISION ECOSYSTEM</span>
                            <h2 className="font-headline-lg text-headline-lg text-on-surface">In-House Tool Room</h2>
                            <div className="w-24 h-1 bg-primary mx-auto mt-4" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Card 1 - Large image */}
                            <div
                                className="md:col-span-2 rounded-lg overflow-hidden relative group h-80"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                <img
                                    className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                                    src={toolRoomCards[0].image ? getStrapiMediaUrl(toolRoomCards[0].image) : ''}
                                    alt={toolRoomCards[0].title}
                                />
                                <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background to-transparent">
                                    <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{toolRoomCards[0].title}</h3>
                                    <p className="text-on-surface-variant max-w-md">{toolRoomCards[0].description}</p>
                                </div>
                            </div>

                            {/* Card 2 - Quality Protocols */}
                            <div
                                className="p-8 rounded-lg flex flex-col justify-between"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    backgroundColor: 'rgba(255, 107, 0, 0.05)',
                                    borderLeft: '4px solid rgba(255, 107, 0, 0.2)',
                                }}
                            >
                                <div>
                                    <span className="material-symbols-outlined text-primary text-4xl mb-6">verified</span>
                                    <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{toolRoomCards[1].title}</h3>
                                    <p className="text-on-surface-variant font-body-md">{toolRoomCards[1].description}</p>
                                </div>
                                {toolRoomCards[1].certification && (
                                    <div className="mt-8">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-primary" style={{ animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
                                            <span className="font-label-caps text-[10px] text-primary">{toolRoomCards[1].certification}</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Card 3 - EDM */}
                            <div
                                className="p-8 rounded-lg"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                <h4 className="font-label-caps text-label-caps text-primary mb-4">EDM CAPABILITY</h4>
                                <p className="text-on-surface-variant mb-6">{toolRoomCards[2].description}</p>
                                {toolRoomCards[2].precision && (
                                    <div className="flex items-baseline gap-1">
                                        <span className="font-display-lg text-headline-lg text-on-surface">{toolRoomCards[2].precision}</span>
                                    </div>
                                )}
                                <span className="text-[10px] text-outline font-label-caps uppercase">Standard Precision Threshold</span>
                            </div>

                            {/* Card 4 - VMC */}
                            <div
                                className="md:col-span-2 rounded-lg overflow-hidden relative group"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                                    <div className="p-8 flex flex-col justify-center">
                                        <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{toolRoomCards[3].title}</h3>
                                        <p className="text-on-surface-variant font-body-md mb-6">{toolRoomCards[3].description}</p>
                                        <a
                                            className="text-primary font-label-caps text-label-caps flex items-center gap-2 group-hover:gap-4 transition-all"
                                            href="#"
                                        >
                                            TECHNICAL CAPABILITIES <span className="material-symbols-outlined">arrow_forward</span>
                                        </a>
                                    </div>
                                    <div className="relative bg-surface-container-highest">
                                        <img
                                            className="w-full h-full object-cover"
                                            src={toolRoomCards[3].image ? getStrapiMediaUrl(toolRoomCards[3].image) : ''}
                                            alt={toolRoomCards[3].title}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
