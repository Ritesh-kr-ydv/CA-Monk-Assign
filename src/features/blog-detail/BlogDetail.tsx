import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getBlogById } from "@/api/blogs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Share2, ThumbsUp, MessageSquare } from "lucide-react"

export const BlogDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => getBlogById(id!),
        enabled: !!id
    });

    if (isLoading) return <div className="p-8">Loading...</div>
    if (error) return <div className="p-8 text-red-500">Error loading blog details</div>
    if (!blog) return <div className="p-8">Blog not found</div>

    return (
        <div className="max-w-3xl mx-auto pb-10">
            {/* Cover Image */}
            <div className="w-full h-64 md:h-96 rounded-xl overflow-hidden mb-8 relative">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Header Info */}
            <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary" className="text-xs font-bold uppercase tracking-wide">
                    {blog.category?.[0] || 'BLOG'}
                </Badge>
                <span className="text-muted-foreground text-sm">•</span>
                <span className="text-muted-foreground text-sm">{blog.readTime || '5 min read'}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight mb-6">{blog.title}</h1>

            <div className="flex gap-2 mb-8">
                <Button variant="default" size="sm" className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                    <Share2 className="w-4 h-4" /> Share Article
                </Button>
            </div>

            {/* Meta Card */}
            <div className="bg-muted/30 p-6 rounded-lg grid grid-cols-3 gap-4 mb-8 text-center border">
                <div>
                    <div className="text-xs text-muted-foreground uppercase mb-1">Category</div>
                    <div className="font-semibold text-sm">{blog.category?.join(" & ")}</div>
                </div>
                <div className="border-l border-r">
                    <div className="text-xs text-muted-foreground uppercase mb-1">Read Time</div>
                    <div className="font-semibold text-sm">{blog.readTime || '5 Mins'}</div>
                </div>
                <div>
                    <div className="text-xs text-muted-foreground uppercase mb-1">Date</div>
                    <div className="font-semibold text-sm">{new Date(blog.date).toLocaleDateString()}</div>
                </div>
            </div>

            {/* Content */}
            <div className="prose prose-slate dark:prose-invert max-w-none mb-12">
                <p className="whitespace-pre-wrap leading-relaxed text-lg text-muted-foreground">
                    {blog.content}
                </p>
                {/* Fallback mock content if short */}
                {blog.content.length < 100 && (
                    <div className="space-y-4 mt-4 text-lg text-muted-foreground">
                        <p>Automation is no longer a buzzword; it's a reality. Routine tasks like data entry, reconciliation, and payroll processing are being automated at an unprecedented pace.</p>
                        <h3 className="text-foreground font-bold text-xl mt-8 mb-4">The Rise of Automated Accounting</h3>
                        <p>This shift allows finance professionals to focus on high-value activities such as:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Strategic financial planning and analysis.</li>
                            <li>Risk management and compliance auditing.</li>
                            <li>Advisory services for business growth.</li>
                        </ul>
                    </div>
                )}
            </div>

            {/* Author Footer */}
            {blog.author && (
                <div className="border-t pt-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={blog.author.avatar} />
                            <AvatarFallback>{blog.author.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-bold text-sm">{blog.author.name}</div>
                            <div className="text-xs text-muted-foreground">{blog.author.role}</div>
                        </div>
                    </div>
                    <div className="flex gap-4 text-muted-foreground">
                        <ThumbsUp className="w-5 h-5 cursor-pointer hover:text-foreground" />
                        <MessageSquare className="w-5 h-5 cursor-pointer hover:text-foreground" />
                    </div>
                </div>
            )}
        </div>
    )
}
