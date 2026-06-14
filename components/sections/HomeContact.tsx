export default function HomeContact({ siteName }: { siteName?: string }) {
    const name = siteName || 'Sampada Engineering';
    return (
        <section
            className="py-24 px-5 md:px-16 relative"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
            }}
        >
            <div className="max-w-4xl mx-auto rounded-lg relative z-10" style={{
                background: 'rgba(36, 36, 36, 0.7)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 0 32px rgba(255, 107, 0, 0.15)',
            }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-6 md:p-12">
                    {/* Left Column */}
                    <div>
                        <h3 className="font-headline-lg text-headline-lg mb-6">Contact {name}</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                            Submit your technical requirements for a detailed engineering evaluation and quote within 24 hours.
                        </p>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-primary-container">location_on</span>
                                <span className="font-body-md text-body-md">Industrial Hub, Block 12, Engineering Way</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-primary-container">mail</span>
                                <span className="font-body-md text-body-md">contact@sampadaeng.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Form */}
                    <form className="flex flex-col gap-4">
                        <input
                            className="bg-background border border-outline-variant p-4 font-label-caps text-label-caps text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
                            placeholder="FULL NAME"
                            type="text"
                        />
                        <input
                            className="bg-background border border-outline-variant p-4 font-label-caps text-label-caps text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
                            placeholder="TECHNICAL EMAIL"
                            type="email"
                        />
                        <textarea
                            className="bg-background border border-outline-variant p-4 font-label-caps text-label-caps text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all outline-none"
                            placeholder="PROJECT REQUIREMENTS"
                            rows={4}
                        />
                        <button
                            className="bg-primary-container text-on-primary-container py-4 font-label-caps text-label-caps font-bold hover:brightness-110 transition-all"
                            type="submit"
                        >
                            SEND REQUEST
                        </button>
                    </form>
                </div>
            </div>
            <div className="absolute inset-0 bg-primary-container/5 pointer-events-none" />
        </section>
    );
}
