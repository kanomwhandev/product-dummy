'use client';  
import React, { useState, useEffect } from 'react';
// import LoadingSkeleton from '../loading/loading-skeleton';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input'

interface SearchProduct {
  product : [
    {
      id: string,
      title: string,
      category: string
    }
  ]
}

export default function SearchProductPage() {
    const [searchProducts, setSearchProducts] = useState<SearchProduct[]>([]);
      const [error, setError] = useState<string | null>(null);
      const [loading, setLoading] = useState(true);

     useEffect(() => {
            const fetchSearchProducts = async () => {
                 try {
                const response = await fetch('https://dummyjson.com/products/search?q=phone');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setSearchProducts(data.products);
            } catch (error) {
                setError('Failed to fetch products');
            } finally {
                setLoading(false);
            }
            };

            fetchSearchProducts();
        }, []);
return (
    <div className="flex flex-col">
        <div className="flex items-center">
            <Badge className="mr-2 text-lg bg-inherit bg-blend-color-dodge bg-zinc-300 border-zinc-500">🔎</Badge>
            <Input type="search" placeholder="Search products..." className='max-w-[260px] p-2 border rounded-md border-zinc-500' />
        </div>  
    </div>
    )
}