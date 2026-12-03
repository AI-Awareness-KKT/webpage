const randomGallery = document.getElementById("randomGallery");
const schoolTable = document.getElementById("schoolTable");

/* ---- RANDOM IMAGES (LEFT) ---- */
const HIGHLIGHT_COUNT = 20;

function shuffle(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Schools with a "highlight" number always get that many photos in the highlights;
// the remaining slots are filled with random photos from all schools.
let featured = [];
let others = [];

schools.forEach(school => {
  const imgs = shuffle(schoolImages(school).map(src => ({ src: src, school: school.id })));
  const n = school.highlight || 0;
  featured = featured.concat(imgs.slice(0, n));
  others = others.concat(imgs.slice(n));
});

const allImages = shuffle(
  featured.concat(shuffle(others).slice(0, Math.max(0, HIGHLIGHT_COUNT - featured.length)))
);

allImages.forEach(img => {
  const div = document.createElement("div");
  div.className = "gallery-item";
  div.innerHTML = `<img src="${img.src}" loading="lazy" />`;
  if(randomGallery) randomGallery.appendChild(div);
});

/* ---- SCHOOL TABLE (RIGHT) ---- */
schools.forEach(school => {
  const row = document.createElement("tr");
  row.innerHTML = `<td>${school.name}</td>`;
  row.onclick = () => {
    window.location.href = `school.html?id=${school.id}`;
  };
  if(schoolTable) schoolTable.appendChild(row);
});
