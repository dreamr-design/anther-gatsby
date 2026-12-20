import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/layout';
import { toPost } from '../lib/post';

export const query = graphql`
  query BlogList($limit: Int!, $skip: Int!) {
    allMarkdownRemark(
      sort: [{ frontmatter: { date: DESC } }, { fileAbsolutePath: ASC }]
      limit: $limit
      skip: $skip
    ) {
      nodes {
        ...PostFields
      }
    }
  }
`;

export function Head() {
  return (
    <>
      <title>{"The journal: notes from Anther Flower Studio"}</title>
      <meta name="description" content={"Notes from the cutting room at Anther in Kensington, Philadelphia: the Monday farm run, flower care, foam-free mechanics, weddings in a frost, and what is coming into season."} />
    </>
  );
}

export default function BlogList({ data, pageContext, location }) {
  const posts = data.allMarkdownRemark.nodes.map(toPost);
  const { paginator } = pageContext;
  return (
    <Layout location={location}>
<main id="main">
    <section className="pagehead wrap" aria-labelledby="page-title">
      <div className="runhead"><span>Anther Weekly, No. 39</span><span>The journal</span><span>p. 26</span></div>
      <div className="pagehead__grid">
        <div>
          <p className="kicker">The journal</p>
          <h1 id="page-title">Notes from the <em>cutting room.</em></h1>
        </div>
        <p className="lede">The longer reads behind the market report: the Monday farm run, how to keep a stem alive, what we use instead of foam, and what the weather is doing to next month's flowers.</p>
      </div>
    </section>

    <section className="section section--flush" aria-labelledby="posts-title">
      <div className="wrap">
        <h2 className="visually-hidden" id="posts-title">Latest posts</h2>
        <div className="posts">
          {posts.map((post) => (
            <article key={post.slug} className="post-card">
              <figure className="post-card__photo"><img src={post.cover} alt={post.alt} width="400" height="500" loading="lazy" /></figure>
              <p className="post-card__meta"><span className="post-card__dept">From the cutting room</span><span>{post.date}</span></p>
              <h3 className="post-card__title"><a href={post.url}>{post.title}</a></h3>
              <p className="post-card__excerpt">{post.description}</p>
            </article>
          ))}
        </div>

        <nav className="pagination" aria-label="Blog pages">
          {paginator.prev && (<><a className="pagination__edge" href={paginator.prev}><span aria-hidden="true">&larr;</span> Newer notes</a></>)}{' '}
          {paginator.next && (<><a className="pagination__edge pagination__edge--older" href={paginator.next}>Older notes <span aria-hidden="true">&rarr;</span></a></>)}
        </nav>
      </div>
    </section>

    <section className="section band-delph cta" aria-labelledby="cta-title">
      <div className="wrap cta__in">
        <div>
          <h2 id="cta-title">The flowers in these notes <em>arrive Wednesday.</em></h2>
          <p>Subscribe by Sunday night and the week's market report comes with your first box.</p>
          <div className="btn-row">
            <a className="btn btn--pollen" href="/pricing/">Start a subscription <span className="arrow" aria-hidden="true">&rarr;</span></a>{' '}
            <a className="btn btn--ghost-light" href="/contact/">Write to the studio</a>
          </div>
        </div>
        <img className="cta__art" src="/assets/img/dahlia.svg" alt="" width="220" height="330" />
      </div>
    </section>
  </main>
    </Layout>
  );
}
