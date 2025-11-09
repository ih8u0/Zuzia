const kotDOM = document.getElementById("kot")
const scoreDOM = document.getElementById("score")
const kotCzapkaDOM = document.getElementById("czapka")
const kotOksyDOM = document.getElementById("okulary")
const napisyDOM = document.getElementById("napisy")
const tiktokDOM = document.getElementById("tiktok")
const mrFishDOM = document.getElementById("rybka")
const rybkaDOM = document.getElementById("mrFish")
const ostatniDOM = document.getElementById("ostatni")
const koniecDOM = document.getElementById("koniec")

let score = 0

let kot = {
    czapka: false,
    okularki: false,
    tiktok: false,
    rybka: false,
}

// const addKotki = (x) => {
//     score += x;
//     wypiszKotki(score)
//     console.log(`dodano ${x} kotków`)
// }

const wypiszKotki = (x) => {
        if(x > 1 && x < 5) {
       scoreDOM.innerText = `Masz ${x} kotki` 
    } else if (x == 1) {
        scoreDOM.innerText = `Masz ${x} kotka`
    } else {
        scoreDOM.innerText = `Masz ${x} kotkuf`
    }
}

const meowCreate = () => {
//  OD TEGO
    const meow = document.createElement("div")
    meow.classList.add("meow")
    meow.style.setProperty("--start-position-left", `${Math.floor(Math.random() * 85)}%`)
    kotDOM.appendChild(meow)
//  DO TEGO
}

kotDOM.addEventListener("click", () => {
    if (kot.czapka) {
        score += 4
    }
    if (kot.okularki) {
        score += 5
    }
    if (kot.rybka) {
        score += 10
    }
    if (kot.tiktok) {
        score += 20
    }
    score++
    wypiszKotki(score)
    meowCreate()
})

kotCzapkaDOM.addEventListener("click", () => {
    if (score >= 350) {
        if (!kot.okularki) {
            kotDOM.style.background = "url('kotekczapka.png')"
            kotDOM.style.backgroundSize = "cover"
            kotDOM.style.backgroundPosition = "center"
        } else {
            kotDOM.style.background = "url('kotekoksyiczapka.png')"
            kotDOM.style.backgroundSize = "cover"
            kotDOM.style.backgroundPosition = "center"
            // LVL UP
            tiktokDOM.style.display = "block"
            mrFishDOM.style.display = "block"
            napisyDOM.innerText = "Kotek ma kozackie ubranka! Do szczęścia brakuje mu jeszcze rybki i tiktoka c:"
        }
        kot.czapka = true
        score -= 350;
        wypiszKotki(score)
        kotCzapkaDOM.style.display = "none"
    }
})

kotOksyDOM.addEventListener("click", () => {
    if (score >= 350) {
        if (!kot.czapka) {
            kotDOM.style.background = "url('kotekoksy.png')"
            kotDOM.style.backgroundSize = "cover"
            kotDOM.style.backgroundPosition = "center"
        } else {
            kotDOM.style.background = "url('kotekoksyiczapka.png')"
            kotDOM.style.backgroundSize = "cover"
            kotDOM.style.backgroundPosition = "center"
            // LVL UP
            tiktokDOM.style.display = "block"
            mrFishDOM.style.display = "block"
            napisyDOM.innerText = "Kotek ma kozackie ubranka! Do szczęścia brakuje mu jeszcze rybki i tiktoka c:"
        }
        kot.okularki = true
        score -= 350;
        wypiszKotki(score)
        kotOksyDOM.style.display = "none"
    }
})

tiktokDOM.addEventListener("click", () => {
    if (score >= 5018) {
        window.open('https://vm.tiktok.com/ZNdwM1NLp/', '_blank').focus();
        kot.tiktok = true
        score -= 5018
        tiktokDOM.style.display = "none"
        if (kot.rybka) {
            ostatniDOM.style.display = "block";
            napisyDOM.innerText = "???"
        }
    }
})

mrFishDOM.addEventListener("click", () => {
    if (score >= 2332) {
        rybkaDOM.style.display = "block";
        kot.rybka = true
        score -= 2332
        mrFishDOM.style.display = "none"
        if (kot.tiktok) {
            ostatniDOM.style.display = "block";
            napisyDOM.innerText = "???"
        }
    }
})

ostatniDOM.addEventListener("click", () => {
    if (score >= 10000) {
        kotDOM.style.display = "none"
        scoreDOM.style.display = "none"
        napisyDOM.style.display = "none"
        mrFishDOM.style.display = "none"
        ostatniDOM.style.display = "none"
        
        koniecDOM.style.display = "block"
    }
})