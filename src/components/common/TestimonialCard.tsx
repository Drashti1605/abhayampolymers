'use client';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';

type TestimonialCardProps = {
  id: number;
  name: string;
  company: string;
  testimonial: string;
  imageId: string;
  highlight: string;
};

function getImage(id: string) {
  return PlaceHolderImages.find((img) => img.id === id);
}

export function TestimonialCard({ name, company, testimonial, imageId, highlight }: TestimonialCardProps) {
  const image = getImage(imageId);
  return (
    <Card className="h-full flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-accent fill-accent" />
          ))}
        </div>
        <blockquote className="text-base font-medium mb-4 italic text-primary-foreground bg-primary/80 backdrop-blur-sm p-4 rounded-md shadow">
          "{highlight}"
        </blockquote>
        <p className="text-muted-foreground text-sm">{testimonial}</p>
      </CardContent>
      <div className="bg-white/10 backdrop-blur-lg p-6 border-t border-white/20 flex items-center rounded-b-lg">
        {image && (
          <Avatar className="h-12 w-12 mr-4">
            <AvatarImage src={image.imageUrl} alt={name} data-ai-hint={image.imageHint} />
            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
          </Avatar>
        )}
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </div>
    </Card>
  );
}
