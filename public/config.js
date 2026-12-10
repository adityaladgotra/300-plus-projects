// EDIT THESE. Only PUBLIC values go here (never secret keys).
window.CONFIG = {
  CHECKOUT_URL: "",
  CAPI_ENABLED: false,
  MEASUREMENT_MODE: "consent", // safe fallback if runtime configuration is unavailable
  PIXEL_ID: "",   // also set META_PIXEL_ID + META_CAPI_TOKEN in Cloudflare secrets for server events (see README)
  // >>> TO CHANGE THE PRICE EDIT ONLY THESE TWO LINES, THEN REDEPLOY. Landing page and Pixel value follow; external checkout price must be updated separately. <<<
  PRICE: 199,                     // displayed selling price (INR)
  MRP: 999,                      // crossed-out price. Only keep it if it was a real earlier price. 0 = hide
  OFFER_LABEL: "Special offer",     // badge text beside the price. Use "Special price" if the price will stay
  GUARANTEE_DAYS: 14,                  // money-back guarantee shown on the site, checkout and policies
  CURRENCY: "INR",
  BRAND: "CurioCraft",                 // your brand name
  PRODUCT: "Kids Lab – 300+ Projects",     // the product name (price card, checkout, order summary)
  LOGO: "images/logo.jpeg",             // your brand logo. If the file is missing, a letter badge is shown instead
  LOGO_HAS_NAME: false,                // true = your logo image already contains the brand name, so the text is not repeated beside it
  FAVICON: "images/logo.jpeg",       // browser-tab icon (square PNG, 512x512). Missing = a letter icon is used
  PRODUCT_IMAGE: "images/page1.jpg", // product picture shown on the landing page preview
  PRELOADER: true,                     // false = turn the loading screen off
  CONTENT_ID: "kids-projects-300",
  WHATSAPP: "917889849436",       // country code + number, no + or spaces
  EMAIL: "curiocraft.in@gmail.com",
  BUSINESS: "",                    // legal business name and address shown in policies
  RATING: { score: "4.9", text: "1,000+ happy families", sub: "building together" },   // shown only together with the testimonials. Keep it true.
  MOMENTS: ["“Look what I made!”","Grandparents join in too","Tested out in the yard","A weekend with no screens","Siblings building together","Show-and-tell ready"], // captions for the 6 moment photos
  // Real customer chats only. Empty = section hidden. Format below:
  // Customer chat screenshots: put 6 files in public/images/ named review1.jpg ... review6.jpg. "quote" is the line shown under the carousel (optional).
  REVIEW_IMAGES: [
    { src: "images/review1.png", quote: "I thought it would be too complicated." },
    { src: "images/review2.png", quote: "He usually loses interest in everything." },
    { src: "images/review3.png", quote: "Something she actually wanted to do off-screen." },
    { src: "images/review4.png", quote: "I didn’t want to buy a pile of special supplies." },
    { src: "images/review5.png", quote: "We bought it for him. Now we build together." },
    { src: "images/review6.png", quote: "I was worried it would be another unread PDF." }
  ],
  // Optional typed chats instead of images: { name:"Priya S.", when:"Today", quote:"...", msgs:[["them","text"],["me","text"]] }
  REVIEWS: []
};
