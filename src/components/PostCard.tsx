import React from 'react';
import { Link } from 'react-router-dom';
import { type Post } from '../types';

interface PostCardProps {
    post: Post;
    onDelete?: (id: number) => void;
    onEdit?: (post: Post) => void;
    isView?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({
    post,
    onDelete,
    onEdit,
    isView = false
}) => {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editContent, setEditContent] = React.useState(post.content);

    const handleSave = () => {
        if (onEdit && editContent.trim()) {
            onEdit({ ...post, content: editContent });
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setEditContent(post.content);
        setIsEditing(false);
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="post-card">
            {!isView && (
                <Link to={`/posts/${post.id}`} className="post-card-link">
                    <div className="post-card-content">
                        <p className="post-card-text">{post.content}</p>
                        <div className="post-card-footer">
                            <span className="post-card-date">{formatDate(post.created)}</span>
                        </div>
                    </div>
                </Link>
            )}

            {isView && (
                <div className="post-card-content">
                    <div className="post-card-header">
                        <button
                            className="post-card-close"
                            onClick={() => window.history.back()}
                        >
                            ✕
                        </button>
                    </div>

                    {!isEditing ? (
                        <>
                            <p className="post-card-text">{post.content}</p>
                            <div className="post-card-footer">
                                <span className="post-card-date">{formatDate(post.created)}</span>
                            </div>
                            <div className="post-card-actions">
                                <button
                                    className="btn btn-edit"
                                    onClick={() => setIsEditing(true)}
                                >
                                    ✎ Редактировать
                                </button>
                                <button
                                    className="btn btn-delete"
                                    onClick={() => onDelete?.(post.id)}
                                >
                                    🗑 Удалить
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <textarea
                                className="post-card-edit"
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                rows={4}
                            />
                            <div className="post-card-actions">
                                <button className="btn btn-save" onClick={handleSave}>
                                    💾 Сохранить
                                </button>
                                <button className="btn btn-cancel" onClick={handleCancel}>
                                    ✕ Отмена
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default PostCard;