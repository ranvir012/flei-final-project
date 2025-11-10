const API_URL = "http://localhost:5000/api";

function getUser(){ try{ return JSON.parse(localStorage.getItem('user')); }catch(e){return null;} }

async function loadCourses(){
  const res = await fetch(`${API_URL}/courses`);
  const courses = await res.json();
  const container = document.getElementById('course-list');
  container.innerHTML = '';
  if(!courses || courses.length===0){ container.innerHTML = '<p>No courses yet.</p>'; return; }
  courses.forEach(c=>{
    const src = extractVideoSrc(c.content);
    const preview = src ? `<video controls width="100%"><source src="${src}" type="video/mp4"></video>` : `<p>${c.description || ''}</p>`;
    container.innerHTML += `<div class="course-item"><h3>${c.title}</h3>${preview}<p>${c.description||''}</p></div>`;
  });
}

function extractVideoSrc(html){
  if(!html) return '';
  const m = html.match(/src="([^"]+)"/);
  return m ? m[1] : '';
}

function setupTeacherTools(){
  const user = getUser();
  const tools = document.getElementById('teacher-tools');
  if(!tools) return;
  if(user?.role === 'teacher'){ tools.classList.remove('hidden'); document.getElementById('addCourseBtn').addEventListener('click', addCourse); }
  else tools.classList.add('hidden');
}

async function addCourse(){
  const user = getUser();
  const msg = document.getElementById('courseMsg');
  const title = document.getElementById('c_title').value.trim();
  const description = document.getElementById('c_desc').value.trim();
  const content = document.getElementById('c_content').value.trim();
  const fileInput = document.getElementById('c_file');
  if(!title || !description){ msg.innerText='Please fill required fields'; msg.style.color='red'; return; }
  msg.innerText='Uploading...'; msg.style.color='black';
  let videoPath = '';
  if(fileInput && fileInput.files.length>0){
    const fd = new FormData();
    fd.append('video', fileInput.files[0]);
    const upl = await fetch(`${API_URL.replace('/api','')}/api/upload`, { method: 'POST', body: fd });
    const data = await upl.json();
    if(!upl.ok){ msg.innerText = data.message || 'Upload failed'; msg.style.color='red'; return; }
    videoPath = `http://localhost:5000${data.filePath}`;
  }
  let finalContent = content;
  if(videoPath) finalContent += `<br><video controls width="100%" src="${videoPath}"></video>`;
  const res = await fetch(`${API_URL}/courses`, {
    method: 'POST',
    headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${user?.token || ''}` },
    body: JSON.stringify({ title, description, content: finalContent })
  });
  const r = await res.json();
  if(res.ok){ msg.style.color='green'; msg.innerText='Course added'; document.getElementById('c_title').value=''; document.getElementById('c_desc').value=''; document.getElementById('c_content').value=''; document.getElementById('c_file').value=''; loadCourses(); }
  else { msg.style.color='red'; msg.innerText = r.message || 'Failed'; }
}

document.addEventListener('DOMContentLoaded', ()=>{
  const user = getUser();
  const path = window.location.pathname;
  if(!user && !path.endsWith('login.html') && !path.endsWith('signup.html')){ location.href='login.html'; return; }
  const nav = document.getElementById('nav-links');
  if(nav){
    if(user){ nav.innerHTML = `<a href='index.html'>Home</a> <a href='#' id='logoutLink'>Logout</a>`; document.getElementById('logoutLink').addEventListener('click', ()=>{ localStorage.removeItem('user'); location.href='login.html'; }) }
    else nav.innerHTML = `<a href='login.html'>Login</a> <a href='signup.html'>Sign up</a>`;
  }
  loadCourses();
  setupTeacherTools();
});
