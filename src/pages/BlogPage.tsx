import React from 'react';
import { NavLink } from 'react-router-dom';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import Reveal from '../components/motion/Reveal';
import { blogPosts } from '../data/blog';

const BlogPage: React.FC = () => (
  <section className="section">
    <div className="container">
      <SectionHeading
        eyebrow="Insights"
        title="Signals from the field."
        description="Deep dives on AI safety, performance, and resilient engineering for enterprise teams."
      />
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {blogPosts.map((post) => (
          <Reveal key={post.slug} y={14}>
            <NavLink to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
              <Card className="shadowed">
                <div className="pill" style={{ marginBottom: '0.6rem' }}>{post.category}</div>
                <h3 style={{ margin: '0 0 0.35rem' }}>{post.title}</h3>
                <p style={{ margin: '0 0 0.65rem' }}>{post.excerpt}</p>
                <div style={{ color: 'var(--text-3)', fontSize: '0.95rem' }}>
                  {post.date} · {post.readingTime}
                </div>
              </Card>
            </NavLink>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default BlogPage;
