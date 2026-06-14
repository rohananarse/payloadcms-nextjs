import Link from 'next/link'
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Product } from '@/lib/types/cms';

export default function PortfolioGrid({ products = [] }: { products?: Product[] }) {
    const primary = products && products.length > 0 ? products[0] : null;
    const secondary = products && products.length > 1 ? products[1] : null;

    return (
        <section className="py-24 px-5 md:px-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="font-label-caps text-label-caps text-primary-container mb-2 block">CORE CAPABILITIES</span>
                        <h3 className="font-headline-lg text-headline-lg">Engineering Portfolio</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                        Advanced machining and assembly solutions designed for critical failure-proof applications.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {primary ? (
                        <div
                            className="md:col-span-8 group relative overflow-hidden h-[400px] rounded-lg"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                boxShadow: '0 0 32px rgba(255, 107, 0, 0.15)',
                            }}
                        >
                            {primary.image && (
                                <img
                                    alt={primary.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    style={{ opacity: 0.4 }}
                                    src={getStrapiMediaUrl(primary.image)}
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 p-8">
                                <span className="font-label-caps text-label-caps text-primary-container mb-2 block">{primary.category}</span>
                                <h4 className="font-headline-md text-headline-md mb-4">{primary.name}</h4>
                                <Link href={`/products/${primary.id}`} className="flex items-center gap-2 text-label-caps font-label-caps text-primary hover:gap-4 transition-all">
                                    EXPLORE DETAILS <span className="material-symbols-outlined">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    ) : null}

                    {secondary ? (
                        <div
                            className="md:col-span-4 group relative overflow-hidden h-[400px] rounded-lg"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            {secondary.image && (
                                <img
                                    alt={secondary.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    style={{ opacity: 0.3 }}
                                    src={getStrapiMediaUrl(secondary.image)}
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 p-8">
                                <span className="font-label-caps text-label-caps text-primary-container mb-2 block">{secondary.category}</span>
                                <h4 className="font-headline-md text-headline-md mb-4">{secondary.name}</h4>
                                <Link href={`/products/${secondary.id}`} className="flex items-center gap-2 text-label-caps font-label-caps text-primary hover:gap-4 transition-all">
                                    VIEW SPECS <span className="material-symbols-outlined">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    ) : null}

                    {products.slice(2).map((product) => (
                        <div key={product.id} className="md:col-span-4 rounded-lg border border-white/10 bg-surface-container/50 p-6 hover:shadow-lg transition-all duration-200">
                            {product.image && (
                                <img src={getStrapiMediaUrl(product.image)} alt={product.name} className="w-full h-40 object-cover rounded-lg mb-4" />
                            )}
                            <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                            <p className="text-sm text-on-surface-variant mb-3 line-clamp-3">{product.shortDescription}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xs px-3 py-1 bg-primary-container rounded-full text-on-primary-container">{product.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
