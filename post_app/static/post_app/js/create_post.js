// Відкриття/Закриття форми
const postForm = document.querySelector('#createPostBG');
const createPostButton = document.querySelector('#createPostButton');
const closePostButton = document.querySelector('#closeCreatePostForm');
const postsInputs = document.querySelectorAll(".PostsInputs")
const textreaPosts = document.querySelector("#textareaOfPosts")

createPostButton.addEventListener('click', () => {
    postForm.classList.remove('hidden');
})

closePostButton.addEventListener('click', () => {
    postForm.classList.add('hidden');
    postsInputs.forEach((el)=>{
        el.value = "";
    })
    textreaPosts.value = "";
})

postForm.addEventListener('click', (event) => {
    if (event.target == postForm) {
        postForm.classList.add('hidden');
    }
})


const tagAddButton = document.getElementById("addTag")
const newTagContainer = document.getElementById("newTagContainer")
const tagsContainer = document.querySelector(".tags-container")
const acceptTag = document.getElementById("acceptTag")
const newTagInput = document.querySelector("#newTagInput")


tagsContainer.addEventListener("click", (event) => {
    const tag = event.target.closest(".tag-element")
    if (!tag) return  

    const checkbox = tag.querySelector("input")
    checkbox.checked = !checkbox.checked
    tag.classList.toggle("active-tag", checkbox.checked)
})

tagAddButton.addEventListener("click", () => {
    tagAddButton.classList.add("hidden")
    newTagContainer.classList.remove("hidden")
})

acceptTag.addEventListener("click", () => {
    const name = newTagInput.value.trim()

    if (name !== "") {
        const newTag = document.createElement("div")
        newTag.classList.add("tag-element", "active-tag")

        const checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.classList.add("hidden")
        checkbox.name = "new_tags"
        checkbox.value = name
        checkbox.checked = true

        const text = document.createElement("p")
        text.textContent = name

        newTag.append(checkbox, text)
        tagsContainer.insertBefore(newTag, newTagContainer)
        newTagInput.value = ""
    }

    newTagContainer.classList.add("hidden")
    tagAddButton.classList.remove("hidden")
})

// Посилання

const addLink = document.getElementById("addLink")
const removeLink = document.getElementById("removeLink")

addLink.addEventListener("click", () => {
    removeLink.classList.remove("hidden")
    const newLink = document.createElement("input")
    newLink.type = "url"
    newLink.name = "links"
    newLink.placeholder = "Введіть посилання"
    newLink.id = "urlInput"

    document.querySelector(".links-container").insertBefore(newLink, addLink)
})

removeLink.addEventListener("click", () => {
    const links = document.querySelectorAll(".links-container input")
    if (links.length <= 2) {
        removeLink.classList.add("hidden")
    }
    links[links.length - 1].remove()
})

// Відправка форми

document.addEventListener("DOMContentLoaded", ()=>{
    const createPostForm = document.querySelector('#createPostForm')
    
    sendingForm(createPostForm, (data) => {
        console.log(data);
        
        if (data.success) {
            window.location.reload()
        } else {
            console.log(data.errors)
        }
    })
})
const imageInput = document.querySelector("#ImageInput")
const imageButton = document.querySelector("#addImage")
const imageContainer = document.querySelector(".image-container")

let listFiles = new DataTransfer()
imageButton.addEventListener("click", ()=>{
    imageInput.click()
})

imageInput.addEventListener("change", ()=>{
    for (const file of imageInput.files){
        listFiles.items.add(file)
    }
    imageInput.files = listFiles.files
    displayImages()
})

function displayImages(){
    imageContainer.innerHTML = "";
    Array.from(listFiles.files).forEach((file, index)=>{
        const container = document.createElement("div")
        container.classList.add("image")

        const image = document.createElement("img")
        image.src = URL.createObjectURL(file)
        image.classList.add('image')

        const deleteBtn = document.createElement("button")
        deleteBtn.type = "button"
        deleteBtn.classList.add('delete_button')
        deleteBtn.innerHTML = '<img src="/static/user_app/media/img/Property 1=trash.svg" alt="Delete" styles=""  width: 3vw aspect-ratio: 1 /1>'
        deleteBtn.addEventListener("click", ()=>{
            listFiles.items.remove(index)
            imageInput.files = listFiles.files
            displayImages() 
        })

        closePostButton.addEventListener('click', () => {
            image.remove();
            deleteBtn.remove();
            imageContainer.remove();
        });


        container.appendChild(image)
        container.appendChild(deleteBtn)
        imageContainer.appendChild(container)
    })
}