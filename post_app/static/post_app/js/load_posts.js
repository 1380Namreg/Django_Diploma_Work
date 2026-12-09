let page = 1;
const loadPostLine = document.getElementById("loadPostLine");
if (loadPostLine) observer.observe(loadPostLine);
const content = document.querySelector(".content");
const postList = document.getElementById("postList")

const observer = new IntersectionObserver(async (entries)=>{
    if (entries[0].isIntersecting){
        page += 1
        const response = await fetch(`/posts/?page=${page}`, {
            headers: {"X-Requested-With": "XMLHttpRequest"},
        })
        const data = await response.json()
        if (data.success){
            loadPostLine.insertAdjacentHTML('beforebegin', data.html)
        }else{
            observer.disconnect()
        }
    }
}, {
    root: content,
    rootMargin: '200px'
})


