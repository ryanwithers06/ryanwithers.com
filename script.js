const USERNAME = "ryanwithers06";

// Repositories to leave out. The site's own repo is already written in index.html.
const HIDDEN = [`${USERNAME}.github.io`, USERNAME];

function link(text, href) {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = href;
  return a;
}

function projectItem(repo) {
  const item = document.createElement("li");

  const title = document.createElement("h3");
  title.append(link(repo.name, repo.html_url));

  const description = document.createElement("p");
  description.textContent = repo.description;

  const updated = new Date(repo.pushed_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const meta = document.createElement("p");
  meta.className = "meta";
  meta.textContent = [repo.language, `Updated ${updated}`].filter(Boolean).join(" · ");
  if (/^https?:\/\//.test(repo.homepage || "")) {
    meta.append(" · ", link("Live site", repo.homepage));
  }

  item.append(title);
  if (repo.description) item.append(description);
  item.append(meta);
  return item;
}

async function loadProjects() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`
    );
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const repos = await response.json();
    const shown = repos.filter((repo) => !repo.fork && !HIDDEN.includes(repo.name));
    document.getElementById("project-list").prepend(...shown.map(projectItem));
  } catch (error) {
    console.error(error);
    document.getElementById("status").textContent =
      "Couldn't load the rest of my projects. They're all on my GitHub page.";
  }
}

loadProjects();
