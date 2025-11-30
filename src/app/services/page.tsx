
import { serviceCategories } from '@/lib/services-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function getProductImage(imageId: string | undefined) {
  if (!imageId) return null;
  return PlaceHolderImages.find((img) => img.id === imageId);
}

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <section className="py-16 md:py-24" data-aos="fade-in">
        <div className="container">
          <div className="text-center mb-12" data-aos="zoom-in-down">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">Our Products & Services</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our wide range of high-quality polymer products and services.
            </p>
          </div>

          <div className="space-y-12">
            {serviceCategories.map((category, catIndex) => (
              <div key={category.slug} className="border-b pb-12" data-aos="fade-up" data-aos-delay={catIndex * 150}>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold font-headline mb-2">
                    <Link href={`/services/${category.slug}`} className="hover:text-primary transition-colors">
                      {category.title}
                    </Link>
                  </h2>
                  <p className="text-muted-foreground max-w-3xl">{category.description}</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {category.products.map((product, prodIndex) => {
                    const image = getProductImage(product.imageId);
                    return (
                      <Link key={product.name} href={`/services/${category.slug}#${product.name.toLowerCase().replace(/\s+/g, '-')}`} className="block" data-aos="fade-up" data-aos-delay={prodIndex * 50}>
                        <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                          {image && (
                            <div className="relative aspect-square w-full">
                              <Image
                                src={image.imageUrl}
                                alt={product.name}
                                fill
                                className="object-cover rounded-t-lg"
                                data-ai-hint={image.imageHint}
                              />
                            </div>
                          )}
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-sm leading-tight text-black">{product.name}</h3>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
                 <div className="mt-6 text-right">
                  <Link href={`/services/${category.slug}`} className="text-primary font-semibold hover:underline">
                    View more details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
