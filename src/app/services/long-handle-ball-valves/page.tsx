
'use client';
import { notFound } from 'next/navigation';
import { serviceCategories } from '@/lib/services-data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
    Table,
    TableBody,
    TableCell,
    TableRow,
  } from "@/components/ui/table"
import { useState } from 'react';

function getImage(id: string | undefined) {
    if (!id) return undefined;
    return PlaceHolderImages.find((img) => img.id === id);
}

function ProductGallery({ product }: { product: any }) {
    const hasGallery = product.gallery && product.gallery.length > 0;
    const [mainImageId, setMainImageId] = useState(hasGallery ? product.gallery[0] : product.imageId);

    const mainImage = getImage(mainImageId);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
                <div className="relative aspect-square border rounded-lg overflow-hidden mb-4">
                    {mainImage && (
                        <Image
                            src={mainImage.imageUrl}
                            alt={product.name}
                            fill
                            className="object-contain"
                            data-ai-hint={mainImage.imageHint}
                        />
                    )}
                </div>
                {hasGallery && (
                    <div className="flex gap-2">
                        {product.gallery.map((imageId: string) => {
                            const image = getImage(imageId);
                            return image ? (
                                <div
                                    key={imageId}
                                    className={`relative w-20 h-20 border rounded-md overflow-hidden cursor-pointer ${mainImageId === imageId ? 'ring-2 ring-primary' : ''}`}
                                    onMouseOver={() => setMainImageId(imageId)}
                                >
                                    <Image src={image.imageUrl} alt={product.name} fill className="object-contain" data-ai-hint={image.imageHint} />
                                </div>
                            ) : null
                        })}
                    </div>
                )}
            </div>
            <div>
                <h3 className="text-2xl font-bold font-headline mb-2 text-black">{product.name}</h3>
                {product.price && (
                  <div className="mb-4">
                      <span className="text-2xl font-bold text-primary">{product.price}</span>
                      {product.minOrder && <p className="text-sm text-muted-foreground mt-1">Minimum Order Quantity: <span className="font-semibold text-foreground">{product.minOrder}</span></p>}
                  </div>
                )}

                {product.details && (
                    <div className="mb-6">
                        <h4 className="font-semibold mb-2 text-lg">Product Details:</h4>
                        <Table>
                            <TableBody>
                                {Object.entries(product.details).map(([key, value]) => (
                                    <TableRow key={key}>
                                        <TableCell className="font-medium text-muted-foreground">{key}</TableCell>
                                        <TableCell>{value as string}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
                
                {product.description && (
                    <div className="mb-6">
                         <h4 className="font-semibold mb-2 text-lg">Description:</h4>
                        <ul className="space-y-2 text-muted-foreground">
                            {product.description.map((line: string, index: number) => (
                                <li key={index} className="flex items-start">
                                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-1 flex-shrink-0" />
                                    <span>{line}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <Link
                  href={`https://wa.me/919429021810?text=I'm interested in your product: ${encodeURIComponent(product.name)}`}
                  passHref
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Get Best Quote</Button>
                </Link>
            </div>
        </div>
    );
}

export default function ServiceCategoryPage() {
    const slug = 'long-handle-ball-valves';
    const category = serviceCategories.find((cat) => cat.slug === slug);

    if (!category) {
        return notFound();
    }

    return (
        <div className="bg-background">
            <section className="py-12 md:py-16">
                <div className="container">
                    <div className="mb-8">
                        <Link href="/services" className="flex items-center text-muted-foreground hover:text-primary transition-colors">
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Back to Services
                        </Link>
                    </div>
                    <div className="mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold font-headline">{category.title}</h1>
                        <p className="mt-2 text-md text-muted-foreground max-w-3xl">
                           {category.description}
                        </p>
                    </div>

                    {category.products && category.products.length > 0 && category.products.length > 1 && (
                        <div className="mb-16">
                             <Carousel
                                opts={{
                                align: 'start',
                                loop: true,
                                }}
                                className="w-full"
                            >
                                <CarouselContent>
                                {category.products.map((product) => {
                                    const image = getImage(product.imageId);
                                    return (
                                    <CarouselItem key={product.name} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                                        <div className="p-1 h-full">
                                            <a href={`#${product.name.toLowerCase().replace(/\s+/g, '-')}`}>
                                                <Card className="h-full text-center hover:border-primary border transition-colors shadow-sm hover:shadow-md">
                                                    <CardContent className="p-2 flex flex-col items-center justify-between h-full">
                                                        {image && (
                                                            <div className="relative w-full aspect-square mb-2">
                                                            <Image
                                                                src={image.imageUrl}
                                                                alt={product.name}
                                                                fill
                                                                className="object-contain p-2"
                                                                data-ai-hint={image.imageHint}
                                                            />
                                                            </div>
                                                        )}
                                                        <div className="flex-grow flex flex-col justify-end">
                                                            <h3 className="text-sm font-medium leading-tight mb-1 text-black">{product.name}</h3>
                                                            {product.price && <p className="text-sm font-bold text-primary">{product.price}</p>}
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            </a>
                                        </div>
                                    </CarouselItem>
                                    );
                                })}
                                </CarouselContent>
                                
                                
                            </Carousel>
                        </div>
                    )}


                    <div className="space-y-16">
                        {category.products.map((product) => (
                           <div id={product.name.toLowerCase().replace(/\s+/g, '-')} key={product.name} className="border-t pt-10 first:border-t-0">
                               <ProductGallery product={product} />
                           </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
