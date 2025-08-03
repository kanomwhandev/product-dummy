import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-static'

export default function NotFound() {
    return (
        <div className="flex h-screen flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-center p-6">
            {/* 404 Heading */}
            <h1 className="text-7xl font-extrabold text-gray-800 dark:text-white animate-pulse">
                404
            </h1>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-4">
                Oops! Page not found.
            </h2>

            {/* Message */}
            <p className="text-gray-600 dark:text-gray-400 mt-2">
                {`The page you're looking for doesn't exist or has been moved.`}
            </p>

            {/* Home Button */}
            <Button asChild className="mt-6">
                <Link href="/tools">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Return Home
                </Link>
            </Button>
        </div>
    )
}
