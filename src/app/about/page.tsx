
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, ShieldCheck, Zap, Truck, Star } from 'lucide-react';

const coreValues = [
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Quality Excellence',
      description: 'We are committed to delivering products that meet and exceed international quality standards.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do, driving our innovation and service excellence.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and ethical practices in all our relationships.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Innovation',
      description: 'We continuously invest in research and development to bring cutting-edge solutions to market.',
    },
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: 'Reliability',
      description: 'Consistent quality and timely delivery are the cornerstones of our service commitment.',
    },
    {
      icon: <Star className="h-8 w-8 text-primary" />,
      title: 'Sustainability',
      description: 'We are dedicated to environmental responsibility and sustainable business practices.',
    },
  ];

export default function AboutUsPage() {
    return (
        <div className="space-y-16">

        {/* Page Header */}
        <section className="text-center py-16 md:py-24 bg-primary/5" data-aos="fade-in">
            <div className="container" data-aos="zoom-in-down">
                <h1 className="text-4xl md:text-5xl font-bold font-headline">About Abhayam Polymers</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Leading the polymer industry with innovation, quality, and sustainable solutions.
                </p>
            </div>
        </section>

        {/* Our Story Section */}
        <section data-aos="fade-up">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto" data-aos="fade-up">
              <h2 className="text-3xl font-bold font-headline border-b-2 border-primary pb-2 inline-block">Our Story</h2>
              <div className="mt-4 space-y-4 text-muted-foreground text-left">
                <p data-aos="fade-up" data-aos-delay="100">
                  Established in 2008, Abhayam Polymers has been at the forefront of the polymer industry. We provide high-quality plastic products, including Irrigation Fittings, Fertilizer Injectors, and other premium polymer items with exceptional quality and service.
                </p>
                <p data-aos="fade-up" data-aos-delay="200">
                  Our journey began with a simple mission: to deliver superior polymer materials that meet the evolving needs of modern industries, while maintaining the highest standards of quality and environmental responsibility.
                </p>
                <p data-aos="fade-up" data-aos-delay="300">
                  Today, we serve over 100+ satisfied customers across various sectors including automotive, packaging, construction, and consumer goods, establishing ourselves as a trusted partner in their success.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-16 md:py-24 bg-card" data-aos="fade-up">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto mb-12" data-aos="zoom-in">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Core Values</h2>
                    <p className="text-muted-foreground mt-4 text-lg">
                        The principles that guide our work and define our commitment to you.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coreValues.map((value, index) => (
                        <Card key={value.title} className="text-center hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-delay={index * 100}>
                            <CardHeader>
                                <div className="mx-auto bg-primary/10 p-3 rounded-full w-max">
                                    {value.icon}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="font-headline text-xl mb-2">{value.title}</CardTitle>
                                <p className="text-muted-foreground text-sm">{value.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </div>
    )
}

  
