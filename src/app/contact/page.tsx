
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, type FormEvent, type ChangeEvent } from 'react';
import { ContactForm } from "@/components/common/ContactForm";

export default function ContactPage() {
    
    const address = "58, Prince industrial hub, kothiya patiya gam road, Kuha, Ahmedabad, Gujarat 382433";
    const encodedAddress = encodeURIComponent(address);
    const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    const phone = "919429021810";
    const email = "Abhayam.polymers@gmail.com";
    

    return (
        <>
            <section className="py-16 md:py-24 text-center bg-primary/5" data-aos="fade-in">
                <div className="container" data-aos="zoom-in-down">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">Contact Us</h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        We're here to help. Reach out to us with any questions or inquiries.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container grid md:grid-cols-2 gap-12">
                    <div className="space-y-8" data-aos="fade-right" data-aos-delay="100">
                        <h2 className="text-3xl font-bold font-headline">Get in Touch</h2>
                        <ul className="space-y-6 text-lg">
                            <li className="flex items-start gap-4" data-aos="fade-up" data-aos-delay="200">
                                <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                <a href={googleMapUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                    {address}
                                </a>
                            </li>
                            <li className="flex items-center gap-4" data-aos="fade-up" data-aos-delay="300">
                                <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                                <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                    +{phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-4" data-aos="fade-up" data-aos-delay="400">
                                <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                                <a href={`mailto:${email}`} className="text-muted-foreground hover:text-primary transition-colors">
                                    {email}
                                </a>
                            </li>
                        </ul>
                        <div className="mt-8 rounded-lg overflow-hidden" data-aos="zoom-in" data-aos-delay="500">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.150774738581!2d72.78101377595377!3d22.94491741976079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e7cc888f26979%3A0xac3683cb20476f77!2sPrince%20Industrial%20Hub!5e0!3m2!1sen!2sin!4v1700030048123!5m2!1sen!2sin"
                                width="100%"
                                height="450"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-downgrade"
                            ></iframe>
                        </div>
                    </div>
                    <div data-aos="fade-left" data-aos-delay="100">
                        <Card>
                            <CardHeader>
                                <CardTitle className="font-headline text-2xl">Send us a Message</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ContactForm />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
        </>
    );
}

  
