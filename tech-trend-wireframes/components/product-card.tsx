import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  category: string;
}

export function ProductCard({ id, name, price, category }: ProductCardProps) {
  return (
    <Card className="border border-border overflow-hidden hover:shadow-md transition-shadow">
      <div className="bg-muted h-48 flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <div className="text-4xl font-light mb-2">□</div>
          <p className="text-xs">{category}</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm mb-2 line-clamp-2">{name}</h3>
        <p className="text-muted-foreground text-xs mb-3">{category}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-base">${price.toFixed(2)}</span>
          <Link href={`/products/${id}`}>
            <Button variant="default" size="sm">
              View
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
