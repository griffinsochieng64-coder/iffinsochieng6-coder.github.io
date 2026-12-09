# Griffin Ochieng Odhiambo — Portfolio

![Status](https://img.shields.io/badge/status-live-brightgreen)
![License](https://img.shields.io/badge/license-MIT-F7931A)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

> **Computer Security & Forensics Student** · Evidence handling · Network analysis · Secure coding

A single-page, dependency-free portfolio built with vanilla **HTML**, **CSS**, and **JavaScript**.
Dark **Bitcoin-hacker aesthetic**: warm black background, Bitcoin orange (`#F7931A`) primary accent,
gold highlights (`#FFC857`), and terminal-green (`#00FF9C`) for "verified" states.

**🔗 Live demo:** https://griffin-ochieng.github.io/portfolio/

---

## 📁 Files

```
portfolio/
├── index.html   # markup (Section 1 below)
├── style.css    # theme  (Section 2 below)
└── script.js    # logic  (Section 3 below)
```

Copy each fenced block into the matching file, open `index.html`, done.

---

## 🎨 Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0a0806` | Page background |
| `--surface` | `#15100b` | Cards |
| `--border` | `#2a1f14` | Borders |
| `--btc` | `#F7931A` | Primary accent |
| `--gold` | `#FFC857` | Highlight |
| `--green` | `#00FF9C` | Verified state |
| `--text` | `#F5EFE6` | Body text |
| `--muted` | `#8a7d6e` | Secondary text |

---

## 1. `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Griffin Ochieng Odhiambo — Computer Security & Forensics Student. Evidence handling, network analysis, secure coding." />
  <title>Griffin Ochieng Odhiambo — Security & Forensics</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <nav class="nav" id="nav">
    <a href="#top" class="nav__brand">GO<span>_</span></a>
    <button class="nav__toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav__links" id="navLinks">
      <li><a href="#about">About</a></li>
      <li><a href="#strengths">Strengths</a></li>
      <li><a href="#toolkit">Toolkit</a></li>
      <li><a href="#work">Work</a></li>
      <li><a href="#journey">Journey</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  <header class="hero" id="top">
    <div class="hero__grid">
      <div class="hero__content reveal">
        <p class="eyebrow">Hello, I'm</p>
        <h1 class="hero__title">Griffin<br /><span>Ochieng Odhiambo</span></h1>
        <p class="hero__role">Computer Security &amp; Forensics Student</p>
        <p class="hero__tagline">
          I study how systems fail and how evidence survives scrutiny.
          Then I build practical, secure tools from what I learn.
        </p>
        <ul class="tags">
          <li>Evidence handling</li>
          <li>Network analysis</li>
          <li>Secure coding</li>
        </ul>
        <div class="hero__cta">
          <a href="#work" class="btn btn--primary">View work</a>
          <a href="#contact" class="btn btn--ghost">Get in touch</a>
        </div>
      </div>

      <aside class="hero__panel reveal">
        <div class="verified">
          <span class="verified__dot"></span>
          <span>Evidence integrity verified</span>
        </div>
        <div class="hero__stats">
          <div class="stat">
            <span class="stat__num" data-count="12">0</span><span class="stat__plus">+</span>
            <span class="stat__label">Projects built</span>
          </div>
          <div class="stat">
            <span class="stat__num" data-count="40">0</span><span class="stat__plus">+</span>
            <span class="stat__label">Topics explored</span>
          </div>
          <div class="stat">
            <span class="stat__num" data-count="30">0</span><span class="stat__plus">+</span>
            <span class="stat__label">Tools used</span>
          </div>
        </div>
        <div class="chain">
          <span class="chain__label">Chain of custody</span>
          <span class="chain__bar"><i></i></span>
          <span class="chain__status">SEALED</span>
        </div>
      </aside>
    </div>
  </header>

  <section class="section pillars" aria-label="Approach">
    <article class="pillar reveal">
      <span class="pillar__num">01</span>
      <h3>Security mindset</h3>
      <p>I look at every system the way an attacker would, then build the way a defender must.</p>
    </article>
    <article class="pillar reveal">
      <span class="pillar__num">02</span>
      <h3>Forensics focus</h3>
      <p>Evidence is only as strong as its handling. I document every step.</p>
    </article>
    <article class="pillar reveal">
      <span class="pillar__num">03</span>
      <h3>Problem solver</h3>
      <p>Calm, methodical, and curious when things break.</p>
    </article>
    <article class="pillar reveal">
      <span class="pillar__num">04</span>
      <h3>Practical builder</h3>
      <p>I turn what I study into tools people can actually use.</p>
    </article>
  </section>

  <section class="section about" id="about">
    <div class="section__head reveal">
      <p class="eyebrow">About me</p>
      <h2>I study how systems fail,<br />so I can help them hold.</h2>
    </div>

    <div class="about__grid">
      <div class="about__avatar reveal" aria-hidden="true">GO</div>
      <div class="about__body reveal">
        <p>
          Most of what I know about security, I learned by breaking things on purpose
          in labs built for it. I study how systems fail, how an attacker moves through
          a network, and how an investigator rebuilds events from logs, metadata and
          disk images, so the evidence still stands when someone challenges it.
        </p>
        <h4>What drives me</h4>
        <p>
          The moment scattered artefacts become a clear timeline. That discipline —
          careful, repeatable and honest about what the evidence does and doesn't show —
          is what I want to bring to defensive security and to every tool I build.
        </p>
      </div>
    </div>

    <div class="about__counters">
      <div class="counter reveal">
        <span class="counter__num" data-count="1">0</span>
        <span class="counter__label">Project built</span>
      </div>
      <div class="counter reveal">
        <span class="counter__num" data-count="25">0</span><span class="counter__plus">+</span>
        <span class="counter__label">Skills learned</span>
      </div>
      <div class="counter reveal">
        <span class="counter__num" data-count="40">0</span><span class="counter__plus">+</span>
        <span class="counter__label">Security topics explored</span>
      </div>
      <div class="counter reveal">
        <span class="counter__num" data-count="30">0</span><span class="counter__plus">+</span>
        <span class="counter__label">Tools used</span>
      </div>
    </div>
  </section>

  <section class="section strengths" id="strengths">
    <div class="section__head reveal">
      <p class="eyebrow">Core strengths</p>
      <h2>A foundation built on practice,<br />not just theory.</h2>
    </div>

    <div class="grid grid--3">
      <article class="card reveal">
        <h3>Cybersecurity fundamentals</h3>
        <p>Threat models, CIA triad, access control, and basic web security concepts.</p>
        <ul class="chips">
          <li>Secure coding basics</li><li>Web security</li><li>Risk thinking</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Digital forensics</h3>
        <p>Acquiring, preserving and analysing evidence with a clear chain of custody.</p>
        <ul class="chips">
          <li>Evidence handling</li><li>Disk analysis</li><li>Log analysis</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Programming</h3>
        <p>Readable code that automates boring work and tests ideas quickly.</p>
        <ul class="chips">
          <li>Python</li><li>JavaScript</li><li>HTML/CSS</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Networking</h3>
        <p>How traffic moves, what normal looks like, and where it goes wrong.</p>
        <ul class="chips">
          <li>TCP/IP</li><li>DNS &amp; HTTP</li><li>Packet capture</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Systems and OS</h3>
        <p>Comfortable on Linux and Windows, and in virtual labs I can safely break.</p>
        <ul class="chips">
          <li>Linux</li><li>Windows admin</li><li>Virtualization</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Problem solving</h3>
        <p>Incident response fundamentals: triage, contain, investigate, learn.</p>
        <ul class="chips">
          <li>Triage</li><li>Root cause</li><li>Hypothesis testing</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Research and documentation</h3>
        <p>Clear technical writing that someone else can reproduce.</p>
        <ul class="chips">
          <li>Technical writing</li><li>Git &amp; GitHub</li><li>Lab notes</li>
        </ul>
      </article>
      <article class="card reveal">
        <h3>Communication and teamwork</h3>
        <p>Explaining risk plainly to people who are not technical.</p>
        <ul class="chips">
          <li>Presenting</li><li>Peer review</li><li>Awareness training</li>
        </ul>
      </article>
    </div>
  </section>

  <section class="section toolkit" id="toolkit">
    <div class="section__head reveal">
      <p class="eyebrow">Toolkit</p>
      <h2>The tools I use,<br />and what I use them for.</h2>
    </div>

    <div class="grid grid--4">
      <div class="tool reveal"><span class="tool__name">VS Code</span><span class="tool__use">Daily editor</span></div>
      <div class="tool reveal"><span class="tool__name">GitHub</span><span class="tool__use">Version control</span></div>
      <div class="tool reveal"><span class="tool__name">Kali Linux</span><span class="tool__use">Lab testing</span></div>
      <div class="tool reveal"><span class="tool__name">VirtualBox</span><span class="tool__use">Isolated labs</span></div>
      <div class="tool reveal"><span class="tool__name">Wireshark</span><span class="tool__use">Traffic analysis</span></div>
      <div class="tool reveal"><span class="tool__name">Burp Suite</span><span class="tool__use">Web testing</span></div>
      <div class="tool reveal"><span class="tool__name">Autopsy</span><span class="tool__use">Disk forensics</span></div>
      <div class="tool reveal"><span class="tool__name">Python</span><span class="tool__use">Automation</span></div>
      <div class="tool reveal"><span class="tool__name">PowerShell</span><span class="tool__use">Windows admin</span></div>
      <div class="tool reveal"><span class="tool__name">Obsidian</span><span class="tool__use">Study notes</span></div>
      <div class="tool reveal"><span class="tool__name">Figma</span><span class="tool__use">Interface design</span></div>
      <div class="tool reveal"><span class="tool__name">Nmap</span><span class="tool__use">Network discovery</span></div>
    </div>
  </section>

  <section class="section work" id="work">
    <div class="section__head reveal">
      <p class="eyebrow">Selected work</p>
      <h2>A JavaScript project<br />from my learning journey.</h2>
      <p class="section__sub">One project, built to practise JavaScript and share what I am learning.</p>
    </div>

    <article class="project reveal">
      <div class="project__meta">Learning project</div>
      <h3 class="project__title">Learning JavaScript</h3>
      <p class="project__desc">
        A JavaScript project documenting my progress as I learn programming fundamentals,
        build small features, and practise problem solving.
      </p>
      <ul class="chips">
        <li>JavaScript</li><li>HTML</li><li>CSS</li>
      </ul>
      <p class="project__outcome">
        <strong>Outcome:</strong> My first public project, created to demonstrate practical JavaScript skills.
      </p>
    </article>
  </section>

  <section class="section journey" id="journey">
    <div class="section__head reveal">
      <p class="eyebrow">Learning journey</p>
      <h2>From first lines of code<br />to investigating real evidence.</h2>
    </div>

    <ol class="timeline">
      <li class="timeline__item reveal">
        <span class="timeline__num">1</span>
        <div><h4>Learning foundational programming</h4>
        <p>Started with Python and web basics, and learned to read other people's code.</p></div>
      </li>
      <li class="timeline__item reveal">
        <span class="timeline__num">2</span>
        <div><h4>Exploring cybersecurity concepts</h4>
        <p>Studied how attacks work so I could understand how to stop them.</p></div>
      </li>
      <li class="timeline__item reveal">
        <span class="timeline__num">3</span>
        <div><h4>Practising Linux and networking</h4>
        <p>Built home labs, captured traffic and learned what normal looks like.</p></div>
      </li>
      <li class="timeline__item reveal">
        <span class="timeline__num">4</span>
        <div><h4>Studying digital forensics</h4>
        <p>Learned acquisition, hashing, timelines and disciplined evidence handling.</p></div>
      </li>
      <li class="timeline__item reveal">
        <span class="timeline__num">5</span>
        <div><h4>Building real projects</h4>
        <p>Shipped tools that solve real student and small-team problems.</p></div>
      </li>
      <li class="timeline__item reveal">
        <span class="timeline__num">6</span>
        <div><h4>Preparing for professional work</h4>
        <p>Working toward internships, certifications and a career in security.</p></div>
      </li>
    </ol>
  </section>

  <section class="section process">
    <div class="section__head reveal">
      <p class="eyebrow">How I work</p>
      <h2>A repeatable way<br />to solve technical problems.</h2>
    </div>

    <div class="grid grid--3">
      <article class="step reveal"><span class="step__k">Step 1</span><h3>Observe</h3><p>I watch how a system behaves before touching it, so I know what normal looks like.</p></article>
      <article class="step reveal"><span class="step__k">Step 2</span><h3>Research</h3><p>I read documentation, advisories and write-ups to learn what is already known.</p></article>
      <article class="step reveal"><span class="step__k">Step 3</span><h3>Analyse</h3><p>I form hypotheses and test them against logs, traffic and evidence.</p></article>
      <article class="step reveal"><span class="step__k">Step 4</span><h3>Build</h3><p>I write the smallest secure solution that solves the problem.</p></article>
      <article class="step reveal"><span class="step__k">Step 5</span><h3>Test</h3><p>I try to break my own work before anyone else does.</p></article>
      <article class="step reveal"><span class="step__k">Step 6</span><h3>Improve</h3><p>I document what I learned and make the next version better.</p></article>
    </div>
  </section>

  <section class="section contact" id="contact">
    <div class="contact__inner reveal">
      <p class="eyebrow">Contact</p>
      <h2>Have a role, project or question in mind?<br />Let's talk.</h2>
      <p class="contact__sub">
        I'm open to internships, mentorship and collaboration. I reply within two working days.
      </p>
      <div class="contact__links">
        <a href="mailto:griffin.ochieng@example.com" class="btn btn--primary">Email me</a>
        <a href="https://github.com/" class="btn btn--ghost" target="_blank" rel="noopener">GitHub</a>
        <a href="#top" class="btn btn--ghost">Back to top</a>
      </div>
    </div>
  </section>

  <footer class="footer">
    <p>© <span id="year"></span> Griffin Ochieng Odhiambo — Built with HTML, CSS &amp; JavaScript.</p>
    <a href="#top" class="footer__top">Back to top ↑</a>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

---

## 2. `style.css`

```css
:root {
  --bg:        #0a0806;
  --bg-alt:    #100b07;
  --surface:   #15100b;
  --surface-2: #1c150e;
  --border:    #2a1f14;
  --btc:       #F7931A;
  --btc-dim:   #b86e12;
  --gold:      #FFC857;
  --green:     #00FF9C;
  --accent:     var(--btc);
  --accent-dim: var(--btc-dim);
  --text:  #F5EFE6;
  --muted: #8a7d6e;
  --mono: 'JetBrains Mono', 'Courier New', monospace;
  --sans: 'Inter', system-ui, -apple-system, sans-serif;
  --radius: 14px;
  --max:    1120px;
  --ease:   cubic-bezier(0.16, 1, 0.3, 1);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body {
  margin: 0; background: var(--bg); color: var(--text);
  font-family: var(--sans); line-height: 1.65;
  -webkit-font-smoothing: antialiased; overflow-x: hidden;
}
img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
h1, h2, h3, h4 { line-height: 1.15; margin: 0 0 .6em; font-weight: 600; letter-spacing: -.02em; }
p { margin: 0 0 1em; color: var(--muted); }
ul { margin: 0; padding: 0; list-style: none; }

body::before {
  content: ""; position: fixed; inset: 0;
  background:
    radial-gradient(circle at 15% 0%,   rgba(247,147,26,.14), transparent 45%),
    radial-gradient(circle at 85% 100%, rgba(255,200,87,.08), transparent 42%),
    radial-gradient(circle at 50% 50%,  rgba(247,147,26,.03), transparent 60%),
    linear-gradient(var(--border) 1px, transparent 1px) 0 0 / 100% 80px,
    linear-gradient(90deg, var(--border) 1px, transparent 1px) 0 0 / 80px 100%;
  opacity: .45; z-index: -1; pointer-events: none;
}

.section { max-width: var(--max); margin: 0 auto; padding: 6rem 1.5rem; }
.section__head { max-width: 720px; margin-bottom: 3rem; }
.section__sub { color: var(--muted); margin-top: -.4rem; }
.eyebrow {
  font-family: var(--mono); font-size: .8rem; letter-spacing: .12em;
  text-transform: uppercase; color: var(--btc); margin-bottom: .8rem;
}
.eyebrow::before { content: "// "; color: var(--muted); }

.btn {
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .8rem 1.4rem; border-radius: 999px;
  font-family: var(--mono); font-size: .85rem; font-weight: 500;
  letter-spacing: .02em; border: 1px solid transparent;
  transition: transform .25s var(--ease), background .25s, border-color .25s, box-shadow .25s, color .25s;
  cursor: pointer;
}
.btn--primary {
  background: linear-gradient(135deg, var(--btc), var(--gold));
  color: #1a0f02; font-weight: 700;
}
.btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 34px -8px rgba(247,147,26,.75), 0 0 0 1px rgba(255,200,87,.4);
}
.btn--ghost { border-color: var(--border); color: var(--text); background: transparent; }
.btn--ghost:hover {
  border-color: var(--btc); color: var(--btc); transform: translateY(-2px);
  box-shadow: 0 0 18px -4px rgba(247,147,26,.4);
}

.nav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 1.5rem; max-width: var(--max); margin: 0 auto;
  backdrop-filter: blur(12px); background: rgba(10,8,6,.55);
  transition: background .3s, border-color .3s;
  border-bottom: 1px solid transparent;
}
.nav.scrolled { background: rgba(10,8,6,.94); border-bottom-color: var(--border); }
.nav__brand { font-family: var(--mono); font-weight: 700; font-size: 1.1rem; color: var(--text); letter
