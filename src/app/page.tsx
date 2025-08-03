import "./globals.css";
import React from 'react';
import ProductsPage from "./products/page";
import { Suspense } from 'react';
import Loading from "./loading";

export default function Page() {
  return (
    <div>
        <div className="flex h-screen flex-col items-center justify-items-center mt-[50px]">
            <div>
                 <Suspense fallback={<Loading />}>
                    <ProductsPage />
                 </Suspense>
              </div>
           
      </div>
       
    </div>
  );
}

export const metadata = {
  title: 'Product Dummy Page',
  description: 'This is a description of the product dummy page.',
  keywords: ['products', 'dummy', 'page'],
    authors: [{ name: 'Fanaf.dev', url: 'https://fanaf.dev' }],
    openGraph: {
      title: 'Product Dummy Page',
      description: 'This is a description of the product dummy page.',
      url: 'https://fanaf.dev/product-dummy',
      images: [
        {
          url: 'https://fanaf.dev/product-dummy/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Product Dummy Page',
        },
      ],
    },
};