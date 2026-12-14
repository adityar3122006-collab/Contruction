
import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Tag
} from 'lucide-react';
import './Blogs.css';

const API_URL = 'http://localhost/vsk-backend/get_published_blogs.php';

const categories = [
  'All Articles',
  'Flooring',
  'Road Construction',
  'Concrete Finishing',
  'Epoxy Flooring',
  'Construction'
];

function formatDate(dateString) {
  if (!dateString) return '';

  const date = new Date(dateString.replace(' ', 'T'));

  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit'
  });
}

function getReadTime(content) {
  const words = (content || '').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function Blogs() {
  const [blogs, setBlogs] = React.useState([]);
  const [activeCategory, setActiveCategory] = React.useState('All Articles');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load articles.');
        }

        setBlogs(data.blogs || []);
      } catch (err) {
        setError(err.message || 'Unable to connect to the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredArticles =
    activeCategory === 'All Articles'
      ? blogs
      : blogs.filter(
          article => article.category === activeCategory
        );

  const featured = blogs[0];

  return (
    <main className="blogs-page">

      {/* Blog Hero */}
      <section className="blogs-hero">
        <div className="blogs-hero-overlay"></div>

        <div className="container blogs-hero-content">

          <div className="blogs-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Blogs</span>
          </div>

          <span className="blogs-hero-tag">
            VSK CONSTRUCTION JOURNAL
          </span>

          <h1>
            Insights That <span>Build</span> Better
          </h1>

          <p>
            Explore expert insights, construction techniques, flooring
            solutions, and industry knowledge from VSK Construction.
          </p>

          <a href="#blog-articles" className="blogs-hero-btn">
            Explore Articles
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* Featured Article */}
      {!loading && !error && featured && (
        <section className="featured-section">
          <div className="container">

            <div className="blogs-section-heading">
              <div>
                <span className="blogs-label">EDITOR'S PICK</span>
                <h2>Featured Article</h2>
              </div>
            </div>

            <article className="featured-blog">

              <div className="featured-image">
                <img
                  src={featured.image || '/Trimix.png'}
                  alt={featured.title}
                />
                <span>FEATURED</span>
              </div>

              <div className="featured-content">

                <div className="article-meta">
                  <span>
                    <Tag size={14} />
                    {featured.category}
                  </span>

                  <span>
                    <CalendarDays size={14} />
                    {formatDate(featured.created_at)}
                  </span>

                  <span>
                    <Clock3 size={14} />
                    {getReadTime(featured.content)}
                  </span>
                </div>

                <h2>{featured.title}</h2>

                <p>{featured.excerpt}</p>

                <details className="article-details featured-details">
                  <summary>
                    Read Full Article
                    <ArrowRight size={17} />
                  </summary>

                  <p className="full-blog-content">
                    {featured.content}
                  </p>
                </details>

              </div>
            </article>

          </div>
        </section>
      )}

      {/* Blog Listing */}
      <section
        className="blog-listing-section"
        id="blog-articles"
      >
        <div className="container blog-layout">

          <div className="blog-main">

            <div className="blogs-section-heading">
              <div>
                <span className="blogs-label">FROM OUR JOURNAL</span>
                <h2>Latest Articles</h2>
              </div>

              <span className="article-count">
                {loading
                  ? 'Loading...'
                  : `${filteredArticles.length} Articles`}
              </span>
            </div>

            {loading && <p>Loading articles...</p>}

            {error && (
              <p className="blog-error">{error}</p>
            )}

            {!loading && !error && filteredArticles.length === 0 && (
              <p>No articles found in this category.</p>
            )}

            {!loading && !error && (
              <div className="blog-list">

                {filteredArticles.map(article => (
                  <article
                    className="blog-list-card"
                    key={article.id}
                  >

                    <div className="blog-list-image">
                      <img
                        src={article.image || '/Trimix.png'}
                        alt={article.title}
                        loading="lazy"
                      />
                    </div>

                    <div className="blog-list-content">

                      <div className="article-meta">
                        <span>{article.category}</span>

                        <span>
                          <CalendarDays size={13} />
                          {formatDate(article.created_at)}
                        </span>
                      </div>

                      <h3>{article.title}</h3>

                      <p>{article.excerpt}</p>

                      <div className="blog-list-bottom">

                        <span>
                          <Clock3 size={14} />
                          {getReadTime(article.content)}
                        </span>

                        <details className="article-details">
                          <summary>
                            Read Article
                            <ArrowUpRight size={16} />
                          </summary>

                          <p className="full-blog-content">
                            {article.content}
                          </p>
                        </details>

                      </div>

                    </div>

                  </article>
                ))}

              </div>
            )}

          </div>

          {/* Sidebar */}
          <aside className="blog-sidebar">

            <div className="sidebar-widget">
              <h3>Blog Categories</h3>

              <div className="category-list">

                {categories.map(category => (
                  <button
                    type="button"
                    key={category}
                    className={
                      activeCategory === category ? 'active' : ''
                    }
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <ArrowRight size={15} />
                  </button>
                ))}

              </div>
            </div>

            <div className="sidebar-widget recent-widget">

              <h3>Recent Articles</h3>

              {blogs.slice(1, 4).map(article => (
                <div
                  className="recent-article"
                  key={article.id}
                >

                  <img
                    src={article.image || '/Trimix.png'}
                    alt={article.title}
                    loading="lazy"
                  />

                  <div>
                    <span>{article.category}</span>
                    <h4>{article.title}</h4>
                  </div>

                </div>
              ))}

            </div>

            <div className="sidebar-contact">

              <h3>Need Construction Solutions?</h3>

              <p>
                Talk to our team about your industrial flooring
                and road construction requirements.
              </p>

              <Link to="/contact">
                Get In Touch
                <ArrowUpRight size={16} />
              </Link>

            </div>

          </aside>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="blogs-bottom-cta">
        <div className="container">

          <div>
            <span>LET'S BUILD BETTER</span>

            <h2>Have a Project in Mind?</h2>

            <p>
              Connect with VSK Construction to discuss your requirements.
            </p>
          </div>

          <Link to="/contact">
            Contact Our Team
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Blogs;
