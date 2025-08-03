'use client';  
import React, { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import SearchProductPage from './search/page';
import Loading from '../loading';

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  images: string[];
  limit : number;
  total: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://dummyjson.com/products');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setProducts(data.products);
            } catch (error) {
                setError('Failed to fetch products');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

  return (
    <div>
       {loading ? (
         <Loading />
       ): error ? ( 
           <div className="font-pixel text-red-500">{error}</div>
       ) : (
         <div>   
           <h1 className='text-4xl font-bold text-start font-pixel mb-5'>Products.</h1>
            <SearchProductPage />
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-[1200px] max-h-[1200px] mt-[50px] mb-[4450px] rounded-xl">
                {products.map((products) => (
                    <div key={products.id}>
                        <div className="border p-4 rounded-lg shadow-md border-double
                        border-zinc-500">
                            <img src={products.thumbnail} alt={products.title} className='w-full h-full font-pixel object-cover rounded-md mb-4 hover:scale-105 transition-transform duration-200' />
                            <h2 className='text-gray-800 font-semibold font-pixel'>
                                {products.title}
                            </h2>
                            <p className="text-gray-600 mb-2 mt-2 line-clamp-2">{products.description}</p>
                            <div className="flex mt-2 items-center justify-between">
                            <p className="text-green-500 font-semibold font-pixel ">${products.price}</p>
                            <div className="mt-2 col items-center space-x-2 font-pixel mb-2">
                                <Badge className="bg-blue-100 text-blue-800 font-bold gap-2 shadow-sm">{products.category}</Badge>
                                <Badge className={products.category === 'groceries' ? 'text-red-800 font-bold bg-red-200 gap-2 shadow-sm' : 'hidden'}>SALE 🔥</Badge>
                            </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        )}
    </div>
  );
}
