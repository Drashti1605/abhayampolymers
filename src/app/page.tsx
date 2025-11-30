
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, Award, Headset, Truck, Building, Scale, BarChart, CalendarCheck, Users, Globe, FileText, CheckCircle, Factory, Recycle, Package, ShieldCheck, Focus, Smile, Package2, Calendar, ThumbsUp } from 'lucide-react';
import { highlightKeyAspects } from '@/ai/flows/highlight-key-testimonial-aspects';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { serviceCategories } from '@/lib/services-data';
import { cn } from '@/lib/utils';
import Autoplay from "embla-carousel-autoplay";
import { useState, useEffect, useRef } from 'react';

const slideImages = [
  {
    alt: 'Reliable Plastic Valves & Fittings for Water Systems',
    title: 'Reliable Plastic Valves & Fittings for Water Systems',
    subtitle: 'Quality components for flow control and durability in every pipe network.',
    buttons: [
      { text: 'Browse Products', href: '/products', variant: 'default' },
      { text: 'Request a Quote', href: '/contact', variant: 'outline' },
    ],
    hint: 'water pipes',
    bgUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/6/517108196/QK/NA/CX/3857361/1000188202-500x500.jpg',
  },
  {
    alt: 'Empowering Water Infrastructure with Precision Plastic Valves & Fittings',
    title: 'Empowering Water Infrastructure with Precision Plastic Valves & Fittings',
    subtitle: 'Innovating durable, efficient, and cost-effective plastic solutions for piping and flow control.',
    buttons: [
      { text: 'View Catalogue', href: '/products', variant: 'default' },
      { text: 'Get in Touch', href: '/contact', variant: 'outline' },
    ],
    hint: 'water infrastructure',
    bgUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/6/517109636/SV/WV/BM/3857361/1000188208-500x500.jpeg',
  },
  {
    alt: 'Sustainable Plastic Valves & Pipe Fittings for Clean Water Distribution',
    title: 'Sustainable Plastic Valves & Pipe Fittings for Clean Water Distribution',
    subtitle: 'Manufactured in India with quality, durability and environmental responsibility in every component.',
    buttons: [
      { text: 'Explore Products', href: '/products', variant: 'default' },
      { text: 'Get Your Quote', href: '/contact', variant: 'outline' },
    ],
    hint: 'eco-friendly water',
    bgUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/6/517283149/CM/GQ/RY/3857361/gggg-500x500.jpg',
  },
];




const whyChooseUsItems = [
  {
    icon: <Focus className="h-8 w-8 text-primary" />,
    title: 'Focused Specialization',
    description: "Our experience in clear polymer valves and fittings means you're sourcing from specialists.",
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    title: 'Fast Delivery',
    description: 'We ensure prompt delivery timelines to meet your project schedules without delays.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Established & Verified',
    description: 'Operating since 2008, verified on platforms like TradeIndia and GlobalLinker.',
  },
  {
    icon: <Factory className="h-8 w-8 text-primary" />,
    title: 'Local Manufacturing',
    description: 'Factory located in P2MA, Ahmedabad for easy access.',
  },
  {
    icon: <Recycle className="h-8 w-8 text-primary" />,
    title: 'Versatile Business Model',
    description: 'Manufacturer and importer with competitive pricing and custom capabilities.',
  },
  {
    icon: <Package className="h-8 w-8 text-primary" />,
    title: 'Complete Product Range',
    description: 'Source multiple related components from one trusted supplier.',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Quality Assurance',
    description: 'Blood quality checks ensure durability and chemical resistance.',
  },
  {
    icon: <Headset className="h-8 w-8 text-primary" />,
    title: 'Customer Support',
    description: 'Transparent communication, quick responses, and after-sales support.',
  },
];

const achievements = [
    { icon: <Smile className="h-10 w-10 text-primary" />, value: '100+', label: 'Happy Clients' },
    { icon: <Package2 className="h-10 w-10 text-primary" />, value: '10+', label: 'Product Varieties' },
    { icon: <Calendar className="h-10 w-10 text-primary" />, value: '15+', label: 'Years Experience' },
    { icon: <ThumbsUp className="h-10 w-10 text-primary" />, value: '99%', label: 'Customer Satisfaction' },
  ];

export default function Home() {
  const [highlightedText, setHighlightedText] = useState('');
  const plugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  );

  useEffect(() => {
    async function getHighlight() {
      const featuredTestimonial = testimonials[0];
      // Gracefully handle missing API key
      if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
        setHighlightedText(featuredTestimonial.testimonial.substring(0, 150) + '...');
        return;
      }

      try {
        const highlighted = await highlightKeyAspects({ testimonial: featuredTestimonial.testimonial });
        setHighlightedText(highlighted.highlightedAspects);
      } catch (error) {
        // Fallback to a snippet of the original testimonial
        setHighlightedText(featuredTestimonial.testimonial.substring(0, 150) + '...');
      }
    }
    getHighlight();
  }, []);
  

  return (
    <div className="flex flex-col font-body">
      {/* Hero Section */}
      <section className="relative w-full animated-gradient">
        <Carousel
          className="w-full"
          opts={{ loop: true }}
          plugins={[plugin.current]}
        >
          <CarouselContent className="h-[600px]">
            {slideImages.map((image, index) => (
              <CarouselItem key={index}>
                <div
                  className="relative w-full h-full flex items-center justify-center text-center bg-transparent"
                >
                  <div className="relative z-10 max-w-4xl mx-auto px-4 text-white p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="text-left" data-aos="fade-right" data-aos-delay="200">
                        <h1 className="text-4xl font-extrabold text-foreground dark:text-white">{image.title}</h1>
                        <p className="text-lg mt-4 max-w-2xl text-muted-foreground">{image.subtitle}</p>
                        <div className="mt-8 flex gap-4">
                          {image.buttons.map((button, btnIndex) => (
                            <Button
                              key={btnIndex}
                              asChild
                              variant={button.variant as any}
                              size="lg"
                              className={cn(
                                'font-semibold',
                                 button.variant === 'outline' ? 'border-primary text-primary bg-transparent hover:bg-primary hover:text-white' : 'bg-primary text-primary-foreground'
                              )}
                            >
                              <Link href={button.href}>{button.text}</Link>
                            </Button>
                          ))}
                        </div>
                    </div>
                    <div data-aos="fade-left" data-aos-delay="400">
                        <Image src={image.bgUrl} alt={image.alt} width={500} height={500} className="rounded-lg shadow-xl" data-ai-hint={image.hint}/>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
        </Carousel>
      </section>
      
      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-card" data-aos="fade-up">
        <div className="container max-w-screen-xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-down" data-aos-easing="ease-in-out">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground dark:text-white">Our Core Services</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Tailored solutions to drive growth and efficiency in your organization.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
             data-aos="zoom-in-up" data-aos-delay="200"
          >
            <CarouselContent>
              {serviceCategories.map((service) => (
                <CarouselItem key={service.slug} className="md:basis-1/2 lg:basis-1/3 flex">
                  <div className="p-1 w-full h-full">
                    <Link href={`/services#${service.slug}`} className="h-full block">
                      <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full bg-white/10 border-white/20 backdrop-blur-lg flex flex-col">
                        <CardContent className="p-6 text-center flex-grow flex flex-col justify-center">
                           <CardTitle className="text-xl font-semibold mb-4">{service.title}</CardTitle>
                           <p className="text-sm text-muted-foreground">{service.description}</p>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-background" data-aos="fade-in">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16" data-aos="zoom-out">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose Abhayam Polymers?</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              We provide high-quality Plastic Ball Valves, Irrigation Fittings, Fertilizer Injectors, and other premium polymer products with exceptional quality and service.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsItems.map((item, index) => (
              <Card 
                key={item.title} 
                className="text-center p-6 transition-all duration-300 transform hover:-translate-y-2 bg-white/10 border-white/20 backdrop-blur-lg"
                data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-delay={index * 100}
              >
                <div className="mx-auto bg-primary/10 p-3 rounded-full w-max mb-4">
                  {item.icon}
                </div>
                <CardTitle className="font-headline text-lg mb-2">{item.title}</CardTitle>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Achievements Section */}
      <section className="py-16 md:py-24 bg-card animated-gradient" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12" data-aos="zoom-in-out">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground dark:text-white">Our Achievements</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Trusted by clients across industries for quality and commitment.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={achievement.label} className="text-center p-6 bg-white/10 border-white/20 backdrop-blur-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2" data-aos="fade-zoom-in" data-aos-delay={index * 150}>
                <div className="mx-auto w-max mb-4">
                  {achievement.icon}
                </div>
                <p className="text-4xl font-bold text-black dark:text-white">{achievement.value}</p>
                <p className="text-muted-foreground mt-2">{achievement.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground dark:bg-black" data-aos="zoom-in-up">
        <div className="container max-w-screen-lg mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 !text-white" data-aos="fade-down" data-aos-delay="100">Ready to Grow Your Business?</h2>
          <p className="text-lg text-primary-foreground/80 dark:text-white/80 mb-8 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            Let's discuss how Abhayam Polymers can help you achieve your goals. Get in touch for a free consultation.
          </p>
          <Button size="lg" asChild className="bg-white text-primary hover:bg-gray-200" data-aos="zoom-out-down" data-aos-delay="300">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
