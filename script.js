function welcomeMessage() {
    alert("Welcome to StudentMate!");
}

function openTool(tool) {

    if (tool === "resume") {
        window.open("https://www.canva.com/resumes/templates/", "_blank");
    }

    else if (tool === "projects") {
        window.open("https://github.com/topics/student-project", "_blank");
    }

    else if (tool === "placement") {
        window.open("https://www.indiabix.com/", "_blank");
    }

    else if (tool === "study") {
        window.open("https://www.khanacademy.org/", "_blank");
    }

    else if (tool === "calculator") {
    window.open("calculator.html", "_blank");
}
    }

    else if (tool === "internships") {
        window.open("https://internshala.com/internships", "_blank");
    }

}