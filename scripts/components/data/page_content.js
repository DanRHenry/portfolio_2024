const serverURL = "http://127.0.0.1:2000"
import { games } from "./games.js";
import { apps } from "./apps.js";
export const page_content = {
  ["Games"]: games,
  ["Apps"]: apps,
//   ["Lunch Cards"]: [
//     {
//     name: "Kindergarten",
//     description: "",
//     image: {
//       URL: "",
//       altText: ""
//     },
//     run_function: async function () {
//       console.log(this)
//       console.log("running function....")
//       const URL = `${serverURL}/storage/getbygradekindergarten`
//       console.log(URL)
//       const res = await fetch(URL, {
//         method: "get",
//         mode: "cors",
//       })
//       console.log(res)
//     },
//     link: "",
//     width: 1000,
//     height: 800
//   },
//     {
//     name: "First Grade",
//     description: "",
//     image: {
//       URL: "",
//       altText: ""
//     },
//     run_function: async function () {
//       console.log(this)
//       console.log("running function....")
//       const URL = `${serverURL}/storage/getbygradefirst_grade`
//       console.log(URL)
//       const res = await fetch(URL, {
//         method: "get",
//         mode: "cors",
//       })
//       console.log(res)
//     },
//     link: "",
//     width: 1000,
//     height: 800
//   },
// ],
  ["About"]: [],
};

