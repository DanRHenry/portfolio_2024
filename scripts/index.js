
import { populateMenu } from "./components/populateMenu.js";
// import { build_contact_me } from "./components/build_contact_me.js";
import {openSideMenu} from "./animation/openSideMenu.js";

const navBtns = document.getElementsByClassName("navBtns");
const navbar = document.getElementById("navbar");

const navToggleBtn = document.getElementById("navToggleBtn")
navToggleBtn?.addEventListener("click", openSideMenu) 



populateMenu();
