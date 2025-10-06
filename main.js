const apps_container = document.getElementById("apps-container")
fetch("config.json")
    .then(response => response.json())
    .then(data => {
        const Config = data;

        Config.apps.forEach(app => {
            const appDiv = document.createElement("div")
            appDiv.className = "app"

            if (app["img-src"]) {
                const img = document.createElement("img");
                img.src = app["img-src"];
                img.alt = app["title"];
                img.href = app["link"]
                appDiv.appendChild(img);
            }

            const link = document.createElement("a")
            link.href = app["link"]
            link.target = "WebFrame"
            link.textContent = app["title"];

            apps_container.appendChild(appDiv);
            appDiv.appendChild(link);
        })
    })
    .catch(error => console.error("Error loading JSON:", error));

document.addEventListener("click", function (e) {
    if (e.target.matches('a[target="WebFrame"]')) {
        document.getElementById("WebFrame").style.display = "block";
    }
});

function home() {
    document.getElementById("WebFrame").style.display = "none";
}

function hide() {
    document.getElementById("navbar").style.display = "none";
    document.getElementById("apps-container").style.height = "100%";
    document.getElementById("WebFrame").style.height = "100%";
}

function back() {
    home()
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        document.getElementById("navbar").style.display = "grid";
        document.getElementById("apps-container").style.height = "90%";
        document.getElementById("WebFrame").style.height = "90%";
    };
});
