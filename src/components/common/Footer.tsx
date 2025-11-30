import { Layers, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container max-w-screen-2xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmcGN7FDnVIbbe0QQyp9I2ALIGKmh0yPMO6w&s" alt="Abhayam Polymers Logo" width={32} height={32} className="mix-blend-multiply" />
              <span className="font-bold font-headline inline-block text-lg">Abhayam Polymers</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Leading supplier of high-quality polymer materials, serving industries worldwide with premium plastic resins, granules, and engineering plastics.
            </p>
          </div>
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4 font-headline">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm text-muted-foreground hover:text-primary">Products</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h3 className="font-semibold mb-4 font-headline">Contact Info</h3>
            <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">58, Prince industrial hub, kothiya patiya gam road, Kuha, Ahmedabad, Gujarat 382433</p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <a href="https://wa.me/919429021810" target='_blank' rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary">+919429021810</a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <a href="mailto:Abhayam.polymers@gmail.com" className="text-sm text-muted-foreground hover:text-primary">Abhayam.polymers@gmail.com</a>
                </div>
              </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center">
          <p className="text-center text-sm text-muted-foreground mb-4 md:mb-0">
            © {new Date().getFullYear()} Abhayam Polymers. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
