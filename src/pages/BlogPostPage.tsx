import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { blogPosts } from '../data/blog';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.slug === slug);

  React.useEffect(() => {
    if (!post) navigate('/blog');
  }, [post, navigate]);

  if (!post) return null;

  return (
    <section className="section">
      <div className="container">
        <Button variant="ghost" onClick={() => navigate(-1)} icon={<ArrowLeft size={16} />}>
          Back
        </Button>
        <SectionHeading eyebrow={post.category} title={post.title} description={post.excerpt} />
        <article style={{ display: 'grid', gap: '1rem', color: 'var(--text-2)', fontSize: '1.05rem' }}>
          <p>
            This is demo content to illustrate article layout. Replace with CMS or MDX content. We emphasize how to build
            safe, observable AI and resilient systems with progressive delivery and airtight guardrails.
          </p>
          <p>
            Key themes: evaluation harnesses, offline/online testing, drift monitoring, policy-based routing, and human-in-the-loop
            review queues to keep AI trustworthy at scale.
          </p>
        </article>
      </div>
    </section>
  );
};

export default BlogPostPage;
