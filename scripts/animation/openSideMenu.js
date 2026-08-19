import { closeSideMenu } from "./closeSideMenu.js"

export function openSideMenu() {
        navToggleBtn.removeEventListener("click", openSideMenu)
        navToggleBtn.addEventListener('click', closeSideMenu)
        console.log("opening")

        document.getElementById("bar1").className = "openBurgerBtn1"
        document.getElementById('bar2').className = "openBurgerBtn2"
        document.getElementById("bar3").className = "openBurgerBtn3"
        document.getElementById("mainContent").style.left = "3em"
        document.getElementById("navbar").className = "open"
    }


        /* 
.change .bar1 {
  transform: translate(0, 11px) rotate(-45deg);
}

.change .bar2 {opacity: 0;}

.change .bar3 {
  transform: translate(0, -11px) rotate(45deg);
}

 */