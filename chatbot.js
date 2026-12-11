window.onload = function () {

const btn = document.getElementById("chatbotBtn");
const win = document.getElementById("chatbotWindow");

btn.addEventListener("click", () => {

    if (win.style.display === "block") {
        win.style.display = "none";
    } else {
        win.style.display = "block";
    }

});

};
