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

const articles = [
  {
    id: 1,
    category: 'Flooring',
    date: 'December 01, 2026',
    readTime: '5 min read',
    title: 'Trimix Flooring: A Complete Guide to Industrial Concrete Flooring',
    description: 'Discover how Trimix flooring works, where it is used and why proper concrete finishing matters for industrial spaces.',
    image: '/Trimix.png',
    content: 'Trimix flooring is a concrete flooring system used in industrial and commercial environments. The process involves placing concrete, spreading dry-shake floor hardener and mechanically finishing the surface. Proper base preparation, concrete quality, finishing and curing all contribute to the final floor performance.'
  },
  {
    id: 2,
    category: 'Road Construction',
    date: 'November 24, 2026',
    readTime: '4 min read',
    title: 'RCC Road Construction: Process, Benefits and Important Factors',
    description: 'Learn about the important stages of reinforced cement concrete road construction, from preparation to curing.',
    image: '/RCC.png',
    content: 'RCC road construction involves preparing the subgrade, providing the required reinforcement, placing concrete and completing the finishing and curing process. Proper planning, material quality, joint details and site supervision are important considerations.'
  },
  {
    id: 3,
    category: 'Concrete Finishing',
    date: 'November 18, 2026',
    readTime: '5 min read',
    title: 'Laser Flooring: How Laser Screed Technology Improves Floor Accuracy',
    description: 'Understand laser-guided concrete levelling and its role in achieving consistent floor levels.',
    image: '/Laser.png',
    content: 'Laser screed equipment uses laser-guided controls to help level freshly placed concrete. It can support consistent floor elevations across large areas. Equipment selection, concrete supply, site preparation and experienced operators all matter.'
  },
  {
    id: 4,
    category: 'Flooring',
    date: 'November 12, 2026',
    readTime: '3 min read',
    title: 'Why Groove Cutting Is Important in Concrete Surfaces',
    description: 'A closer look at concrete joints, groove cutting and how planned joints help manage shrinkage cracking.',
    image: '/Groove.png',
    content: 'Concrete naturally shrinks as it cures. Planned joints created through groove cutting help control where cracking may occur. Joint layout, depth and timing should be determined according to the project design and concrete conditions.'
  },
  {
    id: 5,
    category: 'Epoxy Flooring',
    date: 'November 05, 2026',
    readTime: '4 min read',
    title: 'Epoxy Flooring: Uses, Surface Preparation and Benefits',
    description: 'Explore epoxy floor coatings and the preparation needed before applying a durable coating system.',
    image: '/Epoxy.png',
    content: 'Epoxy flooring is a resin-based coating applied over a suitably prepared concrete substrate. Surface cleaning, moisture assessment, crack repairs and correct product application are important to achieve a good result.'
  },
  {
    id: 6,
    category: 'Concrete Finishing',
    date: 'October 28, 2026',
    readTime: '4 min read',
    title: 'VDF Flooring Explained: The Vacuum Dewatering Process',
    description: 'Understand vacuum dewatering, concrete finishing and the factors involved in VDF flooring.',
    image: '/VDF.png',
    content: 'Vacuum Dewatered Flooring uses vacuum equipment to remove excess water from freshly placed concrete. The process is followed by surface finishing and curing. Proper concrete mix design, timing and workmanship are essential.'
  }
];

const categories = [
  'All Articles',
  'Flooring',
  'Road Construction',
  'Concrete Finishing',
  'Epoxy Flooring'
];

function Blogs() {
  const [activeCategory, setActiveCategory] = React.useState('All Articles');

  const filteredArticles =
    activeCategory === 'All Articles'
      ? articles
      : articles.filter(article => article.category === activeCategory);

  const featured = articles[0];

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
                src={featured.image}
                alt="Industrial construction and flooring"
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
                  {featured.date}
                </span>

                <span>
                  <Clock3 size={14} />
                  {featured.readTime}
                </span>
              </div>

              <h2>{featured.title}</h2>

              <p>{featured.description}</p>

              <details className="article-details featured-details">
                <summary>
                  Read Full Article
                  <ArrowRight size={17} />
                </summary>

                <p>{featured.content}</p>
              </details>

            </div>
          </article>

        </div>
      </section>

      {/* Blog Listing and Sidebar */}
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
                {filteredArticles.length} Articles
              </span>
            </div>

            <div className="blog-list">

              {filteredArticles.map(article => (
                <article
                  className="blog-list-card"
                  key={article.id}
                >

                  <div className="blog-list-image">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="blog-list-content">

                    <div className="article-meta">
                      <span>{article.category}</span>

                      <span>
                        <CalendarDays size={13} />
                        {article.date}
                      </span>
                    </div>

                    <h3>{article.title}</h3>

                    <p>{article.description}</p>

                    <div className="blog-list-bottom">

                      <span>
                        <Clock3 size={14} />
                        {article.readTime}
                      </span>

                      <details className="article-details">
                        <summary>
                          Read Article
                          <ArrowUpRight size={16} />
                        </summary>

                        <p>{article.content}</p>
                      </details>

                    </div>

                  </div>

                </article>
              ))}

              {filteredArticles.length === 0 && (
                <p>No articles found in this category.</p>
              )}

            </div>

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

              {articles.slice(1, 4).map(article => (
                <div
                  className="recent-article"
                  key={article.id}
                >

                  <img
                    src={article.image}
                    alt=""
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