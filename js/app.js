let menuToggle = document.querySelector("#menu-bar-btn");
let menu = document.querySelector(".menu_section");
let menuBars = document.querySelector(".menu-bars")
// console.log(menu)
// console.log(menuBars.innerHTML)

menuToggle.addEventListener(
    "click",
    () => {
        menu.classList.toggle("open")
        for (let data of menu.classList) {
            if (data == "open") {
                menuBars.innerHTML = `<i class="fa-solid fa-bars-staggered"></i>`
            } else {
                menuBars.innerHTML = `<i class="fa-solid fa-bars"></i>`
            }
        }
    }
)