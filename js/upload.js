import { db } from './firebase.js';
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const uploadForm = document.getElementById('uploadForm');

uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const projectData = {
        title: document.getElementById('title').value,
        tech: document.getElementById('tech').value,
        link: document.getElementById('link').value,
        description: document.getElementById('desc').value,
        timestamp: new Date()
    };

    try {
        await addDoc(collection(db, "projects"), projectData);
        alert("Project uploaded successfully!");
        window.location.href = "projects.html";
    } catch (error) {
        console.error("Error adding document: ", error);
    }
});