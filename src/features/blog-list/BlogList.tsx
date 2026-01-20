import { useQuery } from "@tanstack/react-query"
import { getBlogs } from "@/api/blogs"
import { Card } from "../../components/ui/card";
import { CardContent } from "../../components/ui/card";
import { CardDescription } from "../../components/ui/card";
import { CardHeader } from "../../components/ui/card";
import { CardTitle } from "../../components/ui/card";
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { Plus } from "lucide-react"

export const BlogList = () => {
    const navigate = useNavigate();
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: getBlogs
    });

    if (isLoading) return <div className="p-4">Loading blogs...</div>
    if (error) return <div className="p-4 text-red-500">Error loading blogs</div>

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Latest Articles</h2>
                <Button size="sm" onClick={() => navigate('/create')}>
                    <Plus className="mr-2 h-4 w-4" /> New Blog
                </Button>
            </div>

            <div className="space-y-4">
                {blogs?.map((blog) => (
                    <Link to={`/blogs/${blog.id}`} key={blog.id} className="block">
                        <Card className="hover:bg-accent/50 transition-all duration-300 cursor-pointer border-transparent border-l-4 hover:border-l-primary hover:shadow-2xl shadow-none bg-transparent">
                            <CardHeader className="p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex gap-2">
                                        {blog.category.map((cat) => (
                                            <Badge key={cat} variant="secondary" className="text-[10px] px-2 py-0 h-5">
                                                {cat}
                                            </Badge>
                                        ))}
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                        {new Date(blog.date).toLocaleDateString()}
                                    </span>
                                </div>
                                <CardTitle className="text-base font-bold mb-1">{blog.title}</CardTitle>
                                <CardDescription className="line-clamp-2 text-xs">
                                    {blog.description}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
