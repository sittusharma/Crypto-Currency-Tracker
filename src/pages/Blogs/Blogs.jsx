// src/pages/Blogs/Blogs.jsx
import React from "react";
import "./blogs.css";
const blogs = [
  {
    id: 1,
    title: "What Is Bitcoin? Beginner Guide",
    date: "Jan 2, 2026",
    tag: "Basics",
    readTime: "5 min read",
    description:
      "Understand how Bitcoin works, why it was created, and what makes it different from traditional money.",
  },
  {
    id: 2,
    title: "How to Read Crypto Price Charts",
    date: "Dec 28, 2025",
    tag: "Trading",
    readTime: "7 min read",
    description:
      "Learn candlesticks, support and resistance, and key indicators used by traders to analyze coins.",
  },
  {
    id: 3,
    title: "Top 5 Mistakes New Investors Make",
    date: "Dec 15, 2025",
    tag: "Investing",
    readTime: "6 min read",
    description:
      "Avoid common pitfalls like over‑leveraging, chasing pumps, and ignoring risk management.",
  },
  {
    id: 4,
    title: "What Is DeFi? Decentralized Finance Explained",
    date: "Nov 30, 2025",
    tag: "DeFi",
    readTime: "8 min read",
    description:
      "See how lending, borrowing, and yield farming work without banks using smart contracts.",
  },
  {
    id: 5,
    title: "What Is Crypto?  Explained",
    date: "Nov 30, 2025",
    tag: "Crypto",
    readTime: "2 min read",
    description:
      "See how lending, borrowing, and yield farming work without banks using smart contracts.",
  },
  {
    id: 6,
    title: "What Is Rupees? Rupees Explained",
    date: "Nov 30, 2025",
    tag: "Rupees",
    readTime: "1 min read",
    description:
      "See how lending, borrowing, and yield farming work without banks using smart contracts.",
  },
];

function Blogs() {
  return (
    <div className="blogs">
      <div className="blogs-header">
        <h1>Latest Crypto Blogs</h1>
        <p>
          Insights, guides, and tips to help you understand the crypto
          market better.
        </p>
      </div>

      <div className="blogs-grid">
        {blogs.map((blog) => (
          <article key={blog.id} className="blog-card">
            <div className="blog-meta">
              <span className="blog-tag">{blog.tag}</span>
              <span className="blog-dot">•</span>
              <span className="blog-date">{blog.date}</span>
              <span className="blog-dot">•</span>
              <span className="blog-readtime">{blog.readTime}</span>
            </div>

            <h2 className="blog-title">{blog.title}</h2>
            <p className="blog-desc">{blog.description}</p>

           
          </article>
        ))}
      </div>
    </div>
  );
}

export default Blogs;
