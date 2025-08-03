'use client';

import { useState } from "react";
import React, { useEffect } from 'react';

export default function Loading() { 
   const [loading, setLoading] = useState(true);
   const [progress, setProgress] = useState(0);
   useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev <100 ) {
                    return prev + 1;
                }
                clearInterval(interval);
                setLoading(false);
                return prev;
            });
        }, 20); 
        return () => clearInterval(interval);
    }, []);

return (
     <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white/70 backdrop-blur-sm">
            <div className="font-pixel animate-bounce justify-items-center content-center text-center mt-5">Loading... {progress}%</div>
            <div className="h-2 w-64 rounded bg-gray-200 overflow-hidden">
                <div
                    className="h-full bg-green-500 transition-all duration-200"
                    style={{ width: `${progress}%` }}>
                </div>
            </div>
        </div>
    );
}