import { openSideMenu } from "./openSideMenu.js";

export function closeSideMenu() {
  navToggleBtn.removeEventListener("click", closeSideMenu);
  navToggleBtn.addEventListener("click", openSideMenu);
  console.log("closing");
          document.getElementById("bar1").className = ""
        document.getElementById('bar2').className = ""
        document.getElementById("bar3").className = ""
                document.getElementById("mainContent").style.left = ""
        document.getElementById("navbar").className = "closed"

}
