---
layout: default
permalink: /comment/
title: "Comments"
excerpt: "Leave a note, ask a question, or say hello."
page_class: homepage
comment_page: true
---

<div class="comment-intro">
  <h1 id="comments">Comments</h1>
  <p>Leave a note, ask a question, or say hello.</p>
  <div class="comment-intro__links">
    <span>{% include icon.html name="github" %} Sign in with GitHub to join the conversation.</span>
    <a href="mailto:{{ site.author.email }}">Email me {% include icon.html name="external" %}</a>
  </div>
</div>

<section class="comment-panel" id="comment-panel" data-state="loading" aria-label="Guestbook" data-theme-base="{{ site.giscus_theme_origin }}{{ '/assets/css/giscus' | relative_url }}" data-theme-version="8">
  <div class="comment-status" role="status" hidden>
    <div class="comment-loading" aria-hidden="true"><span></span><span></span><span></span></div>
    <p class="comment-status__text">Loading the conversation&hellip;</p>
    <div class="comment-status__actions" hidden>
      <button type="button" class="comment-retry">Try again</button>
      <a href="https://github.com/xinzhe-chen/xinzhe-chen.github.io/discussions/3">View on GitHub {% include icon.html name="external" %}</a>
    </div>
  </div>
  <div class="giscus"></div>
  <noscript><p><a href="https://github.com/xinzhe-chen/xinzhe-chen.github.io/discussions/3">Read and join the conversation on GitHub.</a></p></noscript>
</section>

<script defer src="{{ '/assets/js/comments.js' | relative_url }}?v=8"></script>
