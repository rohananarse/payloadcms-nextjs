import Link from 'next/link';
import { fetchCollection, getStrapiMediaUrl } from '@/lib/strapi';
import type { Product } from '@/lib/types/cms';

export const metadata = {
    title: 'SAMPADA ENGINEERING WORKS | Technical Product Catalog',
    description: 'Precision product catalog including blanking tool sets, busbar assemblies, chassis brackets, and molding inserts.',
};

export default async function ProductsPage() {
    const revalidateSeconds = Number(process.env.REVALIDATE_TIME || 3600);
    const fetchOptions = { next: { revalidate: revalidateSeconds } } as RequestInit;

    const products = await fetchCollection<Product>('products', {
        populate: ['image'],
        filters: { published: true },
        sort: 'name:asc',
        // @ts-ignore - fetchOptions forwarded for ISR
        fetchOptions,
    }).catch((err) => {
        console.error('Error fetching products:', err);
        return [];
    });

    return (
        <main
            className="pt-24 pb-32 px-5 md:px-16 min-h-screen"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
            }}
        >
            <div className="max-w-7xl mx-auto">
                {/* Hero Section & Category Filters */}
                <section className="mb-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-l-4 border-primary pl-6 mb-6">
                        <div>
                            <span className="font-label-caps text-label-caps text-primary uppercase">Precision Defined</span>
                            <h2 className="font-headline-lg text-headline-lg">Technical Product Catalog</h2>
                        </div>
                    </div>
                </section>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <article
                            key={product.id}
                            className="group hover:border-primary/50 transition-all duration-300 rounded-lg overflow-hidden"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={product.image ? getStrapiMediaUrl(product.image) : ''}
                                    alt={product.name}
                                />
                                {product.series && (
                                    <div className="absolute top-4 right-4 bg-primary text-on-primary font-label-caps text-[10px] px-2 py-1 tracking-widest">
                                        {product.series}
                                    </div>
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="font-headline-md text-2xl mb-2">{product.name}</h3>
                                <p className="text-on-surface-variant font-body-md mb-6 line-clamp-2">
                                    {product.shortDescription || product.description}
                                </p>
                                {product.specs && product.specs.length > 0 && (
                                    <div className="space-y-3">
                                        {product.specs.map((spec) => (
                                            <div key={spec.label} className="flex justify-between border-b border-white/5 pb-2">
                                                <span className="font-label-caps text-label-caps text-outline">{spec.label}</span>
                                                <span className="font-label-caps text-label-caps text-on-surface">{spec.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <Link
                                    href={`/products/${product.documentId}`}
                                    className="mt-8 w-full py-3 border border-primary text-primary font-label-caps text-label-caps hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center justify-center gap-2 rounded"
                                >
                                    <span className="material-symbols-outlined text-[18px]">{product.icon || 'description'}</span>
                                    VIEW DATA SHEET
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}
