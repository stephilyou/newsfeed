import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import Header from '@/components/header';
import CreatePostForm from '@/components/CreatePostForm';
import PostCard from '@/components/PostCard';
import { getSessionID } from '@/lib/utils';
import { request } from '@/lib/graphql';
import { GET_FEED, UPDATE_POST, DELETE_POST, TOGGLE_LIKE_POST } from '@/lib/queries';

type Post = {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  liked: boolean;
};

type FeedResult = {
  feed: { posts: Post[]; 
  nextCursor: string | null };
};

export default function Dashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [likingId, setLikingId] = useState<string | null>(null);
  const sessionId = getSessionID();
  const hasMore = useRef(false);

  async function loadFeed(cursor: string | null, append = false) {
    const res = await request<FeedResult>(GET_FEED, { cursor });
    const feed = res.data?.feed;
    if (!feed) return;
    if (append) {
      const ids = new Set(posts.map((p) => p.id));
      const newPosts = feed.posts.filter((p: Post) => !ids.has(p.id));
      setPosts((prev) => [...prev, ...newPosts]);
    } else {
      setPosts(feed.posts);
    }
    setNextCursor(feed.nextCursor);
  }

  useEffect(() => {
    setLoading(true);
    setError(null);
    loadFeed(null)
      .catch((e) => setError(e instanceof Error ? e : new Error(String(e))))
      .finally(() => setLoading(false));
  }, []);

  function onPostCreated() {
    hasMore.current = false;
    setError(null);
    loadFeed(null);
  }

  function loadMore() {
    if (!nextCursor) return;
    hasMore.current = true;
    setLoadingMore(true);
    loadFeed(nextCursor, true).finally(() => setLoadingMore(false));
  }

  async function onLike(postId: string) {
    setLikingId(postId);
    try {
      const res = await request<{ toggleLikePost: { liked: boolean } }>(
        TOGGLE_LIKE_POST,
        { postID: postId, sessionID: sessionId },
        { postID: postId }
      );
      const liked = res.data?.toggleLikePost?.liked;
      if (liked !== undefined) {
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? { ...p, liked } : p))
        );
      }
    } finally {
      setLikingId(null);
    }
  }

  async function onDelete(postId: string) {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await request(DELETE_POST, { postID: postId }, { postID: postId });
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch {
      alert('Failed to delete post. Please try again.');
    }
  }

  async function onEdit(postId: string, title: string, content: string) {
    try {
      await request(UPDATE_POST, { postID: postId, title, content }, { postID: postId });
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, title, content } : p))
      );
    } catch {
      alert('Failed to update post. Please try again.');
    }
  }

  function retry() {
    setError(null);
    setLoading(true);
    hasMore.current = false;
    loadFeed(null)
      .catch((e) => setError(e instanceof Error ? e : new Error(String(e))))
      .finally(() => setLoading(false));
  }

  const isTimeout = error?.message.includes('timeout') || error?.message.includes('abort');

  return (
    <>
      <Head>
        <title>Newsfeed</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <main style={{ minHeight: '100vh', maxWidth: 700, margin: '0 auto', padding: 20 }}>
        <CreatePostForm onCreatePost={onPostCreated} />

        {loading && !posts.length && <p>Loading...</p>}

        {error && (
          <div style={{ marginTop: 16, padding: 16, border: '2px solid #dc2626', borderRadius: 8, background: '#fef2f2' }}>
            <p style={{ color: '#dc2626', margin: '0 0 12px' }}>
              {error.message}
              {isTimeout && ' (timed out)'}
            </p>
            <button type="button" onClick={retry} style={{padding: '10px 24px', fontSize: 16, background: '#334155', color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer' }}>
              Retry
            </button>
          </div>
        )}

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onEdit={onEdit}
            onDelete={onDelete}
            onLike={onLike}
            isLikeLoading={likingId === post.id}
          />
        ))}

        {nextCursor && (
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <button
              type="button"
              onClick={loadMore}
              disabled={loadingMore}
              style={{padding: '10px 24px', fontSize: 16, background: '#334155', color: 'white', border: 'none', borderRadius: 8, cursor: loadingMore ? 'not-allowed' : 'pointer' }}
            >
              {loadingMore ? 'Loading...' : 'Load more'}
            </button>
          </div>
        )}
      </main>
    </>
  );
}
