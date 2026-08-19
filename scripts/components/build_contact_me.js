export function build_contact_me() {
  const contactMeContent = document.createElement("div");
  contactMeContent.id = "contactMeContent";
  contactMeContent.className = "pageElements";
  // contactMeContent.innerText = "Contact Me Content";

  const mainContent = document.getElementById("mainContent");
  mainContent.innerHTML = "";

  const contactTextContainer = document.createElement("div");
  contactTextContainer.id = "contactTextContainer";

  const contactTextHeader = document.createElement("h1");
  contactTextHeader.innerText = "Contact";

  const contactTextParagraph = document.createElement("p");
  contactTextParagraph.innerText = ``;

  contactTextContainer.append(contactTextHeader, contactTextParagraph);

  const contactFormBody = document.createElement("div");
  contactFormBody.id = "contactFormBody";
  const contactFormContainer = document.createElement("div");
  contactFormContainer.id = "contactFormContainer";

  const contactForm = document.createElement("form");

  const nameInput = document.createElement("input");
  nameInput.required = true;
  nameInput.id = "nameInput";
  nameInput.placeholder = "name";

  const emailInput = document.createElement("input");
  emailInput.required = "true";
  emailInput.id = "emailInput";
  emailInput.placeholder = "email address";

  const phoneInput = document.createElement("input");
  phoneInput.type = "tel";
  phoneInput.id = "phoneInput";
  phoneInput.name = "phoneInput";
  phoneInput.pattern = "[0-9]{3}.[0-9]{3}.[0-9]{4}";
  phoneInput.required = true;
  phoneInput.placeholder = "phone";

  const contactMessageBody = document.createElement("textarea");
  contactMessageBody.id = "contactMessageBody";
  contactMessageBody.name = "contactMessageBody";
  contactMessageBody.required = true;
  contactMessageBody.placeholder = `message`;

  const contactSubmitBtn = document.createElement("input");
  contactSubmitBtn.id = "contactSubmitBtn";
  contactSubmitBtn.type = "submit";
  contactSubmitBtn.value = "Submit";
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name_value = document.getElementById("nameInput").value;
    const email_address_value = document.getElementById("emailInput").value;
    const phone_value = document.getElementById("phoneInput").value;
    const message_value = document.getElementById("contactMessageBody").value;

    // const template = {
    //   from: "server@server.com",
    //   to: "danielhenrydev@gmail.com",
    //   subject: "nodeemailer test 2",
    //   text: "This is the plaintext version of the email.",
    //   html: "<p>This is the <strong>HTML version</strong> of the email.</p>",
    // };

    try {
      const URL = `http://127.0.0.1:2000/email/send`;
      let message = {
        from: email_address_value,
        to: "danielhenrydev@gmail.com",
        subject: "portfolio_contact_message",
        html: `<div>A message from ${name_value}</div><div>Phone#: <a href="tel:+${phone_value}">${phone_value}</a></div><div>Reply Address: ${email_address_value}</div><div>--------message--------</div><div>${message_value}</div>`,
        text: `A message from ${name_value}:\n Phone#: ${phone_value}\n ${message_value}`,
      };

      const headers = {
        "Content-Type": "application/json",
      };

      let reqOptions = {
        headers: headers,
        method: "POST",
        body: JSON.stringify({ message: message }),
        mode: "cors",
      };

      // console.log("reqOptions body: ", JSON.parse(reqOptions.body));

      const res = await fetch(URL, reqOptions);
      console.log("res: ", res)

      const contactMeContent = document.getElementById("contactMeContent")

      contactMeContent.innerHTML = `<div>Message Sent</div>`
      contactMeContent.style.borderTop = "1px solid red"
      contactMeContent.style.textAlign = "center"
      setTimeout(() => {
        contactMeContent?.remove()
      }, 3000);

    } catch (err) {
      console.error(err);
    }
  });

  contactForm.append(
    nameInput,
    emailInput,
    phoneInput,
    contactMessageBody,
    contactSubmitBtn,
  );
  contactFormContainer.append(contactForm);

  contactFormBody.append(contactFormContainer);

  contactMeContent.append(contactTextContainer, contactFormBody);

  mainContent.append(contactMeContent);
}
