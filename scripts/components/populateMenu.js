
import { build_contact_me } from "./build_contact_me.js"
import { page_content } from "./data/page_content.js";
import { getImageURL } from "./fetches/getImageURL.js";
// import {build_contact_me}
const serverURL = `http://127.0.0.1:2000`;
export function populateMenu() {

const contact = document.createElement("contact")
contact.id = "contact"
contact.innerText = "Contact Me"
document.getElementById("navbar")?.append(contact);

contact.addEventListener("click", () =>{
    if (!document.getElementById('contactMeContent')){
        build_contact_me()
    } else {
        document.getElementById("contactMeContent").remove()
    }})

  for (let key of Object.keys(page_content)) {
    let categories = page_content[key];
    const category = document.createElement("div");
    const id = key.replaceAll(" ", "");
    category.id = id;
    category.innerText = key;
    category.className = "categories";
    category.classList.add("closed");
    category.style.height = "1.2rem";
    category.addEventListener("click", (e) => {
      if (e.target === category) {
        if (category.classList.contains("closed")) {
          document.getElementById("subcategoryWindow")?.remove();
          document.getElementById("contactMeContent")?.remove();
          category.style.height = `${category.scrollHeight}px`;
          category.classList.add("open");
          category.classList.remove("closed");
        } else {
          category.style.height = "1.2rem";
          category.classList.add("closed");
          category.classList.remove("open");
        }
        const children = category.childNodes;
        for (let child of children) {
          if (child.className === "open_sub_item") {
            child.className = "closed_sub_item";
          } else {
            child.className = "open_sub_item";
          }
        }
      }
    });

    document.getElementById("navbar")?.append(category);
    for (let i = 0; i < categories.length; i++) {
      const item = document.createElement("div");
      item.innerText = categories[i].name;
      category.append(item);
      item.classList.add("closed");

      item.addEventListener("click", () =>
        handleMenuSubitemClick(categories[i]),
      );
    }
  }

  async function handleMenuSubitemClick(categories) {
    document.getElementById("subcategoryWindow")?.remove();
    document.getElementById("contactMeContent")?.remove()
    console.log("click");
    const window = document.createElement("div");
    window.id = "subcategoryWindow";

    document.getElementById("mainContent").append(window);

    // const pictureGroups = {
    //   Kindergarten: "kindergarten",
    //   "First Grade": "first_grade",
    //   "Second Grade": "second_grade",
    //   "Third Grade": "third_grade",
    //   "Fourth Grade": "fourth_grade",
    //   "Fifth Grade": "fifth_grade",
    //   "Sixth Grade": "sixth_grade",
    //   "Seventh Grade": "seventh_grade",
    //   "Eighth Grade": "eighth_grade",
    //   "Ninth Grade": "ninth_grade",
    //   "Tenth Grade": "tenth_grade",
    //   "Eleventh Grade": "eleventh_grade",
    //   "Twelvth Grade": "twelvth_grade"
    // };

    // console.log(categories.name in pictureGroups);

    // if ((!categories.name) in pictureGroups) {
    //         console.log(categories.name)

    const description = document.createElement("div");
    description.innerText = categories.description;

    const image = document.createElement("img");
    image.src = categories.image.URL;
    image.alt = categories.image.altText;

    const link = document.createElement("a");
    link.href = categories.link;
    link.innerText = `Open ${categories.name}`;

    window.append(description, link, image);
    // } else {
    //         console.log(categories.name)
    //         console.log(categories)
    //   try {
    //     const URL = `${serverURL}/storage/getbygrade${pictureGroups[categories.name]}`;
    //     console.log(URL);

    //     const res = await fetch(URL, {
    //       method: "GET",
    //       mode: "cors",
    //     });
    //     const photoListings = await res.json()
    //     const photos = JSON.parse(photoListings.imagesList)
    //     // console.log(JSON.parse(photoListings.imagesList));
    //     const mainContent = document.getElementById("mainContent")
    //     const drawingsContainer = document.createElement("div")
    //     drawingsContainer.id = "drawingsContainer"
    //     document.getElementById("drawingsContainer")?.remove()
    //     mainContent.append(drawingsContainer)
    //     for (let i = 0; i < photos.length; i++) {
    //       console.log(photos[i])
    //       const image = document.createElement("img")
    //       image.id = photos[i]
    //       image.className = "drawings"
    //       image.loading = "lazy"
    //       image.alt = `drawing_${photos[i]}`
    //       const photo = await getImageURL(serverURL, photos[i], pictureGroups[categories.name])
    //       image.src = photo
    //       drawingsContainer.append(image)
    //     }

    //   } catch (err) {
    //     console.error(err);
    //   }
    // }
  }
}
