import { useState } from "react";

export default function PostList({ posts, onAddPost, currentUser }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [commentContent, setCommentContent] = useState({});

  // 發文
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const newPost = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString(),
      owner: currentUser?.username || "匿名",
      comments: []
    };

    onAddPost(newPost);
    setTitle("");
    setContent("");
  };

  // 新增留言
  const handleAddComment = (postId) => {
    const commentText = commentContent[postId];
    if (!commentText) return;

    const updatedPosts = posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: Date.now(),
              content: commentText,
              owner: currentUser?.username || "匿名",
              createdAt: new Date().toISOString()
            }
          ]
        };
      }
      return p;
    });

    onAddPost(updatedPosts, true);
    setCommentContent({ ...commentContent, [postId]: "" });
  };

  // 刪除貼文
  const handleDeletePost = (postId) => {
    const updatedPosts = posts.filter(p => p.id !== postId);
    onAddPost(updatedPosts, true);
  };

  // 刪除留言
  const handleDeleteComment = (postId, commentId) => {
    const updatedPosts = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: p.comments.filter(c => c.id !== commentId)
        };
      }
      return p;
    });
    onAddPost(updatedPosts, true);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '30px', backgroundColor: '#f5f5f5' }}>
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>留言板</h2>

      {/* 發文表單 */}
      <form onSubmit={handleSubmit} style={{
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        marginBottom: '30px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}>
        <input
          type="text"
          placeholder="輸入標題"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }}
        />
        <textarea
          placeholder="輸入貼文內容"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px', resize: 'vertical' }}
        />
        <button type="submit" style={{
          padding: '12px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#4CAF50',
          color: '#fff',
          fontSize: '16px',
          cursor: 'pointer',
          transition: '0.3s'
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#45a049')}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#4CAF50')}
        >
          發文
        </button>
      </form>

      {/* 貼文列表 */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map((p) => (
          <li key={p.id} style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ marginBottom: '8px', color: '#333' }}>{p.title}</h3>
              {(currentUser.role === 'admin' || p.owner === currentUser.username) && (
                <button
                  onClick={() => handleDeletePost(p.id)}
                  style={{ border: 'none', backgroundColor: 'transparent', color: '#f44336', cursor: 'pointer' }}
                >
                  刪除
                </button>
              )}
            </div>
            <p style={{ marginBottom: '10px', color: '#555' }}>{p.content}</p>
            <small style={{ color: '#999' }}>{p.owner} - {new Date(p.createdAt).toLocaleString()}</small>

            {/* 留言列表 */}
            <ul style={{ listStyle: 'none', paddingLeft: '15px', marginTop: '15px' }}>
              {p.comments.map((c) => (
                <li key={c.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee', fontSize: '14px', color: '#444', display: 'flex', justifyContent: 'space-between' }}>
                  <span><strong>{c.owner}</strong>: {c.content} - <small style={{ color: '#999' }}>{new Date(c.createdAt).toLocaleString()}</small></span>
                  {(currentUser.role === 'admin' || c.owner === currentUser.username) && (
                    <button
                      onClick={() => handleDeleteComment(p.id, c.id)}
                      style={{ border: 'none', backgroundColor: 'transparent', color: '#f44336', cursor: 'pointer' }}
                    >
                      刪除
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {/* 新增留言 */}
            <div style={{ display: 'flex', marginTop: '10px', gap: '10px' }}>
              <input
                type="text"
                placeholder="留言..."
                value={commentContent[p.id] || ''}
                onChange={(e) => setCommentContent({ ...commentContent, [p.id]: e.target.value })}
                style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }}
              />
              <button
                onClick={() => handleAddComment(p.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#2196F3',
                  color: '#fff',
                  cursor: 'pointer',
                  transition: '0.3s'
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#1976d2')}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#2196F3')}
              >
                留言
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
