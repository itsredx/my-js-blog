"use client";

import { usePosts } from "@/context/PostContext";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Post } from "@/types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from 'next/link';
import { Skeleton } from "@/components/ui/skeleton";

export default function PostDetailPage() {
  const { posts } = usePosts();
  const params = useParams();
  const [post, setPost] = useState<Post | undefined | null>(undefined); // undefined: loading, null: not found

  useEffect(() => {
    // Wait for posts to be loaded from local storage before trying to find the post.
    if (posts.length > 0 && params.id) {
      const foundPost = posts.find(p => p.id === params.id);
      setPost(foundPost || null);
    } else if(params.id) {
      // If posts are not loaded yet, keep it in loading state
      // This handles the initial render where posts might be empty
      // before useLocalStorage hydrates.
      const foundPost = posts.find(p => p.id === params.id);
      if(foundPost){
        setPost(foundPost)
      } else if (localStorage.getItem('posts') && JSON.parse(localStorage.getItem('posts')!).length === 0) {
        setPost(null)
      }
    }
  }, [params.id, posts]);
  

  if (post === undefined) {
    return (
      <div className="container mx-auto p-4 md:p-8 max-w-3xl">
         <Skeleton className="h-9 w-40 mb-4" />
         <Card>
            <CardHeader>
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-4 w-1/4 mt-2" />
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-2/3" />
            </CardContent>
         </Card>
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="container mx-auto p-4 md:p-8 text-center py-20">
        <h2 className="text-2xl font-semibold mb-4">Post Not Found</h2>
        <p className="text-muted-foreground mb-6">The post you are looking for does not exist or has been moved.</p>
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to all posts
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-3xl">
        <Button asChild variant="ghost" className="mb-4 -ml-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to all posts
          </Link>
        </Button>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-3xl lg:text-4xl font-bold font-headline leading-tight">{post.title}</CardTitle>
            <CardDescription className="pt-2">
              Published on {new Date(post.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-t pt-6 mt-4">
              <p className="whitespace-pre-wrap text-base md:text-lg leading-relaxed">{post.body}</p>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
