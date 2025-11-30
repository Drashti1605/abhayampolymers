
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { serviceCategories } from '@/lib/services-data';
import { Button } from '@/components/ui/button';

const allProducts = serviceCategories.flatMap(category => category.products);

function getImage(id: string | undefined) {
    if (!id) return null;
    return PlaceHolderImages.find((img) => img.id === id);
}

export default function GalleryPage() {
    return (
        <>
            {/* Page Header */}
            <section className="py-16 md:py-24 bg-primary/5" data-aos="fade-in">
                <div className="container text-center" data-aos="zoom-in-down">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Products Gallery</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Browse through our extensive collection of high-quality polymer products.
                    </p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-16 md:py-24" data-aos="fade-up">
                <div className="container">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {allProducts.map((product, index) => {
                            const image = getImage(product.imageId);
                            return (
                                <div key={`${product.name}-${index}`} className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col" data-aos="fade-up" data-aos-delay={index * 50}>
                                    {image && (
                                        <div className="relative w-full aspect-square bg-white">
                                            <Image
                                                src={image.imageUrl}
                                                alt={product.name}
                                                fill
                                                className="object-contain p-4"
                                                data-ai-hint={image.imageHint}
                                            />
                                        </div>
                                    )}
                                    <div className="p-4 flex flex-col flex-grow">
                                        <h3 className="font-semibold text-base leading-tight mb-2 flex-grow text-black">{product.name}</h3>
                                        {product.price && <p className="text-md font-bold text-primary mb-4">{product.price}</p>}
                                        <Link
                                            href={`https://wa.me/919429021810?text=I'm interested in your product: ${encodeURIComponent(product.name)}`}
                                            passHref
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full mt-auto"
                                        >
                                            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Get Best Quote</Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}

  
