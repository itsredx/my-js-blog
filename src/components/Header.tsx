import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card border-b sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link
          href="/"
          className="text-2xl font-bold font-headline text-foreground hover:opacity-80 transition-opacity"
        >
          Persist.ly
        </Link>
        <Button asChild>
          <Link href="/posts/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>
    </header>
  );
}
