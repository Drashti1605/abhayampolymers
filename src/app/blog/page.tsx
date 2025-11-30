import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

function getImage(id: string | undefined) {
  if (!id) return undefined;
  return PlaceHolderImages.find((img) => img.id === id);
}

export default function BlogPage() {
  const [latestPost, ...otherPosts] = blogPosts;
  const latestPostImage = getImage(latestPost.imageId);

  return (
    <>
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-primary/5" data-aos="fade-in">
        <div className="container text-center" data-aos="zoom-in-down">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">BizzBloom Insights</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest industry trends, expert analysis, and company news.
          </p>
        </div>
      </section>
      
      <section className="py-16 md:py-24">
        <div className="container">
          {/* Latest Post */}
          <h2 className="text-3xl font-bold font-headline mb-8" data-aos="fade-up">Latest Post</h2>
          <Card className="mb-16 grid md:grid-cols-2 overflow-hidden" data-aos="fade-up" data-aos-delay="100">
            {latestPostImage && (
              <div className="relative min-h-[250px] md:min-h-full">
                <Image
                  src={latestPostImage.imageUrl}
                  alt={latestPost.title}
                  fill
                  className="object-cover"
                  data-ai-hint={latestPostImage.imageHint}
                />
              </div>
            )}
            <div className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-2xl md:text-3xl">{latestPost.title}</CardTitle>
                <CardDescription>
                  <span className="text-sm text-muted-foreground">{new Date(latestPost.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} by {latestPost.author}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{latestPost.excerpt}</p>
              </CardContent>
              <CardFooter>
                <Link href={`/blog/${latestPost.slug}`} className="font-semibold text-primary hover:underline flex items-center gap-2">
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </CardFooter>
            </div>
          </Card>
          
          {/* Other Posts */}
          <h2 className="text-3xl font-bold font-headline mb-8" data-aos="fade-up">More Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post, index) => (
              <Card key={post.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay={index * 100}>
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                  <CardDescription>
                    <span className="text-sm text-muted-foreground">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Link href={`/blog/${post.slug}`} className="font-semibold text-sm text-primary hover:underline flex items-center gap-2">
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
