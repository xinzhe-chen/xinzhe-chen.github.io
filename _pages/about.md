---
layout: default
permalink: /
title: "Xinzhe Chen"
excerpt: "Xinzhe Chen is an M.Sc. student in Computer Engineering at the National University of Singapore working on applied cryptography, network security, and privacy."
page_class: homepage
redirect_from:
  - /about/
  - /about.html
  - /comment/
---

<section id="about-me" class="profile-intro" aria-labelledby="profile-name" tabindex="-1">
  <div class="profile-heading">
    <h1 id="profile-name">{{ site.author.name }}</h1>
    <p class="profile-affiliation">
      <span>M.Sc. student in Computer Engineering</span>
      <a href="#nus">National University of Singapore</a>
    </p>
  </div>
  <div class="profile-portrait">
    <img src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" alt="Xinzhe Chen snorkeling" width="480" height="600" fetchpriority="high">
  </div>
  <div class="profile-bio">
    <p>My research spans <strong>applied cryptography</strong>, <strong>network security</strong>, and <strong>privacy</strong>. I build proof systems to verify language model inference and study <span class="term">post-quantum</span> protocols.</p>
    <p class="availability">Open to research opportunities</p>
  </div>
  {% include profile-links.html %}
</section>

<section id="publications" class="profile-section" aria-labelledby="publications-heading" tabindex="-1">
  <div class="publication-heading">
    <h2 id="publications-heading">Publications &amp; Preprints</h2>
    <button class="toggle-papers" type="button" hidden>
      <span>Expand all</span>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="m7 9 5-5 5 5"/><path d="m7 15 5 5 5-5"/>
      </svg>
    </button>
  </div>
  <ul class="publication-list" role="list">
    {% for paper in site.data.papers %}
    <li class="paper" id="{{ paper.id }}" tabindex="-1">
      <div class="paper-figure paper-figure--{{ paper.figure }}" aria-hidden="true">
        {% include paper-figure.html figure=paper.figure %}
      </div>
      <div class="paper-body">
        <h3 id="title-{{ paper.figure }}">{{ paper.title | escape }}</h3>
        <div class="paper-meta">
          <span class="paper-venue">{% if paper.url %}<a href="{{ paper.url }}">{{ paper.venue }} {% include icon.html name="external" %}</a>{% else %}{{ paper.venue }}{% endif %}</span>
          <span class="paper-status paper-status--{{ paper.status | slugify }}">{{ paper.status }}</span>
        </div>
        <details class="paper-details">
          <summary aria-labelledby="summary-{{ paper.figure }} title-{{ paper.figure }}">
            <span id="summary-{{ paper.figure }}">Summary<span class="visually-hidden"> of</span></span> {% include icon.html name="down" %}
          </summary>
          <div class="paper-summary">
            <p>{{ paper.summary }}</p>
            <div class="paper-tools">
              {% if paper.contribution %}<span>{{ paper.contribution }}</span>{% endif %}
              <a class="paper-link" href="{{ '/' | relative_url }}#{{ paper.id }}" aria-describedby="title-{{ paper.figure }}">{% include icon.html name="link" %}Permalink</a>
              <span class="link-status visually-hidden" role="status"></span>
            </div>
          </div>
        </details>
      </div>
    </li>
    {% endfor %}
  </ul>
</section>

<section id="internships" class="profile-section" aria-labelledby="experience-heading" tabindex="-1">
  <h2 id="experience-heading">Experience</h2>
  <ul class="entry-list" role="list">
    <li class="entry">
      <img class="entry-emblem" src="{{ '/images/huawei_logo.jpg' | relative_url }}" alt="" width="48" height="48" loading="lazy">
      <h3>Huawei 2012 Laboratories, Singapore Research Center</h3>
      <p class="entry-date"><time datetime="2025-09">Sep 2025</time> – Present</p>
      <p class="entry-role">Research Intern</p>
      <p class="entry-note">I work on formal verification of security protocols and IEEE 802.11 standardization. I built a platform for analyzing 2,000+ documents from 10+ 3GPP meetings.</p>
    </li>
    <li class="entry">
      <img class="entry-emblem" src="{{ '/images/bimsa_logo.ico' | relative_url }}" alt="" width="48" height="48" loading="lazy">
      <h3><a href="https://www.bimsa.cn/detail/ChenXinzhe.html">Beijing Institute of Mathematical Sciences and Applications (BIMSA) {% include icon.html name="external" %}</a></h3>
      <p class="entry-date"><time datetime="2025-12">Dec 2025</time> – <time datetime="2026-05">May 2026</time></p>
      <p class="entry-role">Research Assistant</p>
      <p class="entry-note">I studied how the choice of one-way function affects the size and efficiency of <span class="term">post-quantum</span> signatures in the <span class="term">VOLE-in-the-Head</span> framework. <a href="https://www.bimsa.cn/talk/47240.html">Invited talk {% include icon.html name="external" %}</a></p>
    </li>
  </ul>
</section>

<section id="education" class="profile-section" aria-labelledby="education-heading" tabindex="-1">
  <h2 id="education-heading">Education</h2>
  <ul class="entry-list" role="list">
    <li class="entry" id="nus" tabindex="-1">
      <img class="entry-emblem" src="{{ '/images/nus.webp' | relative_url }}" alt="" width="48" height="48" loading="lazy">
      <h3>National University of Singapore (NUS)</h3>
      <p class="entry-date"><time datetime="2025-08">Aug 2025</time> – <time datetime="2027-01">Jan 2027</time> (expected)</p>
      <p class="entry-role">M.Sc. in Computer Engineering</p>
      <p class="entry-note">College of Design and Engineering <span class="grade">GPA 4.38/5.0</span></p>
    </li>
    <li class="entry" id="uestc" tabindex="-1">
      <img class="entry-emblem" src="{{ '/images/uestc.webp' | relative_url }}" alt="" width="48" height="48" loading="lazy">
      <h3>University of Electronic Science and Technology of China (UESTC)</h3>
      <p class="entry-date"><time datetime="2021-09">Sep 2021</time> – <time datetime="2025-07">Jul 2025</time></p>
      <p class="entry-role">B.Eng. in Cyberspace Security</p>
      <p class="entry-note">School of Computer Science and Engineering <span class="grade">GPA 3.73/4.0</span></p>
      <p class="entry-note">Graduation project on redactable blockchain with secure trapdoor key exchange.</p>
    </li>
  </ul>
</section>

<section id="honors" class="profile-section" aria-labelledby="honors-heading" tabindex="-1">
  <h2 id="honors-heading">Honors &amp; Awards</h2>
  <ul class="honors-list" role="list">
    <li><span>Graduation Perseverance Award <small>UESTC</small></span><time datetime="2025-06">Jun 2025</time></li>
    <li><span>Outstanding Graduation Project <small>NUSRI</small></span><time datetime="2025-05">May 2025</time></li>
    <li><span>Outstanding Student Scholarship <small>UESTC</small></span><time datetime="2024-12">Dec 2024</time></li>
    <li><span>Model Student Scholarship <small>UESTC</small></span><span class="entry-date">Dec 2022 &amp; 2023</span></li>
  </ul>
  <details class="more-honors">
    <summary>Additional honors {% include icon.html name="down" %}</summary>
    <ul class="honors-list" role="list">
      <li><span>Outstanding Organization Award <small>NUSRI</small></span><time datetime="2025-05">May 2025</time></li>
      <li><span>Bronze Award, China International College Students’ Innovation Competition <small>UESTC campus selection</small></span><time datetime="2024">2024</time></li>
      <li><span>Outstanding Student Union Staff Member <small>SCSE, UESTC</small></span><time datetime="2024-06">Jun 2024</time></li>
      <li><span>Outstanding Student Union Staff Member <small>UESTC</small></span><time datetime="2024-05">May 2024</time></li>
      <li><span>Outstanding Individual in Social Practice <small>UESTC</small></span><time datetime="2022-12">Dec 2022</time></li>
      <li><span>Star of the Quarter <small>Yan Shi New Media Center, UESTC</small></span><time datetime="2022-05">May 2022</time></li>
    </ul>
  </details>
</section>
