window.addEventListener("DOMContentLoaded", () => {

    let projectsBtn = document.getElementById("projects-dropdown-btn");

    projectsBtn.addEventListener("click", () => {
        let dropdown = document.getElementById("projects-dropdown");

        dropdown.classList.toggle("dropdown-closed");
        dropdown.classList.toggle("dropdown-opened");
    })
})