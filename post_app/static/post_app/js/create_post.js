// Відкриття/Закриття форми
const postForm = document.querySelector('#createPostBG');
const createPostButton = document.querySelector('#createPostButton');
const closePostButton = document.querySelector('#closeCreatePostForm');

createPostButton.addEventListener('click', () => {
    postForm.classList.remove('hidden');
})

closePostButton.addEventListener('click', () => {
    postForm.classList.add('hidden');
})

postForm.addEventListener('click', (event) => {
    if (event.target == postForm) {
        postForm.classList.add('hidden');
    }
})

// Ввімкнення, створення тегів
const tagAddButton = document.getElementById("addTag")
const newTagContainer = document.getElementById("newTagContainer")
const tagsContainer = document.querySelector(".tags-container")
const acceptTag = document.getElementById("acceptTag")
const newTagInput = document.querySelector("#newTagInput")

// Один обробник для всіх тегів (і старих, і нових)
tagsContainer.addEventListener("click", (event) => {
    const tag = event.target.closest(".tag-element")
    if (!tag) return   // клік не по тегу (кнопки, поле нового тега)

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

document.addEventListener("DOMContentLoaded", () => {
    const createPostForm = document.querySelector('#createPostForm')

    sendingForm(createPostForm, (data) => {
        if (data.success) {
            window.location.reload()
        } else {
            console.log(data.errors)
        }
    })
})