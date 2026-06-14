import Button from '@/components/ui/Button';

export default function CTASection() {
    return (
        <section className="bg-background py-20 sm:py-32">
            <div className="container">
                <div className="relative overflow-hidden rounded-2xl glass-border p-12 text-center sm:p-16 lg:p-20">
                    {/* Gradient accent */}
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute top-1/2 right-0 h-64 w-96 -translate-y-1/2 translate-x-1/4 rounded-full bg-primary-container/10 blur-3xl" />
                    </div>

                    <h2 className="mb-6 text-headline-lg text-white sm:text-display-sm">
                        Ready to Transform Your Production?
                    </h2>

                    <p className="mx-auto mb-12 max-w-2xl text-lg text-on-surface-variant">
                        Get in touch with our engineering team to discuss custom machinery solutions tailored to your manufacturing requirements.
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Button variant="primary" size="lg">
                            Request a Quote
                        </Button>
                        <Button variant="secondary" size="lg">
                            Schedule Demo
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
