let page = 1;
let loading = false;

const loadPostLine = document.getElementById("loadPostLine");
const content = document.querySelector(".content");

const observer = new IntersectionObserver(async (entries) => {
    if (!entries[0].isIntersecting || loading) return;
    loading = true;

    try {
        const response = await fetch(`/posts/?page=${page + 1}`, {
            headers: { "X-Requested-With": "XMLHttpRequest" },
        });
        const data = await response.json();

        if (data.success) {
            page += 1; 
            loadPostLine.insertAdjacentHTML("beforebegin", data.html);


            observer.unobserve(loadPostLine);
            observer.observe(loadPostLine);
        } else {
            observer.disconnect(); 
        }
    } catch (err) {
        console.error("Failed to load posts:", err);
    } finally {
        loading = false;
    }
}, {
    root: content,       // see note below
    rootMargin: "200px",
});

if (loadPostLine) observer.observe(loadPostLine);