export interface Author {
    name: string;
    role: string;
    avatar: string;
}

export interface Blog {
    id: string;
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
    readTime?: string;
    author?: Author;
}
