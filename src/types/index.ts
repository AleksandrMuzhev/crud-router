/** Тип для поста */
export interface Post {
    id: number;
    content: string;
    created: number;
}

/** Тип для ответа с сервера */
export interface PostsResponse {
    posts: Post[];
}

/** Тип для пропсов карточки */
export interface PostCardProps {
    post: Post;
    onDelete?: (id: number) => void;
    onEdit?: (post: Post) => void;
}