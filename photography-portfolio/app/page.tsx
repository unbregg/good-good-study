import Image from "next/image"
import { Gallery } from "@/components/gallery"
import { packages, photographer } from "@/lib/content"

const emailLink = (subject: string) =>
  `mailto:${photographer.email}?subject=${encodeURIComponent(subject)}`

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header wrap">
        <a
          href="#"
          className="wordmark"
          aria-label={`${photographer.name}, home`}
        >
          Qixiong Zhang<span>PHOTOGRAPHY</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact" className="nav-contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-top">
            <p className="eyebrow">
              <span className="dot" /> PEOPLE, PLACES & THE IN-BETWEEN
            </p>
            <span className="edition">A personal collection / 01</span>
          </div>
          <div className="hero-heading">
            <h1 id="hero-title">
              A little closer.
              <br />
              <em>A little longer.</em>
            </h1>
            <div className="hero-aside">
              <p>
                Photographs for the things
                <br />
                you want to remember.
              </p>
              <a href="#work" className="text-link">
                Explore the work <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure className="hero-image">
            <Image
              src="/images/hero.jpg"
              alt="A still alpine lake surrounded by mountains, with a small boat on the water"
              width={1920}
              height={1280}
              sizes="100vw"
              preload
            />
            <figcaption>
              <span>A pause, somewhere along the way.</span>
              <span>01 / Field notes</span>
            </figcaption>
          </figure>
          <div className="hero-foot">
            <span>LOOKING FOR THE EXTRAORDINARY IN THE EVERYDAY</span>
            <span>
              Scroll to discover <span aria-hidden="true">↓</span>
            </span>
          </div>
        </section>

        <section
          id="work"
          className="work-section wrap"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2 id="work-title">
                Things worth <em>noticing.</em>
              </h2>
            </div>
            <p>
              Different places. Familiar feelings.
              <br />A few frames from along the way.
            </p>
          </div>
          <Gallery />
        </section>

        <section
          id="about"
          className="about-section"
          aria-labelledby="about-title"
        >
          <div className="about-grid wrap">
            <figure className="about-image">
              <Image
                src="/images/about.jpg"
                alt="A small cabin reflected in a mountain lake beneath a soft evening sky"
                width={1400}
                height={933}
                sizes="(max-width: 700px) 100vw, 40vw"
              />
              <figcaption>Always taking the long way home.</figcaption>
            </figure>
            <div className="about-copy">
              <p className="eyebrow">02 / BEHIND THE CAMERA</p>
              <h2 id="about-title">
                An unhurried eye.
                <br />
                <em>An open mind.</em>
              </h2>
              <p className="intro">{photographer.introduction}</p>
              <p>{photographer.approach}</p>
              <a
                className="text-link"
                href={emailLink("Let’s make something together")}
              >
                Let’s make something together <span aria-hidden="true">↗</span>
              </a>
              <span className="signature">Qixiong</span>
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="pricing-section wrap"
          aria-labelledby="pricing-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / WORKING TOGETHER</p>
              <h2 id="pricing-title">
                Room for <em>your story.</em>
              </h2>
            </div>
            <p>
              A starting point for something personal.
              <br />
              Tell me what you have in mind.
            </p>
          </div>
          <div className="pricing-table-wrap">
            <table className="pricing-table">
              <caption>
                Illustrative pricing in CNY — final rates, deliverables, travel,
                and usage are confirmed by email.
              </caption>
              <thead>
                <tr>
                  <th scope="col">The session</th>
                  <th scope="col">Time & photographs</th>
                  <th scope="col">Starting from</th>
                  <th scope="col">
                    <span className="sr-only">Inquire</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {packages.map((item) => (
                  <tr key={item.name}>
                    <th scope="row">
                      <span className="package-name">{item.name}</span>
                      <span className="package-description">
                        {item.description}
                      </span>
                    </th>
                    <td>
                      <span>{item.duration}</span>
                      <span className="package-description">
                        {item.includes}
                      </span>
                    </td>
                    <td className="price">{item.price}</td>
                    <td>
                      <a
                        href={emailLink(item.subject)}
                        className="inquire"
                        aria-label={`Inquire about ${item.name}`}
                      >
                        Inquire <span aria-hidden="true">↗</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pricing-note">
            Every story is different. For travel, collaborations, or a project
            that doesn’t fit a box,{" "}
            <a href={emailLink("A project in mind")}>send me a note</a>.
          </p>
        </section>

        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
        >
          <div className="wrap">
            <p className="eyebrow">04 / SAY HELLO</p>
            <div className="contact-row">
              <h2 id="contact-title">
                Something in mind?
                <br />
                <em>Let’s begin.</em>
              </h2>
              <div>
                <p>
                  A person. A place. An idea.
                  <br />
                  I’d love to hear about it.
                </p>
                <a
                  className="contact-email"
                  href={emailLink("Photography inquiry")}
                >
                  {photographer.email} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <a href="#" className="footer-name">
          {photographer.name}
          <span>PHOTOGRAPHY</span>
        </a>
        <p>Made for looking a little longer.</p>
        <a href="#">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  )
}
