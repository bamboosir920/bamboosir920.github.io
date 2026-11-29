---
permalink: /
title: "Houcheng Su — Agent & AI for Science Research"
excerpt: "Agent and LLM research by Houcheng Su: multi-agent scientific workflows, evaluation, and RL post-training. Ph.D. candidate at HKUST (Guangzhou), ByteDance AIDP, expected graduation June 2028."
author_profile: true
academic_layout: true
redirect_from:
  - /about/
  - /about.html
---

{% assign agent_papers = site.data.publications | where: "topic", "agents" %}
{% assign science_papers = site.data.publications | where: "topic", "science" %}
{% assign learning_papers = site.data.publications | where: "topic", "learning" %}

<div class="anchor" id="about-me"></div>

<section class="cv-section cv-intro" aria-labelledby="about-title">
  <h2 id="about-title">About Me</h2>
  <p>I am a <strong>Ph.D. Candidate</strong> in Data Science and Analytics at <a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener">HKUST (Guangzhou)</a>, advised by <a href="https://scholar.google.com/citations?user=1K76SCUAAAAJ" target="_blank" rel="noopener">Prof. Yanlin Zhang</a>. My expected graduation is <strong class="text-accent">June 2028</strong>.</p>
  <p>My research focuses on <strong>AI agents, large language models, and AI for Science</strong>. I build tool-using, multi-agent systems for scientific workflow planning, execution, debugging, and verification, including <a href="https://ai4nucleome.github.io/BioMaster/" target="_blank" rel="noopener">BioMaster</a> and <a href="https://doi.org/10.64898/2026.03.02.709209" target="_blank" rel="noopener">PopGenAgent</a>. I also work on scientific benchmarks, biological foundation models, and spatial multi-omics integration.</p>
  <p>Since November 2026, I have been part of <a href="#experience"><strong>ByteDance’s AIDP (AI Data &amp; Security)</strong></a> team, developing agents for AI for Science benchmark data and contributing to <strong>RL post-training</strong>.</p>
  <p class="research-note" id="research"><strong>Research background:</strong> My earlier work spans domain adaptation, domain generalization, test-time learning, and medical vision.</p>
  <p class="collaboration-note">I welcome discussions about <strong>Agent / LLM research roles</strong> and research collaborations. Feel free to <a href="mailto:hsu638@connect.hkust-gz.edu.cn">email me</a>.</p>
  {% include contribution-snake.html %}
</section>

<section class="cv-section" id="news" aria-labelledby="news-title">
  <div class="cv-heading"><h2 id="news-title">News</h2></div>
  <div class="scroll-window news-window" tabindex="0" aria-label="News updates; scroll to read older items">
    <ul class="news-list">
      <li><time datetime="2026-11-20">2026.11</time><p>My first-author paper <a href="https://doi.org/10.1093/bioinformatics/btag871" target="_blank" rel="noopener"><strong>SPAMO</strong></a> was accepted by <strong>Bioinformatics</strong> (<a class="ccf-badge ccf-badge--a" href="{{ site.ccf_directory.url }}#page=67" target="_blank" rel="noopener">CCF A</a>) on <strong>20 Nov 2026</strong>.</p></li>
      <li><time datetime="2026-11">2026.11</time><p>I joined <strong>ByteDance AIDP</strong>, working on scientific agents, benchmark datasets, and RL post-training.</p></li>
      <li><time datetime="2026-08">2026.08</time><p><span aria-hidden="true">🎉</span> <a href="https://doi.org/10.1016/j.patter.2026.101611" target="_blank" rel="noopener"><strong>BioMaster</strong></a> was selected as the <strong class="text-accent">August 2026 cover article</strong> of <em>Patterns</em>, a <strong>Cell Press</strong> journal!</p></li>
      <li><time datetime="2026-08">2026.08</time><p><a href="https://ai4nucleome.github.io/BioMaster/" target="_blank" rel="noopener"><strong>BioMaster 2.0</strong></a> is online, extensively rebuilt on <strong>OpenCode</strong> for bioinformatics workflow planning, execution, debugging, and checking.</p></li>
      <li><time datetime="2026-07">2026.07</time><p><a href="https://doi.org/10.1016/j.patter.2026.101611" target="_blank" rel="noopener"><strong>BioMaster</strong></a> was published in <em>Patterns</em>, a Cell Press journal.</p></li>
      <li><time datetime="2026-04">2026.04</time><p><a href="https://doi.org/10.18653/v1/2026.acl-long.1655" target="_blank" rel="noopener"><strong>GenomeQA</strong></a> and <a href="https://doi.org/10.18653/v1/2026.findings-acl.1432" target="_blank" rel="noopener"><strong>PhageBench</strong></a> appeared at ACL 2026 and Findings of ACL 2026.</p></li>
      <li><time datetime="2026-04">2026.04</time><p>We released <a href="https://doi.org/10.64898/2026.03.02.709209" target="_blank" rel="noopener"><strong>PopGenAgent</strong></a> for population genetics analyses.</p></li>
      <li><time datetime="2025-05">2025.05</time><p><a href="https://proceedings.mlr.press/v267/wang25cq.html" target="_blank" rel="noopener"><strong>GraphCL</strong></a> was accepted at ICML 2025.</p></li>
      <li><time datetime="2025-04">2025.04</time><p><a href="https://doi.org/10.24963/ijcai.2025/155" target="_blank" rel="noopener"><strong>ESBN</strong></a> was accepted at IJCAI 2025.</p></li>
      <li><time datetime="2025-03">2025.03</time><p><a href="https://doi.org/10.1093/bioinformatics/btaf229" target="_blank" rel="noopener"><strong>MutBERT</strong></a> was accepted by the ISMB Proceedings track.</p></li>
      <li><time datetime="2024-08">2024.08</time><p>I started my Ph.D. study at HKUST (Guangzhou).</p></li>
    </ul>
  </div>
  <p class="scroll-hint">Scroll for earlier updates.</p>
</section>

{% include career-experience.html %}

<div class="anchor" id="selected-work"></div>
<section class="cv-section" id="publications" aria-labelledby="publications-title">
  <div class="cv-heading">
    <h2 id="publications-title">Publications</h2>
    <a href="https://scholar.google.com/citations?user=77x1NdQAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar</a>
  </div>
  <p class="publication-legend"><sup>*</sup> Equal contribution · <sup>‡</sup> Student first author · <sup>✉</sup> Corresponding author · My name is shown in bold.</p>
  <p class="publication-ranking-note">Venue rankings follow the <a href="{{ site.ccf_directory.url }}" target="_blank" rel="noopener">CCF {{ site.ccf_directory.year }} directory (edition {{ site.ccf_directory.edition }})</a>, not the year of publication. Unlisted venues and Findings are not labeled.</p>

  <h3 class="publication-group-title"><span>Agentic Systems</span><span class="publication-group-count">{{ agent_papers.size }}</span></h3>
  <div class="publication-list" aria-label="Agentic Systems publications">
    {% for paper in agent_papers %}
    {% include publication-entry.html %}
    {% endfor %}
  </div>

  <h3 class="publication-group-title"><span>AI for Science</span><span class="publication-group-count">{{ science_papers.size }}</span></h3>
  <div class="publication-list" aria-label="AI for Science publications">
    {% for paper in science_papers %}
    {% include publication-entry.html %}
    {% endfor %}
  </div>

  <h3 class="publication-group-title"><span>Reliable Machine Learning</span><span class="publication-group-count">{{ learning_papers.size }}</span></h3>
  <div class="publication-list" aria-label="Reliable Machine Learning publications">
    {% for paper in learning_papers %}
    {% include publication-entry.html %}
    {% endfor %}
  </div>
</section>

<section class="cv-section" id="education" aria-labelledby="education-title">
  <div class="cv-heading"><h2 id="education-title">Education</h2></div>
  <div class="education-list">
    <article class="education-card education-card--hkust">
      <div class="education-card__content">
        <div class="education-card__topline"><span>Doctoral</span><time>2024.08 — 2028.06</time></div>
        <h3>Ph.D. in Data Science and Analytics</h3>
        <p class="education-card__institution"><a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener">Hong Kong University of Science and Technology (Guangzhou)</a></p>
        <a class="education-card__credential education-card__credential--qs" href="https://www.topuniversities.com/universities/hong-kong-university-science-technology" target="_blank" rel="noopener">HKUST · QS World University Rankings 2027 · <strong>#33</strong></a>
        <ul>
          <li><strong>Ph.D. Candidate</strong> · Expected graduation: <strong>June 2028</strong></li>
          <li>Advisor: <a href="https://scholar.google.com/citations?user=1K76SCUAAAAJ" target="_blank" rel="noopener">Prof. Yanlin Zhang</a></li>
        </ul>
      </div>
      <a class="education-card__logo education-card__logo--hkust" href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener" aria-label="Visit HKUST Guangzhou website"><img src="/images/school-hkust-gz.png" alt="Hong Kong University of Science and Technology Guangzhou logo" loading="lazy" decoding="async"></a>
    </article>

    <article class="education-card">
      <div class="education-card__content">
        <div class="education-card__topline"><span>Master</span><time>2022.08 — 2024.06</time></div>
        <h3>M.Sc. in Data Science</h3>
        <p class="education-card__institution"><a href="https://www.um.edu.mo/" target="_blank" rel="noopener">University of Macau</a></p>
        <a class="education-card__credential education-card__credential--qs" href="https://www.topuniversities.com/universities/university-macau" target="_blank" rel="noopener">University of Macau · QS World University Rankings 2027 · <strong>#267</strong></a>
        <ul>
          <li>Concentration: <strong>Artificial Intelligence Applications</strong></li>
          <li>Advisor: <a href="https://scholar.google.com/citations?user=uFUPIekAAAAJ" target="_blank" rel="noopener">Prof. Chi-Man Vong</a></li>
        </ul>
      </div>
      <a class="education-card__logo education-card__logo--um" href="https://www.um.edu.mo/" target="_blank" rel="noopener" aria-label="Visit University of Macau website"><img src="/images/school-um.png" alt="University of Macau logo" loading="lazy" decoding="async"></a>
    </article>

    <article class="education-card">
      <div class="education-card__content">
        <div class="education-card__topline"><span>Undergraduate</span><time>2018.09 — 2022.06</time></div>
        <h3>B.Eng. in Computer Science and Technology</h3>
        <p class="education-card__institution"><a href="https://www.sicau.edu.cn/" target="_blank" rel="noopener">Sichuan Agricultural University</a></p>
        <a class="education-card__credential education-card__credential--211" href="https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html" target="_blank" rel="noopener">Project 211 · <strong>National Key University</strong></a>
        <ul>
          <li>A national key university supported under China’s <a href="https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html" target="_blank" rel="noopener"><strong>Project 211</strong></a>.</li>
          <li>Completed undergraduate study in Computer Science and Technology.</li>
        </ul>
      </div>
      <a class="education-card__logo education-card__logo--sicau" href="https://www.sicau.edu.cn/" target="_blank" rel="noopener" aria-label="Visit Sichuan Agricultural University website"><img src="/images/school-sicau.png" alt="Sichuan Agricultural University logo" loading="lazy" decoding="async"></a>
    </article>
  </div>
</section>

<section class="cv-section" id="service" aria-labelledby="service-title">
  <div class="cv-heading"><h2 id="service-title">Peer Review</h2></div>
  <ul class="review-list" aria-label="Peer review experience">
    <li><time datetime="2027">2027</time><p><strong>ARR October cycle (NAACL 2027)</strong> Reviewer</p></li>
    <li><time datetime="2027">2027</time><p><strong>AAAI 2027</strong> Reviewer</p></li>
    <li><time datetime="2027">2027</time><p><strong>ICASSP 2027</strong> Reviewer</p></li>
    <li><time datetime="2026">2026</time><p><strong>ICASSP 2026</strong> Reviewer</p></li>
    <li><time datetime="2025">2025</time><p><strong>ICASSP 2025</strong> Reviewer</p></li>
    <li><time datetime="2025">2025</time><p><strong>AAAI 2025</strong> Reviewer</p></li>
    <li><time datetime="2025">2025</time><p><strong>ICML 2025</strong> Reviewer</p></li>
    <li><time datetime="2025">2025</time><p><strong>NeurIPS 2025</strong> Reviewer</p></li>
    <li><time datetime="2025">2025</time><p><strong>IJCAI 2025</strong> Reviewer</p></li>
    <li><time datetime="2025">2025</time><p><strong>ICLR 2025</strong> Reviewer</p></li>
    <li><time datetime="2024">2024</time><p><strong>ICASSP 2024</strong> Reviewer</p></li>
    <li><time datetime="2024">2024</time><p><strong>IJCAI 2024</strong> Reviewer</p></li>
    <li class="review-list__journals"><span>Journals</span><p><strong>Frontiers of Computer Science</strong> · <strong>The Journal of Supercomputing</strong></p></li>
  </ul>
</section>

<section class="cv-section contact-section" id="contact" aria-labelledby="contact-title">
  <h2 id="contact-title">Contact</h2>
  <p>Email: <a href="mailto:hsu638@connect.hkust-gz.edu.cn">hsu638@connect.hkust-gz.edu.cn</a></p>
</section>

<footer class="cv-footer">
  <p>© {{ 'now' | date: "%Y" }} Houcheng Su · Last updated November 2026</p>
</footer>
