
// Technology Stack

const technologies = [
    ["Scratch", "scratch"],
    ["Python", "python"],
    ["HTML5", "html5"],
    ["CSS3", "css3"],
    ["Bootstrap", "bootstrap"],
    ["JavaScript", "javascript"],
    ["jQuery", "jquery"],
    ["React", "react"],
    ["Node.js", "nodejs"],
    ["SQL", "azuresqldatabase"],
    ["Supabase", "supabase"],
    ["Cypress", "cypressio"],
    ["Git", "git"],
    ["GitHub", "github"],
    ["Sourcetree", "sourcetree"],
    ["Bitbucket", "bitbucket"],
    ["Figma", "figma"],
    ["Power Platform", null],
    ["VS Code", "vscode"],
    ["APIs", null]
];

const globe = document.getElementById("tech-globe");

let rotation = 0;
let speed = 0.008;
let tilt = 0.2;

const icons = technologies.map((technology, index) => {

    const [name, logo] = technology;

    const element = document.createElement("div");
    element.className = "tech-icon";

    function addSymbol() {
        const symbol = document.createElement("strong");
        symbol.className = "tech-symbol";
        symbol.textContent = name === "Power Platform"
            ? "PP"
            : name === "APIs" ? "API" : name.slice(0, 2);
        element.prepend(symbol);
    }

    if (logo) {
        const image = document.createElement("img");

        image.src =
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/"
            + logo + "/" + logo + "-original.svg";

        image.alt = name;

        if (logo === "github" || logo === "cypressio") {
            image.style.filter = "invert(1)";
        }

        image.onerror = function () {
            image.remove();
            addSymbol();
        };

        element.appendChild(image);
    } else {
        addSymbol();
    }

    const label = document.createElement("span");
    label.textContent = name;

    element.appendChild(label);
    globe.appendChild(element);

    const y = 1 - 2 * (index + 0.5) / technologies.length;
    const radius = Math.sqrt(1 - y * y);
    const angle = index * Math.PI * (3 - Math.sqrt(5));

    return {
        element: element,
        x: radius * Math.cos(angle),
        y: y,
        z: radius * Math.sin(angle)
    };
});

// Mouse Interaction

globe.addEventListener("pointermove", function (event) {

    const bounds = globe.getBoundingClientRect();

    speed = (event.clientX - bounds.left
        - bounds.width / 2) * 0.0001;

    tilt = (event.clientY - bounds.top
        - bounds.height / 2) * 0.003;
});

globe.addEventListener("pointerleave", function () {
    speed = 0.008;
    tilt = 0.2;
});

// Globe Animation

function animateGlobe() {

    rotation += speed;

    const radius = Math.min(
        globe.clientWidth * 0.35,
        globe.clientHeight * 0.36
    );

    icons.forEach(function (icon) {

        const x = icon.x * Math.cos(rotation)
            + icon.z * Math.sin(rotation);

        const depth = -icon.x * Math.sin(rotation)
            + icon.z * Math.cos(rotation);

        const y = icon.y * Math.cos(tilt)
            - depth * Math.sin(tilt);

        const z = icon.y * Math.sin(tilt)
            + depth * Math.cos(tilt);

        const scale = 0.75 + z * 0.35;

        icon.element.style.left =
            globe.clientWidth / 2 + x * radius + "px";

        icon.element.style.top =
            globe.clientHeight / 2 + y * radius + "px";

        icon.element.style.transform =
            "translate(-50%, -50%) scale(" + scale + ")";

        icon.element.style.opacity = 0.55 + z * 0.45;

        // icons at the back of the globe get blurry
        const blur = Math.max(0, -z) * 3;
        icon.element.style.filter = "blur(" + blur.toFixed(2) + "px)";

        icon.element.style.zIndex =
            Math.round((z + 1) * 100);
    });

    requestAnimationFrame(animateGlobe);
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    speed = 0;
}

animateGlobe();
