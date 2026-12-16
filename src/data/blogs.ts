import { BlogPost } from '@/types/blog'

export const blogs: BlogPost[] = [
  {
    id: 'crosshold-benchmark',
    title: 'Right company, wrong filing: a filtered baseline tied my graph RAG on 1,948 SEC questions',
    readTime: 'X Article',
    description: 'Where filtering matched graph RAG on SEC filings, and what the graph adds beyond recall.',
    date: '2026-12-15',
    author: 'Md Meraj Alam',
    externalUrl: 'https://x.com/Merajamz/status/2132702913957163198',
  },
  {
    id: 'tier2-migration',
    title: 'Migrating a High-Traffic Tier-2 Service',
    readTime: '11 min read',
    externalUrl: 'https://medium.com/@mdmerajalam821/migrating-a-high-traffic-tier-2-service-045e1e80082c'
  },
]

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogs.find(blog => blog.id === id)
}
