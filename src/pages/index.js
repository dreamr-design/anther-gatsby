import React from 'react';
import Layout from '../components/layout';

export function Head() {
  return (
    <>
      <title>{"Anther Flower Studio: seasonal flowers, weekly, from Kensington"}</title>
      <meta name="description" content={"Anther is an editorial flower studio in Kensington, Philadelphia. Weekly and fortnightly flower subscriptions, weddings and events, and workshops, all grown within 60 miles."} />
    </>
  );
}

export default function Page({ location }) {
  return (
    <Layout location={location}>
<main id="main">
    {/* The cover */}
    <section className="cover wrap" aria-labelledby="cover-title">
      <div className="issue-line label">
        <span>No. 39</span><span>Week of 28 September 2026</span><span className="hide-sm">Kensington, Philadelphia</span><span>Grown within 60 miles</span>
      </div>
      <p className="masthead" aria-hidden="true">Anther</p>
      <div className="cover__grid">
        <div className="cover__text">
          <h1 id="cover-title">Flowers that <em>know what week it is.</em></h1>
          <p className="cover__deck">A flower studio run like a weekly magazine. Every Monday we buy what fourteen local farms cut that morning, and by Wednesday it is on your table, in your office, or down the aisle.</p>
          <div className="btn-row">
            <a className="btn" href="/pricing/">Start a subscription <span className="arrow" aria-hidden="true">&rarr;</span></a>{' '}
            <a className="btn btn--line" href="#season">This week's stems</a>
          </div>
        </div>
        <figure className="cover__photo">
          <img src="/assets/img/cover-protea.jpg" alt="A dark, loose arrangement of orange pincushion protea, hot pink ranunculus, violet anemones and apricot roses against a grey wall" width="1200" height="1920" fetchPriority="high" />
          <figcaption>Cover: protea, ranunculus and the first anemones of autumn.</figcaption>
        </figure>
        <div className="cover__side">
          <ul className="coverlines">
            <li className="big"><a href="#season"><strong>The dahlia issue</strong><span>Four stems at their peak, and the farms that grew them. p. 04</span></a></li>
            <li><a href="#letter"><strong>Why we gave up floral foam</strong><span>A letter from the studio. p. 02</span></a></li>
            <li><a href="#events"><strong>Weddings, minus the blush</strong><span>Events that look like the season. p. 08</span></a></li>
            <li><a href="#workshops"><strong>Learn the hand-tied spiral</strong><span>October workshops, six seats each. p. 10</span></a></li>
          </ul>
          <div className="barcode" aria-hidden="true"><span className="barcode__bars"></span><span className="barcode__num">0 39 2026<br />ANTHER WEEKLY</span></div>
        </div>
      </div>
    </section>

    {/* Editor's letter + contents */}
    <section className="section band-2" id="letter" aria-labelledby="letter-title">
      <div className="wrap">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>From the studio</span><span>p. 02</span></div>
        <div className="letter">
          <div className="reveal">
            <p className="kicker">Editor's letter</p>
            <h2 id="letter-title">We don't do flowers for every occasion. We do flowers for <em>this week.</em></h2>
            <div className="columns">
              <p className="dropcap">Most flowers in a shop have flown further than you did on your last holiday. They were cut ten days ago, chilled, boxed, and bred to survive the trip rather than to smell of anything. We started Anther because we were tired of arranging roses that had never seen weather.</p>
              <p>So we made one rule: if it did not grow within sixty miles of Kensington, we do not sell it. That means no peonies in November and no tulips in August. It also means dahlias the size of saucers right now, cosmos that sway, and garden roses that open in a day and fill the room.</p>
              <p>We arrange the way an editor builds an issue. We see what came in, find the story, and cut everything that does not serve it. Nothing sits in foam, and no plastic sleeves. Whatever does not sell by Friday goes to the compost at Hollowbrook, where it becomes next spring's beds.</p>
              <p>If that sounds like your kind of flower shop, the rest of this issue is for you.</p>
            </div>
            <p className="signoff">Ines Calloway<small>Founder and head florist</small></p>
          </div>
          <nav className="contents reveal" aria-labelledby="contents-title">
            <h2 id="contents-title">In this issue</h2>
            <ol>
              <li><a href="#season"><span className="n">04</span><span>The market report</span><span className="p">In season</span></a></li>
              <li><a href="#subscriptions"><span className="n">06</span><span>Three sizes of Wednesday</span><span className="p">Subscriptions</span></a></li>
              <li><a href="#events"><span className="n">08</span><span>Weddings and events</span><span className="p">Commissions</span></a></li>
              <li><a href="#workshops"><span className="n">10</span><span>What's on in October</span><span className="p">Workshops</span></a></li>
              <li><a href="#letters"><span className="n">12</span><span>Letters to the studio</span><span className="p">Reviews</span></a></li>
            </ol>
          </nav>
        </div>
      </div>
    </section>

    {/* In season this week */}
    <section className="section" id="season" aria-labelledby="season-title">
      <div className="wrap">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>In season</span><span>p. 04</span></div>
        <div className="market">
          <figure className="market__photo" id="stem-photo">
            <img className="is-active" data-stem="0" src="/assets/img/stem-dahlia.jpg" alt="A single blush and cream dahlia head, every petal cupped, on a black ground" width="1600" height="1600" />{' '}
            <img data-stem="1" src="/assets/img/stem-hydrangea.jpg" alt="Dense heads of deep blue hydrangea filling the frame" width="1600" height="1067" loading="lazy" />{' '}
            <img data-stem="2" src="/assets/img/stem-rose.jpg" alt="A mass of soft pink, fully open garden roses" width="1100" height="1956" loading="lazy" />{' '}
            <img data-stem="3" src="/assets/img/stem-sunflower.jpg" alt="A tall sunflower facing the camera above a field of sunflowers" width="1200" height="1800" loading="lazy" />
            <figcaption>Cut Monday, 28 Sep</figcaption>
          </figure>
          <div>
            <p className="kicker">In season this week</p>
            <h2 id="season-title">The market <em>report.</em></h2>
            <p className="lede muted">What the farms cut this Monday, where it came from, and how long it will last in your kitchen. Tap a stem to see it.</p>
            <ul className="stems">
              <li><button className="stem" type="button" aria-pressed="true" aria-controls="stem-photo" data-stem="0"><span className="stem__n">01</span><span className="stem__name">Dahlia <em>'Café au Lait'</em></span><span className="stem__mi">38 mi</span><span className="stem__meta">Hollowbrook Farm, Chester County. Vase life 5 to 6 days. At its peak until the first frost.</span></button></li>
              <li><button className="stem" type="button" aria-pressed="false" aria-controls="stem-photo" data-stem="1"><span className="stem__n">02</span><span className="stem__name">Hydrangea <em>antique blue</em></span><span className="stem__mi">22 mi</span><span className="stem__meta">Two Rivers Flower Co., Bucks County. Vase life 8 to 10 days. Dries beautifully after.</span></button></li>
              <li><button className="stem" type="button" aria-pressed="false" aria-controls="stem-photo" data-stem="2"><span className="stem__n">03</span><span className="stem__name">Garden rose <em>second flush</em></span><span className="stem__mi">51 mi</span><span className="stem__meta">Larkspur Lane, Lancaster. Vase life 4 to 5 days. Opens fully in a day and smells of tea.</span></button></li>
              <li><button className="stem" type="button" aria-pressed="false" aria-controls="stem-photo" data-stem="3"><span className="stem__n">04</span><span className="stem__name">Sunflower <em>'Procut Plum'</em></span><span className="stem__mi">14 mi</span><span className="stem__meta">Mill Creek Growers, South Jersey. Vase life 7 to 9 days. Last cut of the year next week.</span></button></li>
            </ul>
            <a className="textlink" href="/pricing/">Get them in this Wednesday's box &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    {/* Subscriptions spread */}
    <section className="section on-dark" id="subscriptions" aria-labelledby="subs-title">
      <div className="wrap">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>Subscriptions</span><span>p. 06</span></div>
        <div className="spread__head">
          <div>
            <p className="kicker">Weekly or fortnightly</p>
            <h2 className="section-title" id="subs-title">Three sizes of <em>Wednesday.</em></h2>
          </div>
          <div>
            <p className="lede muted">One arrangement, designed fresh each week from the market report, delivered in paper and a reusable water pouch. Skip or pause any week before Sunday night.</p>
            <a className="btn btn--pollen" href="/pricing/">See every plan <span className="arrow" aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
        <div className="spread">
          <figure className="reveal">
            <img src="/assets/img/posy-tulips.jpg" alt="A small bunch of pink and white tulips with their leaves in a clear glass vase on a white ground" width="1200" height="1800" loading="lazy" />
            <figcaption><h3>The Posy <span className="price">from $45</span></h3><p>About 12 stems. Shown as delivered in April: Lancaster tulips, nothing else. For the kitchen table or a desk.</p></figcaption>
          </figure>
          <figure className="reveal">
            <img src="/assets/img/armful-snapdragons.jpg" alt="A loose arrangement of coral snapdragons, orange roses and thistle in a glass jar against white" width="1200" height="1800" loading="lazy" />
            <figcaption><h3>The Armful <span className="price">from $75</span></h3><p>About 25 stems. Our most kept size: snapdragons, spray roses, thistle, and whatever surprised us that week.</p></figcaption>
          </figure>
          <figure className="reveal">
            <img src="/assets/img/statement-roses.jpg" alt="An overflowing vase of cream, peach and deep pink garden roses, fully open" width="1200" height="1798" loading="lazy" />
            <figcaption><h3>The Statement <span className="price">from $125</span></h3><p>About 45 stems in a ceramic vase we swap every month. For the hallway, the reception desk, the dinner party.</p></figcaption>
          </figure>
        </div>
      </div>
    </section>

    {/* Events and weddings */}
    <section className="section" id="events" aria-labelledby="events-title">
      <div className="wrap">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>Commissions</span><span>p. 08</span></div>
        <div className="events">
          <figure className="events__photo reveal">
            <img src="/assets/img/events-roses.jpg" alt="A dense wall of deep red roses and dark green leaves, the start of an installation" width="1600" height="1064" loading="lazy" />
          </figure>
          <div className="events__card">
            <p className="kicker">Weddings and events</p>
            <h2 id="events-title">Weddings that look like the <em>season they're in.</em></h2>
            <p>We take twenty-four weddings a year, and one event a week. You tell us the date and the room. We tell you what will be growing, then build everything around it, from the bouquet to the last bud vase.</p>
            <ul className="events__list">
              <li><span>Weddings, full design</span><span>from $4,800</span></li>
              <li><span>Dinners and launches</span><span>from $1,200</span></li>
              <li><span>Installations and arches</span><span>from $2,400</span></li>
              <li><span>Office standing orders</span><span>from $240/wk</span></li>
            </ul>
            <a className="btn btn--pollen" href="/contact/">Plan an event with us <span className="arrow" aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
      </div>
    </section>

    {/* Workshops */}
    <section className="section band-2" id="workshops" aria-labelledby="workshops-title">
      <div className="wrap">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>Workshops</span><span>p. 10</span></div>
        <div className="spread__head">
          <h2 className="section-title" id="workshops-title">What's on in <em>October.</em></h2>
          <p className="lede muted">Six seats a table, flowers from that morning's market, and you take home everything you make. Subscribers save 10 to 20 percent.</p>
        </div>
        <ul className="listings">
          <li className="listing reveal">
            <p className="listing__date">04<small>Sun, 10am</small></p>
            <div><h3>The dahlia clinic</h3><p>Handling, conditioning and arranging the last big heads of the year. Three hours, all materials included.</p></div>
            <div className="listing__side"><span className="seats">2 seats left</span><span className="listing__price">$95</span></div>
          </li>
          <li className="listing reveal">
            <p className="listing__date">11<small>Sun, 10am</small></p>
            <div><h3>The hand-tied spiral</h3><p>The one technique every florist uses daily. You will tie three bouquets and leave with the best of them.</p></div>
            <div className="listing__side"><span className="seats">4 seats left</span><span className="listing__price">$85</span></div>
          </li>
          <li className="listing reveal">
            <p className="listing__date">17<small>Sat, 6pm</small></p>
            <div><h3>Supper table, foam free</h3><p>Low, long centerpieces built on chicken wire and pin frogs, with wine and a very small supper.</p></div>
            <div className="listing__side"><span className="seats">6 seats left</span><span className="listing__price">$120</span></div>
          </li>
          <li className="listing reveal">
            <p className="listing__date">25<small>Sun, 1pm</small></p>
            <div><h3>Dried wreath for winter</h3><p>Strawflower, statice, hydrangea and grasses we have been hanging since August.</p></div>
            <div className="listing__side"><span className="seats seats--full">Waitlist</span><span className="listing__price">$110</span></div>
          </li>
        </ul>
      </div>
    </section>

    {/* Social proof */}
    <section className="section" id="letters" aria-labelledby="letters-title">
      <div className="wrap">
        <div className="runhead"><span>Anther Weekly, No. 39</span><span>Letters</span><span>p. 12</span></div>
        <h2 className="visually-hidden" id="letters-title">Letters to the studio</h2>
        <blockquote className="pull reveal">Opening the box on Wednesday has become the best part of my week, and I don't even like Wednesdays.<cite>M. Adeyemi, Armful subscriber since 2023</cite></blockquote>
        <div className="letters">
          <blockquote className="reveal"><p>Our wedding flowers looked like a field in October, not a hotel lobby. Guests took the bud vases home.</p><footer><strong>Dana and Rui</strong>, married at Fairmount, October 2025</footer></blockquote>
          <blockquote className="reveal"><p>The dahlias last a week on our reception desk. Clients ask about them before they ask about the coffee.</p><footer><strong>Harbor and Pine Architects</strong>, Studio plan, Old City</footer></blockquote>
          <blockquote className="reveal"><p>I came to one workshop and now I can't walk past a hedge without mentally arranging it. Thanks, I think.</p><footer><strong>S. Kowalczyk</strong>, workshop regular, Fishtown</footer></blockquote>
        </div>
        <div className="proofband">
          <p><b>1,140</b><span className="muted">subscribers this week</span></p>
          <p><b>4.9</b><span className="muted">average from 612 reviews</span></p>
          <p><b>24</b><span className="muted">weddings booked for 2027</span></p>
          <p><b>0 g</b><span className="muted">of floral foam since 2019</span></p>
        </div>
      </div>
    </section>

    {/* Closing CTA */}
    <section className="section band-delph cta" aria-labelledby="cta-title">
      <div className="wrap cta__in">
        <div>
          <h2 id="cta-title">Next week's flowers are <em>still growing.</em></h2>
          <p>Subscribe by Sunday night and your first box arrives Wednesday. Skip any week, cancel any time.</p>
          <div className="btn-row">
            <a className="btn btn--pollen" href="/pricing/">Start a subscription <span className="arrow" aria-hidden="true">&rarr;</span></a>{' '}
            <a className="btn btn--ghost-light" href="/about/">Meet the studio</a>
          </div>
        </div>
        <img className="cta__art" src="/assets/img/dahlia.svg" alt="" width="220" height="330" />
      </div>
    </section>
  </main>
    </Layout>
  );
}
