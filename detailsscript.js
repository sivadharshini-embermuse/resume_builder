function saveDetails() {
    const resumeData = {
        name: document.getElementById("name").value,
        jobrole:document.getElementById("jobrole").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        linkedin: document.getElementById("linkedin").value,
        summary:document.getElementById("summary").value,
        intenship:document.getElementById("intenship").value,
        education: document.getElementById("education").value,
        skills: document.getElementById("skills").value,
        experience: document.getElementById("certificate").value,
        projects: document.getElementById("projects").value
    };

    // Save to local storage
    localStorage.setItem("resumeData", JSON.stringify(resumeData));

    // Redirect to preview page
    window.location.href = "preview.html";
}
