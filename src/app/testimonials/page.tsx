import { highlightKeyAspects } from '@/ai/flows/highlight-key-testimonial-aspects';
import { TestimonialCard } from '@/components/common/TestimonialCard';
import { testimonials } from '@/lib/data';

export const revalidate = 3600; // Re-generate testimonials every hour

async function getHighlightedTestimonials() {
    // Gracefully handle missing API key
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    return testimonials.map((testimonial) => ({
      ...testimonial,
      highlight: testimonial.testimonial.substring(0, 150) + '...',
    }));
  }

  return Promise.all(
    testimonials.map(async (testimonial) => {
      try {
        const { highlightedAspects } = await highlightKeyAspects({
          testimonial: testimonial.testimonial,
        });
        return {
          ...testimonial,
          highlight: highlightedAspects,
        };
      } catch (error) {
        return {
          ...testimonial,
          highlight: testimonial.testimonial.substring(0, 150) + '...',
        };
      }
    })
  );
}


export default async function TestimonialsPage() {
  const highlightedTestimonials = await getHighlightedTestimonials();

  return (
    <>
      {/* Page Header */}
      <section className="py-16 md:py-24 bg-primary/5" data-aos="fade-in">
        <div className="container text-center" data-aos="zoom-in-down">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">What Our Clients Say</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from businesses we've helped to bloom.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {highlightedTestimonials.map((item, index) => (
              <div key={item.id} data-aos="fade-up" data-aos-delay={index * 100}>
                <TestimonialCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
