import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { blogPosts, blogTopics, formatBlogDate, type BlogBlock, type BlogPost } from '@/data/blog';
import { experience, type ExperienceItem } from '@/data/experience';
import { otherProjects, projects, type Project } from '@/data/projects';
import { resumes } from '@/data/resumes';
import { profileLinks, siteContent } from '@/data/site';

const PdfViewer = lazy(() => import('./PdfViewer'));

const navigation = [
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Writing', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Resume', to: '/resume' },
];

/** Colour a chip by subject so the page reads at a glance. */
function chipTone(label: string) {
  const text = label.toLowerCase();
  if (/aviation|airport|airline|flight/.test(text)) return 'tone-sky';
  if (/hockey|nhl/.test(text)) return 'tone-amber';
  if (/econom|research/.test(text)) return 'tone-green';
  if (/machine|ml|data|analytics/.test(text)) return 'tone-violet';
  return 'tone-indigo';
}

function Chips({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="chips">
      {items.map((item) => <li className={chipTone(item)} key={item}>{item}</li>)}
    </ul>
  );
}

function Tags({ items, label }: { items: string[]; label?: string }) {
  if (items.length === 0) return null;
  return (
    <p className="tags">
      {label ? <span>{label}: </span> : null}
      {items.join(', ')}
    </p>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="column header-inner">
        <Link className="wordmark" to="/">{siteContent.name}</Link>
        <nav aria-label="Main">
          {navigation.map((item) => <NavLink to={item.to} key={item.to}>{item.label}</NavLink>)}
          <a className="header-email" href={profileLinks.email}>Email me</a>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer column">
      <p>{siteContent.name}, {siteContent.location}</p>
      <p>
        <a href={profileLinks.email}>{profileLinks.emailLabel}</a>
        <a href={profileLinks.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
    </footer>
  );
}

function PageFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`page-frame ${className}`.trim()}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <main className="page-main" id="main-content" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </div>
  );
}

function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="column page-title">
      <h1>{title}</h1>
      {children ? <div className="lede">{children}</div> : null}
    </section>
  );
}

function Section({ title, link, children, id }: { title: string; link?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section className="column section" id={id}>
      <div className="section-head">
        <h2>{title}</h2>
        {link}
      </div>
      {children}
    </section>
  );
}

/** One entry in the layout the resume uses: bold title and dates on top, italic line below. */
function Entry({
  title,
  right,
  sub,
  subRight,
  children,
  logSection,
}: {
  title: ReactNode;
  right?: ReactNode;
  sub?: ReactNode;
  subRight?: ReactNode;
  children?: ReactNode;
  logSection?: string;
}) {
  return (
    <article className="entry" data-log-section={logSection}>
      <div className="entry-top">
        <h3>{title}</h3>
        {right ? <div className="entry-right">{right}</div> : null}
      </div>
      {sub || subRight ? (
        <div className="entry-sub">
          <p>{sub}</p>
          {subRight ? <p>{subRight}</p> : null}
        </div>
      ) : null}
      {children}
    </article>
  );
}

function ProjectEntry({ project, showTags = false }: { project: Project; showTags?: boolean }) {
  return (
    <Entry
      title={<Link to={`/projects/${project.slug}`}>{project.title}</Link>}
      right={<Chips items={project.focus} />}
      logSection={project.title}
    >
      <p className="entry-text">{project.shortDescription}</p>
      {showTags ? <Tags items={project.technologies} label={project.technologyLabel ?? 'Built with'} /> : null}
    </Entry>
  );
}

function ExperienceEntry({ item, compact = false }: { item: ExperienceItem; compact?: boolean }) {
  return (
    <Entry title={item.role} right={item.period} sub={item.organization} subRight={item.location}>
      {!compact && item.bullets.length > 0 ? (
        <ul className="bullets">
          {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        </ul>
      ) : null}
      {!compact ? <Tags items={item.technologies} /> : null}
    </Entry>
  );
}

function PostEntry({ post }: { post: BlogPost }) {
  const coauthors = post.authors.filter((author) => author !== siteContent.name);
  return (
    <Entry
      title={<Link to={`/blog/${post.slug}`}>{post.title}</Link>}
      right={<time dateTime={post.date}>{formatBlogDate(post.date)}</time>}
      sub={coauthors.length > 0 ? `With ${coauthors.join(' and ')}` : undefined}
      logSection={post.title}
    >
      <p className="entry-text">{post.description}</p>
      <Chips items={post.topics} />
    </Entry>
  );
}

function HomePage() {
  const featuredExperience = experience.filter((item) => item.featured);
  return (
    <PageFrame>
      <section className="hero">
        <div className="column intro">
          <p className="status"><span aria-hidden="true" />{siteContent.role} at {siteContent.company}</p>
          <h1>{siteContent.name}</h1>
          <p className="tagline">{siteContent.education}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={profileLinks.email}>{profileLinks.emailLabel}</a>
            <Link className="button" to={profileLinks.resume}>Resume</Link>
            <a className="button" href={profileLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="button" href={profileLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          {siteContent.intro.map((paragraph) => <p className="intro-text" key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <Section title="Projects" id="projects" link={<Link to="/projects">All projects</Link>}>
        {projects.map((project) => <ProjectEntry project={project} key={project.slug} />)}
      </Section>

      <Section title="Experience" id="experience" link={<Link to="/experience">Full history</Link>}>
        {featuredExperience.map((item) => <ExperienceEntry item={item} compact key={`${item.organization}-${item.role}`} />)}
      </Section>

      <Section title="Writing" id="writing" link={<Link to="/blog">All writing</Link>}>
        {blogPosts.map((post) => <PostEntry post={post} key={post.slug} />)}
      </Section>

      <Section title="Technical skills" id="skills">
        <dl className="skills">
          {siteContent.skillGroups.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <section className="column contact-band" id="contact">
        <h2>Get in touch</h2>
        <p>Questions, collaborations, and job opportunities are all welcome. Email is the fastest way to reach me.</p>
        <a className="button button-primary" href={profileLinks.email}>{profileLinks.emailLabel}</a>
      </section>
    </PageFrame>
  );
}

function AboutPage() {
  return (
    <PageFrame>
      <PageTitle title={siteContent.aboutTitle}><p>{siteContent.aboutIntro}</p></PageTitle>
      <section className="column prose">
        {siteContent.bioParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p>
          The fastest way to reach me is <a href={profileLinks.email}>{profileLinks.emailLabel}</a>. You can also read about my{' '}
          <Link to="/projects">projects</Link> or download my <Link to={profileLinks.resume}>resume</Link>.
        </p>
      </section>
    </PageFrame>
  );
}

function ProjectsPage() {
  return (
    <PageFrame>
      <PageTitle title="Projects">
        <p>Each project starts with a question. The write-ups cover the question, the method, what I found, and where the work stands.</p>
      </PageTitle>
      <section className="column section" aria-label="Projects with write-ups">
        {projects.map((project) => <ProjectEntry project={project} showTags key={project.slug} />)}
      </section>
      <Section title="Smaller projects">
        {otherProjects.map((project) => (
          <Entry
            title={project.link ? <a href={project.link} target="_blank" rel="noreferrer">{project.title} ↗</a> : project.title}
            right={project.status}
            key={project.title}
          >
            <p className="entry-text">{project.description}</p>
            <Tags items={project.technologies} />
          </Entry>
        ))}
      </Section>
    </PageFrame>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/404" replace />;

  return (
    <PageFrame>
      <article className="column prose">
        <Link className="back-link" to="/projects">← All projects</Link>
        <h1>{project.title}</h1>
        <Chips items={project.focus} />
        <p className="lede">{project.shortDescription}</p>
        <p className="links">
          {project.github ? <a href={project.github} target="_blank" rel="noreferrer">Code on GitHub ↗</a> : null}
          {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a> : null}
        </p>
        <h2>The question</h2>
        <p>{project.problem}</p>
        <h2>Approach</h2>
        <p>{project.approach}</p>
        <ul className="bullets">{project.implementation.map((item) => <li key={item}>{item}</li>)}</ul>
        <h2>Findings</h2>
        <p>{project.results}</p>
        <h2>Status</h2>
        <p>{project.status}</p>
        <Tags items={project.technologies} label={project.technologyLabel ?? 'Built with'} />
      </article>
    </PageFrame>
  );
}

function ExperiencePage() {
  return (
    <PageFrame>
      <PageTitle title="Experience">
        <p>Software engineering, airport operations, and my degree, newest first.</p>
      </PageTitle>
      <section className="column section">
        {experience.map((item) => <ExperienceEntry item={item} key={`${item.organization}-${item.role}`} />)}
      </section>
    </PageFrame>
  );
}

function ResumePage() {
  const [selectedFilename, setSelectedFilename] = useState(resumes[0]?.filename);
  const preview = resumes.find((resume) => resume.filename === selectedFilename) ?? resumes[0];
  return (
    <PageFrame className="resume-page">
      <section className="column resume-head" data-log-section="Resume preview">
        <h1>Resume</h1>
        <div className="resume-controls">
          <nav aria-label="Choose a resume to preview">
            {resumes.map((resume) => (
              <button
                type="button"
                className={preview?.filename === resume.filename ? 'is-selected' : ''}
                aria-pressed={preview?.filename === resume.filename}
                data-log-label={resume.label}
                data-log-action="select resume preview"
                onClick={() => setSelectedFilename(resume.filename)}
                key={resume.filename}
              >
                {resume.label}
              </button>
            ))}
          </nav>
          {preview ? (
            <a href={`/resumes/${preview.filename}`} data-log-label={`Download ${preview.label} PDF`} download>Download PDF ↓</a>
          ) : null}
        </div>
      </section>
      <div className="column resume-preview">
        {preview ? <iframe className="resume-frame" src={`/resumes/${preview.filename}`} title={`${preview.name}, ${preview.label}`} /> : null}
      </div>
    </PageFrame>
  );
}

function BlogPage() {
  const [topic, setTopic] = useState<string>();
  const visiblePosts = topic ? blogPosts.filter((post) => post.topics.includes(topic)) : blogPosts;
  return (
    <PageFrame>
      <PageTitle title="Writing">
        <p>Papers and reports from my economics and computer science work. Each one opens on the site, with a download link.</p>
      </PageTitle>
      <section className="column section" aria-label="Posts">
        {blogTopics.length > 1 ? (
          <nav className="filters" aria-label="Filter posts by topic">
            <button type="button" aria-pressed={!topic} className={!topic ? 'is-selected' : ''} onClick={() => setTopic(undefined)}>All</button>
            {blogTopics.map((item) => (
              <button type="button" aria-pressed={topic === item} className={topic === item ? 'is-selected' : ''} onClick={() => setTopic(item)} key={item}>{item}</button>
            ))}
          </nav>
        ) : null}
        {visiblePosts.length === 0 ? <p>No posts yet.</p> : null}
        {visiblePosts.map((post) => (
          <PostEntry post={post} key={post.slug} />
        ))}
      </section>
    </PageFrame>
  );
}

function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        if (typeof block === 'string') return <p key={index}>{block}</p>;
        if ('heading' in block) return <h2 key={index}>{block.heading}</h2>;
        return <ul className="bullets" key={index}>{block.list.map((item) => <li key={item}>{item}</li>)}</ul>;
      })}
    </div>
  );
}

function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return <Navigate to="/404" replace />;

  return (
    <PageFrame>
      <header className="column prose post-head">
        <Link className="back-link" to="/blog">← All writing</Link>
        <h1>{post.title}</h1>
        <Chips items={post.topics} />
        <p className="lede">{post.description}</p>
        <p className="tags">
          {post.authors.join(', ')} · <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
        </p>
        <Tags items={post.skills} label="Skills" />
      </header>
      <section className={post.body ? 'column' : 'wide-column'}>
        {post.body ? (
          <BlogBody blocks={post.body} />
        ) : (
          <>
            <p className="links pdf-actions">
              <a href={`/papers/${post.pdf}`} target="_blank" rel="noreferrer">Open in a new tab ↗</a>
              <a href={`/papers/${post.pdf}`} data-log-label={`Download ${post.title} PDF`} download>Download PDF ↓</a>
            </p>
            <Suspense fallback={<div className="pdf-viewer"><p className="pdf-loading">Loading PDF…</p></div>}>
              <PdfViewer src={`/papers/${post.pdf}`} title={post.title} />
            </Suspense>
          </>
        )}
      </section>
    </PageFrame>
  );
}

function ContactPage() {
  const links = [
    { label: 'Email', value: profileLinks.emailLabel, href: profileLinks.email, external: false },
    { label: 'LinkedIn', value: 'in/evan-cillie', href: profileLinks.linkedin, external: true },
    { label: 'GitHub', value: '@ecillie', href: profileLinks.github, external: true },
  ];
  return (
    <PageFrame>
      <PageTitle title="Contact">
        <p>Email is the fastest way to reach me. I’m glad to talk about software roles, aviation, analytics, or hockey.</p>
      </PageTitle>
      <section className="column section">
        <dl className="skills">
          {links.map((link) => (
            <div key={link.label}>
              <dt>{link.label}</dt>
              <dd>
                <a href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}>{link.value}</a>
              </dd>
            </div>
          ))}
          <div>
            <dt>Resume</dt>
            <dd><Link to={profileLinks.resume}>View or download</Link></dd>
          </div>
        </dl>
      </section>
    </PageFrame>
  );
}

function NotFoundPage() {
  return (
    <PageFrame>
      <PageTitle title="Page not found">
        <p>That link doesn’t lead anywhere. <Link to="/">Return to the home page.</Link></p>
      </PageTitle>
    </PageFrame>
  );
}

function RouteEffects() {
  const location = useLocation();
  const previousPathname = useRef(location.pathname);

  useEffect(() => {
    const pathnameChanged = previousPathname.current !== location.pathname;
    previousPathname.current = location.pathname;
    const project = projects.find((item) => location.pathname === `/projects/${item.slug}`);
    const post = blogPosts.find((item) => location.pathname === `/blog/${item.slug}`);
    const labels: Record<string, string> = {
      '/': `${siteContent.name} | ${siteContent.tagline}`,
      '/about': `About | ${siteContent.name}`,
      '/projects': `Projects | ${siteContent.name}`,
      '/experience': `Experience | ${siteContent.name}`,
      '/resume': `Resume | ${siteContent.name}`,
      '/blog': `Writing | ${siteContent.name}`,
      '/contact': `Contact | ${siteContent.name}`,
    };
    const descriptions: Record<string, string> = {
      '/': siteContent.shortBio,
      '/about': siteContent.aboutIntro,
      '/projects': 'Projects by Evan Cillie in machine learning, economics research, full-stack software, aviation and hockey analytics.',
      '/experience': 'Evan Cillie’s work history: software engineering, airport operations and education.',
      '/resume': 'View and download Evan Cillie’s general and aviation resumes.',
      '/blog': 'Papers and reports by Evan Cillie on aviation, economics, hockey and data.',
      '/contact': `How to reach ${siteContent.name}.`,
    };
    const entryTitle = project?.title ?? post?.title;
    const title = entryTitle ? `${entryTitle} | ${siteContent.name}` : labels[location.pathname] ?? `Page not found | ${siteContent.name}`;
    const description = project?.shortDescription ?? post?.description ?? descriptions[location.pathname] ?? siteContent.shortBio;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);

    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
        if (pathnameChanged) document.getElementById('main-content')?.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
