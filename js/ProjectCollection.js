class ProjectCollection {
  constructor() {
    this._projects = [];
  }

  add(project) {
    if (!(project instanceof Project)) {
      throw new Error("Project 객체만 추가할 수 있습니다.");
    }
    if (this._projects.some(p => p.title === project.title)) {
      throw new Error("같은 제목의 프로젝트가 이미 있습니다.");
    }
    this._projects.push(project);
  }

  all() {
    return [...this._projects];
  }

  tags() {
    return [...new Set(this._projects.flatMap(p => p.tags))];
  }

  filterByTag(tag) {
    const list = tag === null ? this.all() : this._projects.filter(p => p.hasTag(tag));
    return list.sort((a, b) => b.start.localeCompare(a.start));
  }
}