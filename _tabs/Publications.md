---
title: Publications
permalink: /Publications/
nav: publications
eyebrow: Papers & collaboration
body_class: publications-content
layout: page
order: 3
wide: true

description: "Research publications by Mahdi Nozari on robotic fingers, humanoid control, medical imaging, and wearable sensors, with paper links and project details."
hide_description: true
---

<p class="publications-profile"><a href="{{ site.scholar_url }}">Google Scholar</a></p>
<ol class="publication-list" role="list">
{% for publication in site.data.publications %}
  {% assign project = nil %}
  {% if publication.project and publication.project != '' %}
    {% assign project = site.posts | where: 'slug', publication.project | first %}
  {% endif %}
  <li class="publication-entry">
    <div class="publication-main">
      <h2>{{ publication.title | escape }}</h2>
      <div class="publication-authors">{{ publication.authors | markdownify }}</div>
      <p class="publication-meta">{% if publication.year %}{{ publication.year }} &middot;{% endif %} <abbr title="{{ publication.venue_full | escape }}">{{ publication.venue }}</abbr>{% if publication.citation_detail != '' %} &middot; {{ publication.citation_detail | escape }}{% endif %}</p>
    </div>
    <div class="publication-actions">
      {% if publication.paper_url %}<a href="{{ publication.paper_url | escape }}" aria-label="Read paper: {{ publication.title | escape }}">Paper <span aria-hidden="true">&#8599;</span></a>{% endif %}
      {% if publication.project and project and project.slug == publication.project %}<a href="{{ project.url | relative_url }}" aria-label="More details: {{ project.title | escape }}">More details <span aria-hidden="true">&#8594;</span></a>{% endif %}
    </div>
  </li>
{% endfor %}
</ol>
