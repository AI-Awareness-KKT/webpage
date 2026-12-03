const params = new URLSearchParams(window.location.search);
const schoolId = params.get("id");

const school = schools.find(s => s.id === schoolId);

if(!school){
  document.body.innerHTML = "<h2>School not found</h2>";
  throw new Error("Invalid school ID");
}

document.getElementById("schoolTitle").textContent =
  `SCHOOL – ${school.name}`;

document.getElementById("schoolDate").textContent =
  `Date: ${school.date}`;

const gallery = document.getElementById("schoolGallery");

schoolImages(school).forEach(src => {
  const div = document.createElement("div");
  div.className = "gallery-item";
  div.innerHTML = `<img src="${src}" loading="lazy">`;
  gallery.appendChild(div);
});
