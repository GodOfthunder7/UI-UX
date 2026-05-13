'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { products } from '@/lib/products-data';
import Link from 'next/link';
import { ChevronLeft, Star } from 'lucide-react';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ProductDetailPage(props: PageProps) {
  const params = props.params as unknown as { id: string };
  const productId = parseInt(params.id);
  const product = products.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        <main className="flex-1 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-muted-foreground">Product not found</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <Link href="/products" className="flex items-center gap-2 text-sm text-muted-foreground mb-8 hover:text-foreground">
            <ChevronLeft className="w-4 h-4" />
            Back to Products
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Product Image */}
            <div className="bg-muted rounded-lg h-96 flex items-center justify-center border border-border">
              <div className="text-center text-muted-foreground">
                <div className="text-6xl font-light mb-4">□</div>
                <p className="text-sm">{product.category}</p>
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-2 inline-block">
                  {product.category}
                </span>
                <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(127 reviews)</span>
                </div>

                <p className="text-6xl font-bold mb-6">${product.price.toFixed(2)}</p>

                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  This premium {product.category.toLowerCase()} product combines cutting-edge technology with sleek design. 
                  Perfect for professionals and enthusiasts alike. Experience superior quality and performance.
                </p>

                <div className="bg-secondary rounded-lg p-6 mb-8">
                  <h3 className="font-semibold mb-4">Key Features</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-foreground rounded-full"></span>
                      Premium build quality
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-foreground rounded-full"></span>
                      Advanced specifications
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-foreground rounded-full"></span>
                      1-year warranty included
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-foreground rounded-full"></span>
                      Free shipping on orders over $50
                    </li>
                  </ul>
                </div>
              </div>

              {/* Purchase Section */}
              <div className="border-t border-border pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-semibold">Quantity:</span>
                  <div className="flex items-center border border-border rounded-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-secondary"
                    >
                      −
                    </button>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center border-0"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-secondary"
                    >
                      +
                    </button>
                  </div>
                </div>

                <Link href="/cart">
                  <Button size="lg" className="w-full">
                    Add to Cart
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Products Section */}
          <div className="border-t border-border pt-12">
            <h2 className="text-2xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {products
                .filter((p) => p.category === product.category && p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct) => (
                  <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                    <div className="border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                      <div className="bg-muted h-40 flex items-center justify-center">
                        <div className="text-3xl font-light text-muted-foreground">□</div>
                      </div>
                      <div className="p-4">
                        <p className="font-semibold text-sm mb-1 line-clamp-2">{relatedProduct.name}</p>
                        <p className="text-muted-foreground text-xs mb-2">{relatedProduct.category}</p>
                        <p className="font-bold">${relatedProduct.price.toFixed(2)}</p>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
