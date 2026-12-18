import { PostContent } from "@/components/post-content"
import { PostHeader } from "@/components/post-header"
import { RelatedPosts } from "@/components/related-posts"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

// Mock data - comes from a database in a real app
const mockPosts = [
  {
    id: "1",
    title: "Modern Web Development with React Server Components",
    slug: "react-server-components-modern-web",
    excerpt: "Exploring the details of building fast, SEO-friendly apps with Server Components...",
    content: `# Modern Web Development with React Server Components

React Server Components offer a new paradigm in modern web development. With this technology we gain significant advantages in both performance and developer experience.

## What Are Server Components?

Server Components are a technology that renders React components on the server. As a result:

- **Faster initial load**: The JavaScript bundle gets smaller
- **SEO-friendly**: Content is rendered on the server
- **Data access**: Direct database access is possible

## Example Usage

\`\`\`tsx
// Server Component
async function UserProfile({ userId }: { userId: string }) {
  const user = await db.user.findUnique({
    where: { id: userId }
  })
  
  return (
    <div className="user-profile">
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  )
}
\`\`\`

## Client vs Server Components

| Feature | Server Component | Client Component |
|---------|------------------|------------------|
| Render | Server | Browser |
| JavaScript Bundle | Not included | Included |
| Data Access | Direct | Via API |
| Interactivity | No | Yes |

## Conclusion

Server Components are an excellent solution, especially for content-heavy apps. With Next.js 13+ they have become quite easy to use.`,
    tags: ["React", "Next.js", "Performance"],
    createdAt: "2024-01-15",
    isDraft: false,
    isSilent: false,
  },
]

interface PostPageProps {
  params: {
    slug: string
  }
}

export default function PostPage({ params }: PostPageProps) {
  const post = mockPosts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Home
          </Button>
        </Link>
        <Link href={`/editor?edit=${post.slug}`}>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </Link>
      </div>

      {/* Post Header */}
      <PostHeader post={post} />

      {/* Post Content */}
      <PostContent content={post.content} />

      {/* Related Posts */}
      <RelatedPosts currentPost={post} />
    </div>
  )
}

export async function generateMetadata({ params }: PostPageProps) {
  const post = mockPosts.find((p) => p.slug === params.slug)

  if (!post) {
    return {
      title: "Post not found",
    }
  }

  return {
    title: `${post.title} | DevLog`,
    description: post.excerpt,
    keywords: post.tags.join(", "),
  }
}
