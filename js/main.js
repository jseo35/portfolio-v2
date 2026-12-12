const collection = new ProjectCollection();
PROJECTS.forEach(data => collection.add(new Project(data)));

const view = new ProjectView(
  document.getElementById("project-list"),
  document.getElementById("project-filters"),
  document.getElementById("project-empty")
);

let selectedTag = null;

function update() {
  view.showFilters(collection.tags(), selectedTag, tag => {
    selectedTag = (tag === selectedTag) ? null : tag;
    update();
  });
  view.showProjects(collection.filterByTag(selectedTag));
}

update();