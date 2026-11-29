const DATA_URL = 'data/portfolio.json';

const dateFormatter = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' });

const $ = (id) => document.getElementById(id);

function el(tag, { className, text, attrs } = {}, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function icon(classes) {
  return el('i', { className: classes, attrs: { 'aria-hidden': 'true' } });
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

function formatPeriod(start, end) {
  return `${formatDate(start) ?? ''} – ${formatDate(end) ?? 'Actualidad'}`;
}

function linkButton(href, label, iconClasses) {
  return el('a', {
    className: 'btn btn-sm btn-outline-secondary',
    attrs: { href, target: '_blank', rel: 'noopener noreferrer' },
  }, [icon(`${iconClasses} me-1`), label]);
}

function renderPersonalInfo(info) {
  if (!info) return;
  const fullName = `${info.firstName ?? ''} ${info.lastName ?? ''}`.trim();
  if (fullName) $('full-name').textContent = fullName;
  if (info.title) $('title').textContent = info.title;
}

function renderSkills(skills) {
  if (!skills.length) return;
  $('skills-list').append(...skills.map((skill) =>
    el('li', { className: 'skill-badge' }, [
      ...(skill.iconClass ? [icon(skill.iconClass)] : []),
      skill.name,
    ])
  ));
  $('skills-section').classList.remove('d-none');
}

function projectCard(project) {
  const body = el('div', { className: 'card-body d-flex flex-column' }, [
    el('h3', { className: 'card-title h5', text: project.title }),
    el('p', { className: 'card-text text-secondary flex-grow-1', text: project.description ?? '' }),
  ]);

  const links = el('div', { className: 'd-flex flex-wrap gap-2' });
  if (project.projectUrl) {
    const isGitHub = new URL(project.projectUrl, location.href).hostname.endsWith('github.com');
    links.append(isGitHub
      ? linkButton(project.projectUrl, 'GitHub', 'fa-brands fa-github')
      : linkButton(project.projectUrl, 'Ver proyecto', 'fa-solid fa-arrow-up-right-from-square'));
  }
  if (project.youtubeUrl) {
    links.append(linkButton(project.youtubeUrl, 'Vídeo', 'fa-brands fa-youtube'));
  }
  if (links.childElementCount) body.append(links);

  const card = el('article', { className: 'card h-100 project-card' });
  if (project.imageUrl) {
    const img = el('img', {
      className: 'card-img-top',
      attrs: { src: project.imageUrl, alt: project.title, loading: 'lazy' },
    });
    img.addEventListener('error', () => img.remove(), { once: true });
    card.append(img);
  }
  card.append(body);

  return el('div', { className: 'col' }, [card]);
}

function renderProjects(projects) {
  if (!projects.length) {
    $('projects-empty').classList.remove('d-none');
    return;
  }
  $('projects-list').append(...projects.map(projectCard));
}

function timelineItem(heading, subheading, period, description) {
  return el('div', { className: 'border-start border-3 ps-3' }, [
    el('h3', { className: 'h6 mb-1', text: heading }),
    ...(subheading ? [el('div', { className: 'text-secondary small', text: subheading })] : []),
    el('div', { className: 'text-secondary small mb-1', text: period }),
    ...(description ? [el('p', { className: 'mb-0', text: description })] : []),
  ]);
}

function renderEducation(education) {
  if (!education.length) return;
  $('education-list').append(...education.map((item) =>
    timelineItem(
      (item.studies ?? []).join(' · '),
      null,
      formatPeriod(item.startDate, item.endDate),
      item.description,
    )
  ));
  $('education-section').classList.remove('d-none');
}

function renderExperience(experience) {
  if (!experience.length) return;
  $('experience-list').append(...experience.map((item) =>
    timelineItem(
      item.jobTitle,
      item.companyName,
      formatPeriod(item.startDate, item.endDate),
      item.description,
    )
  ));
  $('experience-section').classList.remove('d-none');
}

async function init() {
  $('year').textContent = new Date().getFullYear();

  try {
    const response = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    renderPersonalInfo(data.personalInfo);
    renderSkills(data.skills ?? []);
    renderProjects(data.projects ?? []);
    renderEducation(data.education ?? []);
    renderExperience(data.experience ?? []);
  } catch (error) {
    console.error('Error cargando el portfolio:', error);
    $('load-error').classList.remove('d-none');
    $('projects-section').classList.add('d-none');
  }
}

init();
