function loadResume() {
    const data = JSON.parse(localStorage.getItem("resumeData"));

    if (!data) {
        document.getElementById("resume-content").innerHTML = "<p>No resume data found. Please go back and fill the form.</p>";
        return;
    }

    // Keep line breaks from textarea
    const certificateFormatted = (data.experience || "").replace(/\n/g, "<br>");
    const educationFormatted = (data.education || "").replace(/\n/g, "<br>");
    const projectsFormatted = (data.projects || "").replace(/\n/g, "<br>");
    const summaryFormatted = (data.summary || "").replace(/\n/g,"<br>");
    const IntenshipFormatted =(data.intenship|| "").replace(/\n/g,"<br>");

    document.getElementById("resume-content").innerHTML = `
    <div class="total-spacier">
        <div class="resume-header">
        <div style="padding-bottom:0px;">
            <h1>${data.name || "Your Name"}</h1>
            <p class="job-role">${data.jobrole || "job role"}</p>
        </div>
        <div class="contact-info">
            ${data.email || "example@example.com"}<br>
            ${data.phone || "0000000000"}<br>
            ${data.linkedin || "linkedin.com/in/yourprofile"}
        </div>
        </div>
        <h3>Summary:</h3>
        <p>${summaryFormatted || "Your summary details here."}</p>

        <h3>Skills:</h3>
        <p>${data.skills || "List of skills here."}</p>

        <h3>Projects:</h3>
        <p>${projectsFormatted || "Your projects here."}</p>

        <h3>Intenship:</h3>
        <p>${IntenshipFormatted || "Your Intenship here."}</p>

        <h3>Education:</h3>
        <p>${educationFormatted || "Your education details here."}</p>

        <h3>Certificate:</h3>
        <p>${certificateFormatted || "Your work experience here."}</p>

    </div>    
    `;
}


function downloadResume() {
    const element = document.getElementById("resume-content");

    const options = {
        margin: 0.5,
        filename: "my_resume.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: {
            scale: 1,
            useCORS: true,
            scrollY: 0
        },
        jsPDF: {
            unit: "in",
            format: "a4",
            orientation: "portrait",
            compress: true
        },
        pagebreak: { mode: ['css', 'legacy'] } // allow multiple pages
    };

    html2pdf().set(options).from(element).save();
}



window.onload = loadResume;

function backbutton() {
    window.location.href = "index.html";
}
