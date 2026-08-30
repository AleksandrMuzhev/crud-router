import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import PostCard from './components/PostCard';
import PostForm from './components/PostForm';
import { type Post } from './types';
import './App.css';

const API_URL = 'http://localhost:7070/posts';

// Компонент для списка постов
const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Ошибка загрузки');
      const data = await response.json();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить посты');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Ошибка удаления');
      await fetchPosts();
    } catch (err) {
      alert('Не удалось удалить пост');
    }
  };

  if (loading) return <div className="loading">⏳ Загрузка...</div>;
  if (error) return <div className="error">❌ {error}</div>;

  return (
    <div className="container">
      <div className="header">
        <h1>📝 Посты</h1>
        <button className="btn btn-create" onClick={() => navigate('/posts/new')}>
          ➕ Создать пост
        </button>
      </div>
      <div className="posts-grid">
        {posts.length === 0 ? (
          <div className="empty">Нет постов. Создайте первый!</div>
        ) : (
          posts.map((post) => (
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))
        )}
      </div>
    </div>
  );
};

// Компонент для создания поста
const PostCreate: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (content: string) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content }),
      });
      if (!response.ok) throw new Error('Ошибка создания');
      navigate('/');
    } catch (err) {
      alert('Не удалось создать пост');
    }
  };

  return <PostForm onSubmit={handleSubmit} />;
};

// Компонент для просмотра поста
const PostView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/${id}`);
      if (!response.ok) throw new Error('Пост не найден');
      const data = await response.json();
      setPost(data.post);
      setError(null);
    } catch (err) {
      setError('Пост не найден');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!post) return;
    try {
      const response = await fetch(`${API_URL}/${post.id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Ошибка удаления');
      navigate('/');
    } catch (err) {
      alert('Не удалось удалить пост');
    }
  };

  const handleEdit = async (updatedPost: Post) => {
    try {
      const response = await fetch(`${API_URL}/${updatedPost.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPost),
      });
      if (!response.ok) throw new Error('Ошибка сохранения');
      await fetchPost();
    } catch (err) {
      alert('Не удалось сохранить изменения');
    }
  };

  if (loading) return <div className="loading">⏳ Загрузка...</div>;
  if (error || !post) return <div className="error">❌ {error || 'Пост не найден'}</div>;

  return (
    <div className="container">
      <PostCard post={post} onDelete={handleDelete} onEdit={handleEdit} isView />
    </div>
  );
};

// Главный компонент App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts/new" element={<PostCreate />} />
        <Route path="/posts/:id" element={<PostView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;