import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/layout';
import { toPost } from '../lib/post';

export const query = graphql`
  query BlogPost($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      ...PostFields
    }
  }
`;

export function Head({ data }) {
  const post = toPost(data.markdownRemark);
  return (
    <>
      <title>{post.title}</title>
      <meta name="description" content={post.description} />
    </>
  );
}

export default function BlogPost({ data, location }) {
  const post = toPost(data.markdownRemark);
  return (
    <Layout location={location}>
<main id="main">
    <article className="post" aria-labelledby="page-title">
      <header className="pagehead wrap post__head">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>The journal</span><span>p. 27</span></div>
        <p className="kicker">From the cutting room</p>
        <h1 id="page-title">{post.title}</h1>
        <p className="lede post__deck">{post.description}</p>
        <p className="post__meta"><span>Anther Weekly</span><span>{post.date}</span><span>Coral Street, Kensington</span></p>
      </header>

      <figure className="post__lead wrap">
        <img src={post.cover} alt={post.alt} width="400" height="500" />
      </figure>

      <div className="wrap">
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />

        <p className="post__back"><a className="textlink" href="/blog/"><span aria-hidden="true">&larr;</span> Back to the journal</a></p>
      </div>
    </article>

    <section className="section band-delph cta" aria-labelledby="cta-title">
      <div className="wrap cta__in">
        <div>
          <h2 id="cta-title">The flowers in these notes <em>arrive Wednesday.</em></h2>
          <p>Every box arrives in paper with a water pouch we take back. Skip any week before Sunday night.</p>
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
