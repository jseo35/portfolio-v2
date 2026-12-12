class Project {
  constructor({ title, start, end, tags, description = "", isSample = false }) {
    if (!title || !title.trim()) {
      throw new Error("제목은 비어 있을 수 없습니다.");
    }

    const ym = /^\d{4}-\d{2}$/;
    if (!ym.test(start) || !ym.test(end)) {
      throw new Error("기간은 YYYY-MM 형식이어야 합니다.");
    }
    if (end < start) {
      throw new Error("종료일이 시작일보다 빠를 수 없습니다.");
    }

    if (!Array.isArray(tags) || tags.length === 0) {
      throw new Error("태그는 하나 이상 필요합니다.");
    }

    this.title = title.trim();
    this.start = start;
    this.end = end;
    this.tags = Object.freeze([...tags]);
    this.description = description;
    this.isSample = isSample;
    Object.freeze(this);
  }

  periodLabel() {
    return `${this.start.replace("-", ".")} ~ ${this.end.replace("-", ".")}`;
  }

  hasTag(tag) {
    return this.tags.includes(tag);
  }
}