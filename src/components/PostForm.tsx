import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface PostFormProps {
    onSubmit: (content: string) => void;
    initialContent?: string;
    buttonText?: string;
}

const PostForm: React.FC<PostFormProps> = ({
    onSubmit,
    initialContent = '',
    buttonText = 'Опубликовать'
}) => {
    const [content, setContent] = useState(initialContent);
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (content.trim()) {
            onSubmit(content.trim());
            setContent('');
        }
    };

    return (
        <div className="post-form">
            <div className="post-form-header">
                <h2>✏️ Создать пост</h2>
                <button
                    className="post-form-close"
                    onClick={() => navigate('/')}
                >
                    ✕
                </button>
            </div>
            <form onSubmit={handleSubmit}>
                <textarea
                    className="post-form-textarea"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Введите текст поста..."
                    rows={6}
                    autoFocus
                />
                <div className="post-form-actions">
                    <button type="submit" className="btn btn-submit">
                        {buttonText}
                    </button>
                    <button
                        type="button"
                        className="btn btn-cancel"
                        onClick={() => navigate('/')}
                    >
                        Отмена
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostForm;