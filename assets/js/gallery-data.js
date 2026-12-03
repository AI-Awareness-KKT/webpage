const schools = [
  {
    id: "school1",
    name: "Karaparamba Govt. Higher Secondary School, Kozhikode (Calicut)",
    date: "16/01/2025",
    folder: "assets/school1",
    images: 9
  },
  {
    id: "school2",
    name: "Govt. Higher Secondary School for Girls, Nadakkavu (Calicut)",
    date: "17/02/2025",
    folder: "assets/school2",
    images: 8
  },
  {
    id: "school3",
    name: "GD Matriculation Higher Secondary School, Coimbatore",
    date: "20/02/2025",
    folder: "assets/school3",
    images: 9
  },
  {
    id: "school4",
    name: "Kovai Vidhya Mandir, Coimbatore",
    date: "21/02/2025",
    folder: "assets/school4",
    images: 9
  },
  {
    id: "school5",
    name: "Thirumala Public School, Mysore",
    date: "11/09/2025",
    folder: "assets/school5",
    images: 9
  },
  {
    id: "school6",
    name: "Government High School Kumbarakoppalu, Mysore",
    date: "12/09/2025",
    folder: "assets/school6",
    images: 9
  },
  {
    id: "school7",
    name: "Govt Girls Higher Secondary School, Parangipettai, Cuddalore",
    date: "23/10/2025",
    folder: "assets/school7",
    images: 9
  },
  {
    id: "school8",
    name: "Govt Boys Higher Secondary School, Parangipettai, Cuddalore",
    date: "23/10/2025",
    folder: "assets/school8",
    images: 8
  },
  {
    id: "school9",
    name: "Kamaraj International School, Cuddalore",
    date: "24/10/2025",
    folder: "assets/school9",
    images: 9
  },
  {
    id: "school10",
    highlight: 3,
    name: "Stanes High School, Coimbatore",
    date: "07/08/2026",
    folder: "assets/School 10",
    files: [
      "IMG_6687.JPG",
      "IMG_6699.JPG",
      "IMG_6730.JPG",
      "IMG_6736.JPG",
      "IMG_6738.JPG",
      "IMG_6747.JPG",
      "IMG_6771.JPG",
      "IMG_6801.JPG",
      "IMG_6807.JPG"
    ]
  },
  {
    id: "school11",
    highlight: 3,
    name: "KV High School, Coimbatore",
    date: "07/08/2026",
    folder: "assets/School 11",
    files: [
      "IMG_6438.jpg",
      "IMG_6475.jpg",
      "IMG_6535.jpg",
      "IMG_6540.jpg",
      "IMG_6564.jpg",
      "IMG_6623.jpg",
      "IMG_6626.jpg",
      "IMG_6627.jpg",
      "IMG_6635.JPG"
    ]
  },
  {
    id: "school12",
    highlight: 3,
    name: "Manipal School, Mangaluru",
    date: "21/11/2026",
    folder: "assets/School 12",
    files: [
      "20261121_124233PMByGPSMapCamera.jpg",
      "IMG_7744.JPG",
      "IMG_7755.JPG",
      "IMG_7775.JPG",
      "IMG_7780.JPG",
      "IMG_7788.JPG",
      "IMG_7816.JPG",
      "IMG_7824.JPG",
      "IMG_7854.JPG"
    ]
  }
];

/* Image paths for a school: uses the "files" list when given,
   otherwise the numbered 1.jpg, 2.jpg ... pattern. */
function schoolImages(school){
  const names = school.files
    ? school.files
    : Array.from({length: school.images}, (_, i) => `${i + 1}.jpg`);
  return names.map(n => encodeURI(`${school.folder}/${n}`));
}
