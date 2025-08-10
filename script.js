
// ================ nav open/close handeler =================
const navIcon = document.getElementById('nav-toggler')
const nav = document.getElementsByTagName('nav')[0]

navIcon.addEventListener('click', function(){
    if(nav.style.display == 'none'){
        nav.style.display = 'block'
    }
    else{
        nav.style.display = 'none'
    }
})
window.addEventListener('resize', function(e){
    if(e.target.screen.width >= 1024 && nav.style.display == 'none'){
        nav.style.display = 'block'
    }
    else if(e.target.screen.width < 1024){
        nav.style.display = 'none'
    }
    else{
        return;
    }
})


// ================== frequnet ask open/close handeler==================

const chevrons = document.querySelectorAll("#frequent-ask-chevron")
const discription = document.querySelectorAll(".frequent-ask-discription")
let chevOpen = []
let chevOpenIndex = 0

chevrons.forEach(() => {
    chevOpen[chevOpenIndex] = false
    chevOpenIndex += 1
})

for (let index = 0; index < chevrons.length; index++) {
    const chevron = chevrons[index];
    chevron.addEventListener('click', function () {
        if (chevOpen[index] === false) {
            chevOpen[index] = true
            chevron.classList.add('rotate')
            discription[index].classList.remove('hideDiscription')
        } else {
            chevOpen[index] = false
            chevron.classList.remove('rotate')
            discription[index].classList.add('hideDiscription')
        }
    })
}

