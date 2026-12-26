
const articles = {
    "atlas-s3": {
        file: "articles/atlas-s3.md",
        title: "Atlas-S3: Designing a Compact ESP32-S3 Development Board",
        category: "Field Note",
        date: "Coming soon",
        description: "Notes from designing a compact ESP32-S3 development board, from schematic capture to PCB layout.",
        tags: ["ESP32-S3", "PCB Design", "KiCad"],
        cover: ""
    },

    "transmission-lines": {
        file: "articles/transmission-lines.md",
        title: "Understanding Transmission Lines",
        category: "Technical Article",
        date: "Coming soon",
        description: "An exploration of transmission-line behaviour, propagation, reflections and signal integrity.",
        tags: ["Signal Integrity", "RF", "Transmission Lines"],
        cover: ""
    },

    "sdr-experiments": {
        file: "articles/sdr-experiments.md",
        title: "Exploring the Radio Spectrum with SDR",
        category: "Technical Article",
        date: "Coming soon",
        description: "Experiments and observations from exploring software-defined radio and digital signal processing.",
        tags: ["SDR", "GNU Radio", "RF"],
        cover: ""
    }
};

async function loadArticle() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("post");
    const article = articles[slug];

    const contentElement = document.getElementById("article-content");

    if (!article) {
        showArticleError("This article could not be found.");
        return;
    }

    document.title = `${article.title} | Omkar Kunkolienker`;

    document.getElementById("article-title").textContent = article.title;
    document.getElementById("article-category").textContent = article.category;
    document.getElementById("article-date").textContent = article.date;
    document.getElementById("article-description").textContent = article.description;

    const tagsElement = document.getElementById("article-tags");

    article.tags.forEach(tag => {
        const tagElement = document.createElement("span");
        tagElement.textContent = tag;
        tagsElement.appendChild(tagElement);
    });

    if (article.cover) {
        const cover = document.getElementById("article-cover");
        const image = document.getElementById("article-cover-image");

        image.src = article.cover;
        image.alt = article.title;
        cover.hidden = false;
    }

    try {
        const response = await fetch(article.file);

        if (!response.ok) {
            throw new Error("Article file could not be loaded.");
        }

        const markdown = await response.text();

        if (!window.marked || !window.DOMPurify) {
            throw new Error("The article renderer could not be loaded.");
        }


// Protect LaTeX before Markdown parsing
const mathExpressions = [];

const protectedMarkdown = markdown.replace(
    /\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\]/g,
    (match) => {
        const index = mathExpressions.length;
        mathExpressions.push(match);
        return `MATHPLACEHOLDER${index}TOKEN`;
    }
);

// Convert Markdown into HTML and sanitize it
let renderedHTML = marked.parse(protectedMarkdown);
renderedHTML = DOMPurify.sanitize(renderedHTML);

// Restore the equations after sanitization
mathExpressions.forEach((expression, index) => {
    let math = expression;

    // Convert all supported delimiters to MathJax delimiters
    if (math.startsWith("$$")) {
        math = `\\[${math.slice(2, -2)}\\]`;
    } else if (math.startsWith("$")) {
        math = `\\(${math.slice(1, -1)}\\)`;
    }

    // Escape HTML characters inside the equation
    const escapedMath = math
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    renderedHTML = renderedHTML.replace(
        `MATHPLACEHOLDER${index}TOKEN`,
        escapedMath
    );
});

contentElement.innerHTML = renderedHTML;

// Typeset equations
if (window.MathJax) {
    await MathJax.startup.promise;
    await MathJax.typesetPromise([contentElement]);
}

        const wordCount = markdown.trim().split(/\s+/).length;
        const readingTime = Math.max(1, Math.ceil(wordCount / 200));

        document.getElementById("article-read-time").textContent =
            `${readingTime} min read`;

    } catch (error) {
        console.error(error);
        showArticleError(
            "We couldn't load this article. Please try again later."
        );
    }
}

function showArticleError(message) {
    const contentElement = document.getElementById("article-content");

    contentElement.innerHTML = "";

    const errorElement = document.createElement("div");
    errorElement.className = "article-error";
    errorElement.textContent = message;

    contentElement.appendChild(errorElement);
}

document.addEventListener("DOMContentLoaded", loadArticle);
