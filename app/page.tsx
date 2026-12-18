import { PostCard } from "@/components/post-card"
import { SearchBar } from "@/components/search-bar"
import { TagFilter } from "@/components/tag-filter"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import Link from "next/link"

// Mock data - comes from a database in a real app
const mockPosts = [
  {
    id: "1",
    title: "Modern Web Development with React Server Components",
    slug: "react-server-components-modern-web",
    excerpt: "Exploring the details of building fast, SEO-friendly apps with Server Components...",
    content: "# React Server Components\n\nServer Components ile...",
    tags: ["React", "Next.js", "Performance"],
    createdAt: "2024-01-15",
    isDraft: false,
    isSilent: false,
  },
  {
    id: "2",
    title: "Type-Safe API Design with TypeScript",
    slug: "typescript-tip-guvenli-api-tasarimi",
    excerpt: "How to design type-safe APIs for both frontend and backend with TypeScript...",
    content: "# TypeScript API Design\n\n```typescript\ninterface User {\n  id: string\n  name: string\n}\n```",
    tags: ["TypeScript", "API", "Backend"],
    createdAt: "2024-01-12",
    isDraft: false,
    isSilent: true,
  },
  {
    id: "3",
    title: "My Experience with Micro Frontend Architecture",
    slug: "mikro-frontend-mimarisi-deneyimlerim",
    excerpt: "The pros and cons of the micro frontend approach in large-scale projects...",
    content: "# Micro Frontends\n\nWhen working with large teams...",
    tags: ["Architecture", "Frontend", "Microservices"],
    createdAt: "2024-01-10",
    isDraft: true,
    isSilent: false,
  },
]

const allTags = Array.from(new Set(mockPosts.flatMap((post) => post.tags)))

export default function HomePage() {
  // Show only published posts
  const publishedPosts = mockPosts.filter((post) => !post.isDraft)

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">DevLog</h1>
          <p className="text-muted-foreground">A technical thought archive and space of digital expression for developers</p>
        </div>
        <Link href="/editor">
          <Button className="mt-4 md:mt-0">
            <PlusCircle className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1">
          <SearchBar />
        </div>
        <TagFilter tags={allTags} />
      </div>

      {/* Posts Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {publishedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Empty State */}
      {publishedPosts.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
          <p className="text-muted-foreground mb-4">Get started by creating your first post</p>
          <Link href="/editor">
            <Button>
              <PlusCircle className="w-4 h-4 mr-2" />
              Create Your First Post
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
