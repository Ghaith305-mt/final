fetch("get_user.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");

        let fullName = xml.getElementsByTagName("name")[0].textContent;
        let parts = fullName.split(" ");
        document.getElementById("first-name").textContent = parts[0];
        document.getElementById("last-name").textContent = parts.slice(1).join(" ");
        document.getElementById("nav-name").textContent = "G.AM";
        document.getElementById("role").textContent = xml.getElementsByTagName("role")[0].textContent;
        document.getElementById("summary").textContent = xml.getElementsByTagName("summary")[0].textContent;
        document.getElementById("gpa").textContent = xml.getElementsByTagName("gpa")[0].textContent;
        document.getElementById("about-text").textContent = xml.getElementsByTagName("summary")[0].textContent;
        document.getElementById("university").textContent = xml.getElementsByTagName("university")[0].textContent;
        document.getElementById("email").textContent = xml.getElementsByTagName("email")[0].textContent;
        document.getElementById("phone").textContent = xml.getElementsByTagName("phone")[0].textContent;
        document.getElementById("location").textContent = xml.getElementsByTagName("location")[0].textContent;
    });

fetch("get_skills.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");
        let skills = xml.getElementsByTagName("skill");
        let techDiv = document.getElementById("technical-skills");
        let softDiv = document.getElementById("soft-skills");

        for (let i = 0; i < skills.length; i++) {
            let name = skills[i].getElementsByTagName("name")[0].textContent;
            let category = skills[i].getElementsByTagName("category")[0].textContent;
            let span = document.createElement("span");
            span.className = "skill";
            span.textContent = name;
            if (category === "technical") {
                techDiv.appendChild(span);
            } else {
                softDiv.appendChild(span);
            }
        }
    });

fetch("get_projects.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");
        let projects = xml.getElementsByTagName("project");
        let div = document.getElementById("projects-list");

        for (let i = 0; i < projects.length; i++) {
            let title = projects[i].getElementsByTagName("title")[0].textContent;
            let desc = projects[i].getElementsByTagName("description")[0].textContent;
            let card = document.createElement("div");
            card.className = "card";
            card.innerHTML = "<h3>" + title + "</h3><p>" + desc + "</p>";
            div.appendChild(card);
        }
    });

fetch("get_certificates.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");
        let certs = xml.getElementsByTagName("certificate");
        let ul = document.getElementById("cert-list");

        for (let i = 0; i < certs.length; i++) {
            let title = certs[i].getElementsByTagName("title")[0].textContent;
            let li = document.createElement("li");
            li.textContent = title;
            ul.appendChild(li);
        }
    });

function toggleDark() {
    document.body.classList.toggle("dark");
    let btn = document.getElementById("toggle-btn");
    if (document.body.classList.contains("dark")) {
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }
}

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent!");
    this.reset();
});
