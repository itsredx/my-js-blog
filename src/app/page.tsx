"use client";

import Link from 'next/link';
import { usePosts } from '@/context/PostContext';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';

export default function Home() {
  const { posts } = usePosts();

  const createExcerpt = (text: string, length = 150) => {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      {posts.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{post.title}</CardTitle>
                <CardDescription>
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground leading-relaxed">
                  {createExcerpt(post.body)}
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="p-0 h-auto text-base">
                  <Link href={`/posts/${post.id}`}>Read More &rarr;</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 flex flex-col items-center">
          <div className="bg-primary/20 rounded-full p-4 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><path d="M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M2 15h10"/><path d="m5 12-3 3 3 3"/></svg>
          </div>
          <h2 className="text-3xl font-semibold font-headline mb-4">Your journal awaits</h2>
          <p className="text-muted-foreground mb-8 max-w-md">
            It seems you haven't written any posts yet. Start by creating your first entry and share your thoughts with the world.
          </p>
          <Button asChild size="lg">
            <Link href="/posts/create">
              <PlusCircle className="mr-2 h-5 w-5" /> Create your first post
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
