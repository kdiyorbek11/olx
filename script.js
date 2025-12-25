document.addEventListener("DOMContentLoaded", () => {

    let btn1 = document.querySelector(".btn1")
    let btn2 = document.querySelector(".btn2")
    let btn3 = document.querySelector(".btn3")
    let btn4 = document.querySelector(".btn4")
    let btn5 = document.querySelector(".btn5")
    let btn6 = document.querySelector(".btn6")
    let btn7 = document.querySelector(".btn7")
    let btn8 = document.querySelector(".btn8")
    let btn9 = document.querySelector(".btn9")
    let btn10 = document.querySelector(".btn10")
    let akb = document.createElement("div")



    let bolalar = document.querySelector(".bolalar")
    let mulk = document.querySelector(".mulk")
    let transport = document.querySelector(".transport")
    let ish = document.querySelector(".ish")
    let hayvonlar = document.querySelector(".hayvonlar")
    let uyvabog = document.querySelector(".uyvabog")
    let elektrjihoz = document.querySelector(".elektrjihoz")
    let hizmatlar = document.querySelector(".hizmatlar")
    let modastil = document.querySelector(".modastil")
    let xobbi = document.querySelector(".xobbi")

    let divlar = [
        bolalar,
        mulk,
        transport,
        ish,
        hayvonlar,
        uyvabog,
        elektrjihoz,
        hizmatlar,
        modastil,
        xobbi
    ]

    function hideAll() {
        divlar.forEach(divlar => {
            divlar.style.display = "none"
        })
    }
    btn1.addEventListener("click", () => {
        hideAll()
        bolalar.style.display = "flex"
    })

    btn2.addEventListener("click", () => {
        hideAll()
        mulk.style.display = "flex"
    })

    btn3.addEventListener("click", () => {
        hideAll()
        transport.style.display = "flex"
    })

    btn4.addEventListener("click", () => {
        hideAll()
        ish.style.display = "flex"
    })

    btn5.addEventListener("click", () => {
        hideAll()
        hayvonlar.style.display = "flex"
    })

    btn6.addEventListener("click", () => {
        hideAll()
        uyvabog.style.display = "flex"
    })

    btn7.addEventListener("click", () => {
        hideAll()
        elektrjihoz.style.display = "flex"
    })

    btn8.addEventListener("click", () => {
        hideAll()
        hizmatlar.style.display = "flex"
    })

    btn9.addEventListener("click", () => {
        hideAll()
        modastil.style.display = "flex"
    })

    btn10.addEventListener("click", () => {
        hideAll()
        xobbi.style.display = "flex"
    })


})