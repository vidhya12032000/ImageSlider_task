let container = document.getElementById("Container");

let imgList = [1, 2, 3, 4];

let btns = document.querySelectorAll(".btn");
let index = 0;

btns.forEach((button) => {

    button.addEventListener("click", (e) => {

        e.preventDefault(); // important for <a> tags

        if (button.classList.contains("btn-left")) {

            index--;

            if (index < 0) {
                index = imgList.length - 1;
            }

        } else {

            index++;

            if (index >= imgList.length) {
                index = 0;
            }
        }

        container.style.backgroundImage =
            `url(./assets/${imgList[index]}.jpg)`;

    });

});