const API_URL = "http://localhost:5000/api";
document.addEventListener('DOMContentLoaded', async ()=>{
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const res = await fetch(`${API_URL}/courses`);
  const list = await res.json();
  const course = id ? list.find(c=>c._id===id) : list[0];
  const div = document.getElementById('course-details');
  if(!course){ div.innerHTML='<p>Course not found.</p>'; return; }
  div.innerHTML = `<div class='course-details'><h1>${course.title}</h1><p>${course.description||''}</p>${course.content||''}</div>`;
});
