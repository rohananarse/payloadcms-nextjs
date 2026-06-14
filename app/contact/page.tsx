import { fetchFromStrapi, getStrapiMediaUrl } from '@/lib/strapi';
import type { ContactInfo } from '@/lib/types/cms';

export const metadata = {
    title: 'SAMPADA ENGINEERING - Request Engineering Quote',
    description: 'Contact our engineering team for precision manufacturing quotes and technical consultations.',
};

const FALLBACK_MAP_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZTdwoLRD3houD0oD81lEHogke9_7rOgx_1M_tCSu6w8h76eOSx5drdTcpa3QDatv5b-RkK6HYeP3T--1HHsEosaVjTEqQIAUMN9ZGTg5nFHdrXvg_2VIDp2M8BKuxzSEdx-N-BbEGkEoiavEzEFrgom_mJvJ6RnpqNRxeBAd7-tZOQh3nA-TzonP34AS67oAhkBvXYLXlsF6R_g666bHli12ZFHR5wqkqjiSeOzHzimoNxufd9zbkAsX_0lvMJ61PCeL_3ru4wOg';

const DEFAULT_MATERIAL_OPTIONS = [
    'Titanium Grade 5',
    'Stainless Steel 316L',
    'Aluminum 7075',
    'Inconel 718',
    'Custom (Specify below)',
];

export default async function ContactPage() {
    const revalidateSeconds = Number(process.env.REVALIDATE_TIME || 3600);
    const fetchOptions = { next: { revalidate: revalidateSeconds } } as RequestInit;

    const contact = await fetchFromStrapi<ContactInfo>('/contact-info?populate=mapImage', fetchOptions)
        .then((res) => (Array.isArray(res.data) ? res.data[0] : res.data))
        .catch(() => null);

    const mapImageUrl = contact?.mapImage ? getStrapiMediaUrl(contact.mapImage) : FALLBACK_MAP_IMAGE;
    const materialOptions = contact?.materialOptions
        ? contact.materialOptions.split('\n').map((s) => s.trim()).filter(Boolean)
        : DEFAULT_MATERIAL_OPTIONS;

    return (
        <div className="flex min-h-screen pt-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            <main className="flex-1">
                <div className="max-w-7xl mx-auto">
                    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-8">
                        {/* Left Column */}
                        <div className="md:col-span-5 space-y-6">
                            <div>
                                <span className="font-label-caps text-label-caps text-primary mb-2 block">
                                    {contact?.tagline || 'ESTABLISHED 1995'}
                                </span>
                                <h1 className="font-display-lg text-headline-lg text-on-surface leading-tight">
                                    {contact?.heading || 'Partner with Precision'}
                                </h1>
                                <p className="font-body-lg text-on-surface-variant mt-4 leading-relaxed">
                                    {contact?.intro || 'Our engineering facility is equipped to handle complex aerospace and industrial requirements. Reach out to our technical leads for direct consultation.'}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                {/* WhatsApp */}
                                <div
                                    className="p-6 rounded-lg flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
                                    style={{ background: 'rgba(36, 36, 36, 0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(255, 107, 0, 0.1)' }}>
                                            <span className="material-symbols-outlined text-primary">chat</span>
                                        </div>
                                        <div>
                                            <p className="font-label-caps text-label-caps text-on-surface-variant">
                                                {contact?.whatsappLabel || 'WHATSAPP BUSINESS'}
                                            </p>
                                            <p className="font-headline-md text-on-surface text-lg">
                                                {contact?.whatsappNumber || '+91 98200 00000'}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
                                </div>

                                {/* Email */}
                                <div
                                    className="p-6 rounded-lg flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
                                    style={{ background: 'rgba(36, 36, 36, 0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(255, 107, 0, 0.1)' }}>
                                            <span className="material-symbols-outlined text-primary">mail</span>
                                        </div>
                                        <div>
                                            <p className="font-label-caps text-label-caps text-on-surface-variant">
                                                {contact?.emailLabel || 'ENGINEERING INQUIRIES'}
                                            </p>
                                            <p className="font-headline-md text-on-surface text-lg">
                                                {contact?.email || 'sampada_engg@rediffmail.com'}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Form */}
                        <div className="md:col-span-7">
                            <div
                                className="p-6 md:p-12 rounded-xl shadow-2xl"
                                style={{ background: 'rgba(36, 36, 36, 0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                            >
                                <div className="mb-6 border-b border-white/5 pb-6">
                                    <h2 className="font-headline-md text-on-surface">
                                        {contact?.formHeading || 'Request a Technical Quote'}
                                    </h2>
                                    <p className="text-on-surface-variant font-body-md">
                                        {contact?.formDescription || 'Fill out the project specifications below to receive a feasibility report and cost estimate within 48 hours.'}
                                    </p>
                                </div>

                                <form className="space-y-6" method="POST" action="https://formsubmit.co/beingexplorer18@gmail.com">
                                    <input type="hidden" name="_subject" value={contact?.formEmailSubject || 'New Engineering Quote Request'} />
                                    <input type="hidden" name="_template" value="table" />
                                    <input type="hidden" name="_next" value="https://sampada-engineering.vercel.app/contact?success=true" />
                                    <input type="hidden" name="_captcha" value="false" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">
                                                {contact?.fieldNameLabel || 'FULL NAME'}
                                            </label>
                                            <input
                                                name="name"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                                placeholder="John Doe"
                                                type="text"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">
                                                {contact?.fieldCompanyLabel || 'COMPANY / ORGANIZATION'}
                                            </label>
                                            <input
                                                name="company"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                                placeholder="Aerospace Systems Ltd."
                                                type="text"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">
                                                {contact?.fieldMaterialLabel || 'MATERIAL SPECIFICATION'}
                                            </label>
                                            <select
                                                name="material"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                            >
                                                {materialOptions.map((opt) => (
                                                    <option key={opt}>{opt}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">
                                                {contact?.fieldQuantityLabel || 'QUANTITY (UNITS)'}
                                            </label>
                                            <input
                                                name="quantity"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                                placeholder="100"
                                                type="number"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="font-label-caps text-label-caps text-on-surface-variant">
                                            {contact?.fieldRequirementsLabel || 'TECHNICAL REQUIREMENTS & PROJECT SCOPE'}
                                        </label>
                                        <textarea
                                            name="requirements"
                                            className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                            placeholder="Describe tolerances, surface finishes, and specific manufacturing requirements..."
                                            rows={4}
                                        />
                                    </div>

                                    <button
                                        className="w-full bg-primary-container text-on-primary-container font-headline-md py-4 rounded-lg hover:brightness-110 active:scale-[0.99] transition-all shadow-xl shadow-primary/20"
                                        type="submit"
                                    >
                                        {contact?.formCtaText || 'SUBMIT FOR ENGINEERING REVIEW'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </section>

                    {/* Map Section */}
                    <section className="mt-6 mb-6">
                        <div
                            className="rounded-xl overflow-hidden relative group"
                            style={{ background: 'rgba(36, 36, 36, 0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                            <div className="h-[450px] relative">
                                <img
                                    className="w-full h-full object-cover opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700"
                                    style={{ filter: 'grayscale(1)' }}
                                    src={mapImageUrl}
                                    alt="Facility location"
                                />
                                <div
                                    className="absolute bottom-10 left-10 z-20 p-8 rounded-lg max-w-md shadow-2xl"
                                    style={{ background: 'rgba(36, 36, 36, 0.7)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255, 255, 255, 0.2)' }}
                                >
                                    <span className="material-symbols-outlined text-primary text-4xl mb-4">location_on</span>
                                    <h3 className="font-headline-md text-on-surface mb-2">
                                        {contact?.facilityName || 'Virar East Facility'}
                                    </h3>
                                    <p className="text-on-surface-variant font-body-md leading-relaxed mb-6">
                                        {contact?.address || 'Plot No. 42, Engineering Cluster Zone, Phase II, Virar East, Palghar District, Maharashtra 401305, India.'}
                                    </p>
                                    <a
                                        className="inline-flex items-center gap-2 text-primary font-label-caps text-label-caps hover:underline"
                                        href={contact?.mapLinkUrl || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {contact?.mapLinkText || 'GET NAVIGATION DATA'}
                                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    </a>
                                </div>
                            </div>

                            <div className="absolute top-10 right-10 z-20 flex flex-col gap-2">
                                <div className="bg-primary px-3 py-1 text-black font-label-caps text-[10px] tracking-tighter">
                                    {contact?.hqBadge || 'HQ FACILITY'}
                                </div>
                                <div className="bg-surface-container px-3 py-1 text-white font-label-caps text-[10px] tracking-tighter">
                                    {contact?.zoneBadge || 'SECURE ZONE'}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
