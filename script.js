let food = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        kcall: 500,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },

    freshBurger: {
        name: "GAMBURGER FRESH ",
        price: 20500,
        amount: 0,
        kcall: 650,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },

    freshCombo: {
        name: "FRESH COMBO  ",
        price: 31900,
        amount: 0,
        kcall: 700,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },


}

let timerExtra = document.querySelector(".header__timer-extra")

function TimerExtra() {
    setTimeout(() => {
        timerExtra.textContent++
        if (timerExtra.textContent == 100) {
            timerExtra.textContent = 0
        }

        TimerExtra()
    }, 1000);
}

TimerExtra()

let btn = [...document.querySelectorAll(".main__product-btn ")]

for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", () => {
        prapare(btn[i])

    })

}


function prapare(item) {
    let parent = item.closest(".main__product")
    let parentId = parent.getAttribute("id")
    let num = parent.querySelector(".main__product-num")
    let price = parent.querySelector(".main__product-price span")
    let kcall = parent.querySelector(".main__product-kcall span")
    let sym = item.getAttribute("data-symbol")
    let count = food[parentId].amount



    if (sym == "+") {
        count++
    } else if (sym == "-" && count > 0) {
        count--
    }


    food[parentId].amount = count
    num.textContent = count

    price.textContent = food[parentId].calcSum
    kcall.textContent = food[parentId].calcKcall



}

let receipt = document.querySelector(".receipt")
let receiptWindow = receipt.querySelector(".receipt__window")
let receiptWindowOut = receipt.querySelector(".receipt__window-out")
let receiptWindowBtn = receipt.querySelector(".receipt__window-btn")
let addCart = document.querySelector(".addCart")


addCart.addEventListener("click", () => {
    receipt.style.display = "block"
    setTimeout(() => {
        receipt.style.opacity = 1
    }, 100);


    let menu = "You Cart <br>"
    let totalPrice = 0
    let totalKcall = 0

    for (const key in food) {

        if (food[key].amount) {
            menu = menu + `<br> ${food[key].name} ${food[key].amount}X ${food[key].calcSum}sum ${food[key].calcKcall}calories`

        }

        totalPrice = totalPrice + food[key].calcSum
        totalKcall = totalKcall + food[key].calcKcall
        receiptWindowOut.innerHTML = `${menu} <br><br> TotalPrice: ${totalPrice}sum <br> TotalKcall: ${totalKcall}`

    }
})

receipt.addEventListener("click", (e) => {
    if (e.target == e.currentTarget) {
        receipt.style.display = "none"
        setTimeout(() => {
            receipt.style.opacity = 0
        }, 100);
    }



})


receiptWindowBtn.addEventListener("click", () => {
    location = "https://payme.uz/home/main"
})


let view = document.querySelector(".view")
let btnClose = document.querySelector('.view__close')
let imgburger = document.querySelector(".imgburger")
let mainProductInfo = document.querySelectorAll(".main__product-info")
let mainProductImg = document.querySelectorAll(".main__product-img")

mainProductInfo.forEach((product, i) => {
    product.addEventListener("click", () => {
        view.classList.add("active")
        imgburger.removeAttribute("src")
        imgburger.setAttribute("src",  mainProductImg[i].getAttribute("src"))
    })
});

btnClose.addEventListener("click", () => {
    view.classList.remove("active")
})

view.addEventListener("click", (e) => {
    if (e.target == e.currentTarget) {
         view.classList.remove("active")
    }
})