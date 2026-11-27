// E-line website settings — the only file you need to edit.
window.ELINE_CONFIG = {
  // Paste your Google Apps Script "Web app" URL between the quotes (see SETUP.md).
  // While this is empty the site still works, but orders won't get a number or be saved.
  API_URL: "https://script.google.com/macros/s/AKfycbzRnfV8jcYRXST0QdcwOn2XDm95uak5b2yHKrqpJdQpgCrFNmo05KZ-tsbNdlRMFTKH/exec",

  // WhatsApp number in international format, digits only.
  WHATSAPP: "923187097991",

  // Real customer reviews. Put photos in the "images" folder, then add one line per review.
  // Only use real reviews from customers who are happy for you to share them.
  // Example:
  // { name: "Ayesha", occasion: "Birthday bouquet", text: "What the customer said", photo: "images/review-1.jpg" },
  // Payment options shown at checkout. Add your real account details so customers see them
  // after placing an order. Leave the list empty to just show the method names.
  // Example:
  // { method: "Raast", details: "Raast ID 0318 7097991 (Account name)" },
  // { method: "Easypaisa", details: "0318 7097991 — Account name" },
  PAYMENT: [

  ],

  INSTAGRAM: "flowershop_eline",

  // Your own bouquet photos (put them in the "images" folder). Real photos replace the drawings.
  HERO_PHOTO: "",          // e.g. "images/hero.jpg"
  SIG_PHOTOS: {
    // "Blush Crush": "images/blush-crush.jpg",
    // "Ruby Royale": "images/ruby-royale.jpg",
  },

  REVIEWS: [

  ]
};
