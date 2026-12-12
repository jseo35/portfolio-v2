class ProjectView {
  constructor(listEl, filterEl, emptyEl) {
    this.listEl = listEl;
    this.filterEl = filterEl;
    this.emptyEl = emptyEl;
  }

  showFilters(tags, selectedTag, onSelect) {
    this.filterEl.replaceChildren();
    [null, ...tags].forEach(tag => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = tag === null ? "전체" : tag;
      btn.className = "filter-btn";
      btn.setAttribute("aria-pressed", String(tag === selectedTag));
      btn.addEventListener("click", () => onSelect(tag));
      this.filterEl.appendChild(btn);
    });
  }

  showProjects(projects) {
    this.listEl.replaceChildren();
    this.emptyEl.hidden = projects.length > 0;
    projects.forEach(p => this.listEl.appendChild(this._card(p)));
  }

  _card(p) {
    const article = document.createElement("article");
    article.className = p.isSample ? "project sample" : "project";

    const h3 = document.createElement("h3");
    h3.textContent = p.title;
    if (p.isSample) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "Sample";
      h3.append(" ", badge);
    }

    const period = document.createElement("p");
    period.className = "period";
    period.textContent = p.periodLabel();

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = p.description;

    const ul = document.createElement("ul");
    ul.className = "tags";
    p.tags.forEach(t => {
      const li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });

    article.append(h3, period, desc, ul);
    return article;
  }
}