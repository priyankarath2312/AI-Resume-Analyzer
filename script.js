function analyzeResume(){

    const fileInput =
    document.getElementById("resumeFile");

    const file =
    fileInput.files[0];

    if(!file){
        alert("Please upload a resume text file");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event){

        const text =
        event.target.result.toLowerCase();

        const skills = [
            "html",
            "css",
            "javascript",
            "java",
            "python",
            "react",
            "git",
            "github",
            "sql",
            "node"
        ];

        let foundSkills = [];
        let missingSkills = [];

        skills.forEach(skill => {

            if(text.includes(skill)){
                foundSkills.push(skill);
            }
            else{
                missingSkills.push(skill);
            }

        });

        let score =
        Math.round(
        (foundSkills.length /
        skills.length) * 100
        );

        document.getElementById(
            "result"
        ).innerHTML = `

        <h2>Resume Score: ${score}/100</h2>

        <h3>Skills Found</h3>

        <ul>
        ${foundSkills
        .map(skill =>
        `<li>${skill}</li>`)
        .join("")}
        </ul>

        <h3>Recommended Skills</h3>

        <ul>
        ${missingSkills
        .map(skill =>
        `<li>${skill}</li>`)
        .join("")}
        </ul>

        <h3>Suggestions</h3>

        <p>
        Add more technical skills,
        projects and certifications
        to improve your resume score.
        </p>
        `;
    };

    reader.readAsText(file);
}