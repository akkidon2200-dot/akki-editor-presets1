const grid = document.getElementById("courseGrid");
const sideMenu = document.getElementById("sideMenu");
const menuBtn = document.getElementById("menuBtn");
const searchBtn = document.getElementById("searchBtn");

function mediaMarkup(course){
  if(course.mediaType === "video"){
    return `<video class="course-media" muted playsinline autoplay loop preload="metadata" poster="${course.poster || ''}">
      <source src="${course.media}" type="video/mp4">
    </video>`;
  }
  return `<img class="course-media" src="${course.media}" alt="${course.title}">`;
}

function renderCourses(){
  grid.innerHTML = "";
  COURSES.forEach((course) => {
    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `
      <a class="card-link" href="course.html?id=${encodeURIComponent(course.id)}">
        ${mediaMarkup(course)}
        <h3>${course.title}</h3>
        <p>₹${course.price} / Preset</p>
      </a>
    `;
    grid.appendChild(card);
  });
}

function setContact(){
  const contact = document.getElementById("contactEmail");
  if(!contact) return;
  contact.href = `mailto:${SITE_CONFIG.contactEmail}`;
  contact.textContent = `✉️ ${SITE_CONFIG.contactEmail}`;
}

menuBtn.addEventListener("click", () => sideMenu.classList.toggle("show"));

searchBtn.addEventListener("click", () => {
  const q = prompt("Preset search karo:");
  if(!q) return;
  const firstMatch = COURSES.find(c => c.title.toLowerCase().includes(q.toLowerCase()));
  if(firstMatch) window.location.href = `course.html?id=${encodeURIComponent(firstMatch.id)}`;
  else alert("Preset nahi mila.");
});

renderCourses();
setContact();
