import React, { useState } from 'react';

type Post = {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  liked: boolean;
};

type PostProps = {
  post: Post;
  onEdit: (postID: string, title: string, content: string) => void;
  onDelete: (postID: string) => void;
  onLike: (postID: string) => void;
  isLikeLoading: boolean;
};

export default function PostCard({ post, onEdit, onDelete, onLike, isLikeLoading }: PostProps) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post.title);
  const [editContent, setEditContent] = useState(post.content);

  const handleSave = () => {
    onEdit(post.id, editTitle, editContent);
    setEditing(false);
  };

  if (editing) {
    return (
      <div style={{marginBottom: 15, padding: 15, border: '2px solid #334155', borderRadius: 8, backgroundColor: '#fff',}}>
        <input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Title"
          style={{width: '100%' as const, padding: 8, marginTop: 5, marginBottom: 10, boxSizing: 'border-box' as const, border: '2px solid #334155', borderRadius: 8}}
        />
        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          placeholder="Content"
          style={{width: '100%' as const, padding: 8, marginTop: 5, marginBottom: 10, boxSizing: 'border-box' as const, border: '2px solid #334155', borderRadius: 8, minHeight: 80, resize: 'vertical' as const }}
        />
        <button type="button" onClick={handleSave} style={{marginRight: 8, padding: '6px 12px', fontSize: 14, border: '1px solid #334155', borderRadius: 8, cursor: 'pointer' as const}}>
          Save
        </button>
        <button type="button" onClick={() => setEditing(false)} style={{marginRight: 8, padding: '6px 12px', fontSize: 14, border: '1px solid #334155', borderRadius: 8, cursor: 'pointer' as const}}>
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div style={{marginBottom: 15, padding: 15, border: '2px solid #334155', borderRadius: 8, backgroundColor: '#fff',}}>
      <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem' }}>{post.title}</h3>
      <p style={{ margin: '0 0 10px', whiteSpace: 'pre-wrap' }}>{post.content}</p>
      <p style={{ margin: 0, fontSize: 14, color: '#555' }}>
        By {post.author} at {new Date(post.createdAt).toLocaleString()}
      </p>
      <div style={{ marginTop: 12 }}>
        <button
          type="button"
          onClick={() => onLike(post.id)}
          disabled={isLikeLoading}
          style={{ marginRight: 8, padding: '6px 12px', fontSize: 14, border: '1px solid #334155', borderRadius: 8, cursor: 'pointer' }}
        >
          {post.liked ? '❤️ Liked' : '🤍 Like'}
        </button>
        <button type="button" onClick={() => setEditing(true)} style={{marginRight: 8, padding: '6px 12px', fontSize: 14, border: '1px solid #334155', borderRadius: 8, cursor: 'pointer' as const}}>
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(post.id)}
          style={{marginRight: 8, padding: '6px 12px', fontSize: 14, border: '1px solid #334155', borderRadius: 8, cursor: 'pointer' as const}}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
