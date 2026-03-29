import { db } from './firebase.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

async function loadProjects() {
    const querySnapshot = await getDocs(collection(db, "projects"));
    const container = document.getElementById('projectContainer');
    
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        container.innerHTML += `
            <div class="glass-card">
                <img src="${data.imageUrl}" style="width:100%; border-radius:10px;">
                <h3>${data.title}</h3>
                <p>${data.description}</p>
                <div class="tags">${data.techStack}</div>
                <a href="${data.link}" class="btn-primary">View Project</a>
            </div>
        `;
    });
}
loadProjects();