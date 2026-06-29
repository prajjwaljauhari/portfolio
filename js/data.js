// ================================================================
// DATA — Fetch JSON & Populate Sections Dynamically
// ================================================================

async function fetchJSON(url) {
    const res = await fetch(url);
    return res.json();
}

function populateSection(profile, skills, projects) {
    // Hero
    document.querySelector('.hero-badge').innerHTML = `<span class="coin"></span> ${profile.badge}`;
    document.querySelector('.hero-name .name-line').textContent = profile.firstName;
    document.querySelector('.hero-name .name-line.accent').textContent = profile.lastName;
    const subEls = document.querySelectorAll('.sub-item');
    profile.subtitle.forEach((t, i) => { if (subEls[i]) subEls[i].textContent = t; });
    document.querySelector('.hero-desc').innerHTML = profile.description;
    const emailA = document.querySelector('.hero-email a');
    emailA.href = `mailto:${profile.email}`;
    emailA.textContent = profile.email;

    // XP bar
    document.querySelector('.xp-label span:first-child').textContent = `LVL ${profile.xp.level}`;
    document.querySelectorAll('.xp-label')[1].querySelector('span:first-child').textContent = `XP ${profile.xp.current}`;
    document.querySelectorAll('.xp-label')[1].querySelector('span:last-child').textContent = `Next → ${profile.xp.next}`;
    document.querySelector('.xp-fill').style.width = `${profile.xp.progress}%`;

    // Education
    const edu = profile.education;
    document.querySelector('.edu-institution').textContent = edu.institution;
    document.querySelector('.edu-degree').textContent = edu.degree;
    const metas = document.querySelectorAll('.meta-item');
    if (metas[0]) metas[0].textContent = `📅 Batch ${edu.batch}`;
    if (metas[1]) metas[1].textContent = `📍 ${profile.location}`;
    document.querySelector('.edu-desc').textContent = edu.description;
    const sn = document.querySelectorAll('.stat-num');
    if (sn[0]) sn[0].textContent = edu.stats.years;
    if (sn[1]) sn[1].textContent = edu.stats.semesters;
    if (sn[2]) sn[2].textContent = edu.stats.learning;

    // Right panel stats
    const st = profile.stats;
    const rpNums = document.querySelectorAll('.rp-num');
    if (rpNums[0]) rpNums[0].textContent = st.skills;
    if (rpNums[1]) rpNums[1].textContent = st.projects;
    if (rpNums[2]) rpNums[2].textContent = st.hackathons;
    if (rpNums[3]) rpNums[3].textContent = st.dsaSolved;
    st.achievements.forEach((a, i) => {
        const el = document.querySelectorAll('.rp-achievement')[i];
        if (el) {
            el.textContent = `${a.unlocked ? '🏆' : '🔒'} ${a.name}`;
            el.className = `rp-achievement ${a.unlocked ? 'unlocked' : 'locked'}`;
        }
    });

    // Skills
    document.getElementById('skillsContent').innerHTML = skills.map(cat => `
        <div class="skill-category">
            <div class="cat-header">
                <span class="cat-icon">${cat.icon}</span>
                <span class="cat-name">${cat.category}</span>
                <span class="cat-level">${'★'.repeat(cat.level)}${'☆'.repeat(5 - cat.level)}</span>
            </div>
            <div class="skills-row">
                ${cat.skills.map(s => `<div class="skill-chip ${s.tier}">${s.name}</div>`).join('')}
            </div>
        </div>
    `).join('');

    // Projects
    document.getElementById('projectsContent').innerHTML = projects.map(p => `
        <div class="project-card">
            <div class="project-rarity">${p.rarity === 'Legendary' ? '💎' : '⚡'} ${p.rarity}</div>
            <div class="project-icon">${p.icon}</div>
            <div class="project-title">${p.title}</div>
            <div class="project-desc">${p.description}</div>
            <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
    `).join('');
}

async function loadAllData() {
    try {
        const [profile, skills, projects] = await Promise.all([
            fetchJSON('data/profile.json'),
            fetchJSON('data/skills.json'),
            fetchJSON('data/projects.json')
        ]);
        populateSection(profile, skills, projects);
        console.log('✅ Portfolio data loaded from JSON');
    } catch (err) {
        console.warn('⚠️ JSON load failed, using static HTML fallback');
    }
}
