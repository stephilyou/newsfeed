import React, { useState } from 'react';
import { request } from '@/lib/graphql';
import { CREATE_POST } from '@/lib/queries';

type Props = { onCreatePost?: () => void };

export default function CreatePostForm({ onCreatePost }: Props) {
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await request(CREATE_POST, { title, content, author });
      setAuthor('');
      setTitle('');
      setContent('');
      onCreatePost?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 700, margin: '20px auto', padding: 20, border: '2px solid #334155', borderRadius: 8 }}>
      <h2 style={{ marginTop: 0, fontSize: '1.5rem', fontWeight: 600 }}>
        Create a post
      </h2>
      {error && <p style={{ color: 'red', marginBottom: 10 }}>{error}</p>}
      <div style={{ marginBottom: 15, padding: 10, border: '2px solid #334155', borderRadius: 8 }}>
        <label htmlFor="author">Author</label>
        <br />
        <input
          id="author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          disabled={isSubmitting}
          style={{ width: '100%', padding: 8, marginTop: 5, boxSizing: 'border-box', border: '2px solid #334155' }}
        />
      </div>
      <div style={{ marginBottom: 15, padding: 10, border: '2px solid #334155', borderRadius: 8 }}>
        <label htmlFor="title">Title</label>
        <br />
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={isSubmitting}
          style={{ width: '100%', padding: 8, marginTop: 5, boxSizing: 'border-box', border: '2px solid #334155' }}
        />
      </div>
      <div style={{ marginBottom: 15, padding: 10, border: '2px solid #334155', borderRadius: 8 }}>
        <label htmlFor="content">Content</label>
        <br />
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          disabled={isSubmitting}
          style={{
            width: '100%',
            padding: 8,
            marginTop: 5,
            minHeight: 100,
            boxSizing: 'border-box',
            border: '2px solid #334155',
          }}
        />
      </div>
      <div style={{ textAlign: 'center', marginTop: 15 }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: '10px 24px',
            fontSize: 16,
            backgroundColor: '#334155',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
          }}
        >
          {isSubmitting ? 'Posting...' : 'Post'}
        </button>
      </div>
    </form>
  );
}
