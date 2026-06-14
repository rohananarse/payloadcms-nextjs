import Link from 'next/link';
import { fetchItem, getStrapiMediaUrl } from '@/lib/strapi';
import type { Product } from '@/lib/types/cms';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
    const revalidateSeconds = Number(process.env.REVALIDATE_TIME || 3600);
    const fetchOptions = { next: { revalidate: revalidateSeconds } } as RequestInit;

    const product = await fetchItem<Product>('products', params.id, {
        populate: ['image'],
        // @ts-ignore - fetchOptions forwarded for ISR
        fetchOptions,
    }).catch(() => null);

    if (!product) {
        return (
            <main className="pt-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-headline-lg text-headline-lg mb-4">Product not found</h2>
                    <p className="text-on-surface-variant mb-6">The requested product does not exist.</p>
                    <Link href="/products" className="text-primary font-label-caps">Return to catalog</Link>
                </div>
            </main>
        )
    }

    return (
        <main className="pt-24 pb-32 px-5 md:px-16 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <Link href="/products" className="text-primary font-label-caps">
                        ← Back to catalog
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-2">
                        <img
                            src={product.image ? getStrapiMediaUrl(product.image) : ''}
                            alt={product.name}
                            className="w-full h-80 object-cover rounded-lg"
                        />
                    </div>
                    <div>
                        <div className="mb-4">
                            {product.series && (
                                <span className="font-label-caps text-label-caps text-primary uppercase">{product.series}</span>
                            )}
                            <h1 className="font-headline-lg text-headline-lg mt-2">{product.name}</h1>
                        </div>
                        <p className="text-on-surface-variant mb-6">{product.description}</p>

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

                        <div className="mt-8">
                            <Link
                                href="/contact"
                                className="inline-block px-6 py-2 border border-primary text-primary font-label-caps text-label-caps rounded"
                            >
                                Request Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
