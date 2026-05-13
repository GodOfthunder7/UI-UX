'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/products-data';
import Link from 'next/link';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-accent text-accent-foreground py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Premium Tech Products
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Discover cutting-edge technology for your lifestyle
          </p>
          <Link href="/products">
            <Button size="lg" variant="default">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
          <p className="text-muted-foreground mb-8">Check out our latest selection</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-secondary py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-muted h-20 w-20 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-light">◇</span>
            </div>
            <h3 className="font-semibold mb-2">Fast Shipping</h3>
            <p className="text-sm text-muted-foreground">Get your orders delivered quickly</p>
          </div>
          <div className="text-center">
            <div className="bg-muted h-20 w-20 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-light">◆</span>
            </div>
            <h3 className="font-semibold mb-2">Quality Assured</h3>
            <p className="text-sm text-muted-foreground">All products are carefully selected</p>
          </div>
          <div className="text-center">
            <div className="bg-muted h-20 w-20 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-light">■</span>
            </div>
            <h3 className="font-semibold mb-2">24/7 Support</h3>
            <p className="text-sm text-muted-foreground">We're here to help anytime</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
