const drinks = [
  { name: "Cappuccino", price: "9.50 GEL", img: "img-0", photo: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80", note: "Classic espresso with steamed milk and foam", ingredients: ["Espresso", "Steamed milk", "Milk foam"] },
  { name: "Iced Latte", price: "10.00 GEL", img: "img-1", photo: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80", note: "Chilled espresso with milk over ice", ingredients: ["Espresso", "Cold milk", "Ice"] },
  { name: "Caramel Latte", price: "11.50 GEL", img: "img-2", photo: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=80", note: "Smooth latte with caramel sweetness", ingredients: ["Espresso", "Steamed milk", "Caramel syrup"] },
  { name: "Mocha", price: "11.00 GEL", img: "img-3", photo: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80", note: "Coffee and chocolate with a creamy finish", ingredients: ["Espresso", "Milk", "Chocolate"] },
  { name: "Matcha Latte", price: "12.00 GEL", img: "img-4", photo: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80", note: "Earthy matcha with velvety milk", ingredients: ["Matcha", "Steamed milk", "Vanilla"] }
];

const fullMenuGroups = [
  {
    title: "Desserts",
    items: [
      { name: "Tiramisu Slice", price: "14.00 GEL", img: "img-dessert-0", photo: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80", note: "Espresso cream, cocoa, soft ladyfingers", ingredients: ["Mascarpone cream", "Espresso", "Cocoa", "Ladyfingers"] },
      { name: "Chocolate Brownie", price: "12.50 GEL", img: "img-dessert-1", photo: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80", note: "Warm fudge brownie with vanilla cream", ingredients: ["Dark chocolate", "Butter", "Cocoa", "Vanilla cream"] },
      { name: "Honey Cheesecake", price: "13.50 GEL", img: "img-dessert-2", photo: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80", note: "Creamy cheesecake with honey drizzle", ingredients: ["Cream cheese", "Honey", "Biscuit base", "Vanilla"] },
      { name: "Almond Croissant", price: "10.50 GEL", img: "img-dessert-3", photo: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80", note: "Buttery pastry with toasted almonds", ingredients: ["Butter pastry", "Almond cream", "Toasted almonds"] }
    ]
  },
  {
    title: "Salads",
    items: [
      { name: "Chicken Caesar", price: "21.00 GEL", img: "img-salad-0", photo: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=900&q=80", note: "Romaine, grilled chicken, parmesan, croutons", ingredients: ["Romaine", "Grilled chicken", "Parmesan", "Croutons"] },
      { name: "Avocado Garden", price: "20.00 GEL", img: "img-salad-1", photo: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80", note: "Avocado, greens, cucumber, cherry tomato", ingredients: ["Avocado", "Greens", "Cucumber", "Cherry tomato"] },
      { name: "Greek Salad", price: "18.50 GEL", img: "img-salad-2", photo: "https://images.unsplash.com/photo-1608032077018-c9aad9565d29?auto=format&fit=crop&w=900&q=80", note: "Feta, olives, tomato, cucumber, oregano", ingredients: ["Feta", "Olives", "Tomato", "Cucumber", "Oregano"] },
      { name: "Quinoa Bowl", price: "22.00 GEL", img: "img-salad-3", photo: "https://images.squarespace-cdn.com/content/v1/628cea36d424f36093ce8576/1741125273319-PF1ZG1SQAZ09BRNNA1MQ/Firefly%2BQuinoa%2Band%2BVeggie%2BBowl%2Bin%2Ba%2Bnatural%2Bkitchen%2Bsetting%2B80429.jpg", note: "Quinoa, roasted vegetables, lemon dressing", ingredients: ["Quinoa", "Roasted vegetables", "Greens", "Lemon dressing"] }
    ]
  },
  {
    title: "Teas",
    items: [
      { name: "Earl Grey", price: "8.50 GEL", img: "img-tea-0", photo: "https://images.unsplash.com/photo-1523906630133-f6934a1ab2b9?auto=format&fit=crop&w=900&q=80", note: "Black tea with bergamot and citrus aroma", ingredients: ["Black tea", "Bergamot", "Citrus peel"] },
      { name: "Jasmine Green Tea", price: "9.00 GEL", img: "img-tea-1", photo: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80", note: "Green tea with delicate jasmine fragrance", ingredients: ["Green tea", "Jasmine blossoms"] },
      { name: "Mint Herbal Tea", price: "8.00 GEL", img: "img-tea-2", photo: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80", note: "Fresh mint infusion, light and calming", ingredients: ["Fresh mint", "Herbal infusion"] },
      { name: "Berry Hibiscus Tea", price: "9.50 GEL", img: "img-tea-3", photo: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80", note: "Hibiscus tea with mixed berry notes", ingredients: ["Hibiscus", "Mixed berries", "Rosehip"] }
    ]
  }
];

const fallbackCustomers = [
  { nameEn: "Nino K.", nameKa: "ნინო კ.", quote: "The best coffee in town! Amazing atmosphere and friendly staff." },
  { nameEn: "Giorgi M.", nameKa: "გიორგი მ.", quote: "Every cup is perfect. My go-to place for morning coffee." },
  { nameEn: "Mariam S.", nameKa: "მარიამ ს.", quote: "I love their caramel latte! So smooth and rich." }
];

const reviewerNames = [
  { en: "Nino K.", ka: "ნინო კ." },
  { en: "Giorgi M.", ka: "გიორგი მ." },
  { en: "Mariam S.", ka: "მარიამ ს." }
];

const ka = {
  "aroma Coffee & More": "არომა ყავა და მეტი",
  "aroma": "არომა",
  "Coffee & More": "ყავა და მეტი",
  "Home": "მთავარი",
  "Menu": "მენიუ",
  "About": "ჩვენ შესახებ",
  "Contact": "კონტაქტი",
  "Coffee That Connects": "ყავა, რომელიც გვაკავშირებს",
  "Good days": "კარგი დღეები",
  "start with": "იწყება",
  "coffee": "ყავით",
  "Good days\nstart with": "კარგი დღეები\nიწყება",
  "We serve carefully sourced, expertly brewed coffee to make every moment better.": "ჩვენ გთავაზობთ საგულდაგულოდ შერჩეულ და პროფესიონალურად მომზადებულ ყავას, რომელიც ყოველ მომენტს უკეთესს ხდის.",
  "Explore Menu": "მენიუს ნახვა",
  "Our Story": "ჩვენი ისტორია",
  "What Our Customers Say": "რას ამბობენ ჩვენი სტუმრები",
  "Happy Customers": "კმაყოფილი სტუმრები",
  "Inside aroma": "არომა შიგნიდან",
  "Warm Corners & Coffee": "თბილი კუთხეები და ყავა",
  "Barista Bar": "ბარისტას ბარი",
  "Watch fresh coffee prepared in a calm, welcoming space.": "ნახეთ, როგორ მზადდება ახალი ყავა მშვიდ და სტუმართმოყვარე სივრცეში.",
  "Cozy Tables": "მყუდრო მაგიდები",
  "Soft light, quiet seats, and room for slow conversations.": "რბილი განათება, მშვიდი ადგილები და სივრცე ნელი საუბრებისთვის.",
  "Fresh Aroma": "ახალი არომატი",
  "Warm coffee details that make every visit feel familiar.": "ყავის თბილი დეტალები, რომლებიც ყოველ ვიზიტს ნაცნობს და სასიამოვნოს ხდის.",
  "Our Menu": "ჩვენი მენიუ",
  "Popular Drinks": "პოპულარული სასმელები",
  "Freshly Brewed": "ახლად მომზადებული",
  "Search menu": "მენიუში ძებნა",
  "Search": "ძებნა",
  "Search coffee, dessert, salad, tea...": "მოძებნეთ ყავა, დესერტი, სალათი, ჩაი...",
  "No results found": "შედეგი არ მოიძებნა",
  "Search Results": "ძებნის შედეგები",
  "Menu Match": "ნაპოვნია მენიუში",
  "Ingredients": "ინგრედიენტები",
  "Coffee": "ყავა",
  "Add to basket": "კალათაში დამატება",
  "Your Basket": "თქვენი კალათა",
  "Order Basket": "შეკვეთის კალათა",
  "Your basket is empty.": "თქვენი კალათა ცარიელია.",
  "Total": "ჯამი",
  "items": "პროდუქტი",
  "item": "პროდუქტი",
  "Remove": "წაშლა",
  "Open basket": "კალათის გახსნა",
  "Desserts": "დესერტები",
  "Salads": "სალათები",
  "Teas": "ჩაი",
  "About Us": "ჩვენ შესახებ",
  "Passion for coffee": "ყავისადმი სიყვარული",
  "Passion for coffee,": "ყავისადმი სიყვარული,",
  "made for you.": "თქვენთვის შექმნილი.",
  "Passion for coffee,\nmade for you.": "ყავისადმი სიყვარული,\nთქვენთვის შექმნილი.",
  "We are a local coffee shop with a love for great coffee and community. Every cup is brewed with care using the finest beans from around the world.": "ჩვენ ვართ ადგილობრივი ყავის სახლი, რომელსაც უყვარს კარგი ყავა და სტუმართმოყვარე გარემო. ყოველი ფინჯანი მზადდება ზრუნვით და საუკეთესო მარცვლებით.",
  "Premium Quality": "პრემიუმ ხარისხი",
  "We use the best beans and fresh ingredients.": "ვიყენებთ საუკეთესო მარცვლებს და ახალ ინგრედიენტებს.",
  "Expert Baristas": "გამოცდილი ბარისტები",
  "Skilled hands that brew perfection in every cup.": "გამოცდილი ხელები, რომლებიც სრულყოფილ გემოს ქმნიან.",
  "Cozy Place": "მყუდრო ადგილი",
  "A warm and friendly atmosphere for all.": "თბილი და მეგობრული გარემო ყველასთვის.",
  "Moments & Coffee": "მომენტები და ყავა",
  "Contact Us": "დაგვიკავშირდით",
  "Visit aroma": "ეწვიეთ არომას",
  "We'd love to hear from you!": "სიამოვნებით მოგისმენთ!",
  "Full name": "სრული სახელი",
  "Email address": "ელფოსტა",
  "Phone number": "ტელეფონის ნომერი",
  "Member password": "წევრის პაროლი",
  "Message": "შეტყობინება",
  "Nino Beridze": "ნინო ბერიძე",
  "name@example.com": "name@example.com",
  "Create a password": "შექმენით პაროლი",
  "Tell us how we can help": "გვითხარით, როგორ შეგვიძლია დახმარება",
  "Show": "ჩვენება",
  "Hide": "დამალვა",
  "Send message": "შეტყობინების გაგზავნა",
  "Full name is required.": "სრული სახელი სავალდებულოა.",
  "Name must contain at least two letters.": "სახელი უნდა შეიცავდეს მინიმუმ ორ ასოს.",
  "Email address is required.": "ელფოსტა სავალდებულოა.",
  "Enter a valid email address.": "შეიყვანეთ სწორი ელფოსტა.",
  "Phone number is required.": "ტელეფონის ნომერი სავალდებულოა.",
  "Enter a valid phone number.": "შეიყვანეთ სწორი ტელეფონის ნომერი.",
  "Password is required.": "პაროლი სავალდებულოა.",
  "Password must be at least 8 characters and include a letter and a number.": "პაროლი უნდა იყოს მინიმუმ 8 სიმბოლო და შეიცავდეს ასოსა და ციფრს.",
  "Message is required.": "შეტყობინება სავალდებულოა.",
  "Message must be at least 10 characters.": "შეტყობინება უნდა იყოს მინიმუმ 10 სიმბოლო.",
  "Thanks! Your message passed validation.": "მადლობა! თქვენი შეტყობინება წარმატებით შემოწმდა.",
  "123 Coffee Street, Tbilisi, Georgia": "ყავის ქუჩა 123, თბილისი, საქართველო",
  "Mon - Sun: 8:00 AM - 10:00 PM": "ორშ - კვი: 8:00 - 22:00",
  "Quick Links": "სწრაფი ბმულები",
  "Opening Hours": "სამუშაო საათები",
  "Mon - Fri: 7:00 AM - 9:00 PM": "ორშ - პარ: 7:00 - 21:00",
  "Saturday: 8:00 AM - 10:00 PM": "შაბათი: 8:00 - 22:00",
  "Sunday: 8:00 AM - 8:00 PM": "კვირა: 8:00 - 20:00",
  "We use cookies to improve your experience on our website.": "ჩვენ ვიყენებთ ქუქიებს ვებგვერდზე გამოცდილების გასაუმჯობესებლად.",
  "Accept": "დათანხმება",
  "Learn more": "მეტის ნახვა",
  "Cappuccino": "კაპუჩინო",
  "Classic espresso with steamed milk and foam": "კლასიკური ესპრესო ორთქლზე გაცხელებული რძით და ქაფით",
  "Iced Latte": "აის ლატე",
  "Chilled espresso with milk over ice": "გაციებული ესპრესო რძით და ყინულით",
  "Caramel Latte": "კარამელის ლატე",
  "Smooth latte with caramel sweetness": "ნაზი ლატე კარამელის სიტკბოთი",
  "Mocha": "მოკა",
  "Coffee and chocolate with a creamy finish": "ყავა და შოკოლადი კრემოვანი გემოთი",
  "Matcha Latte": "მაჩა ლატე",
  "Earthy matcha with velvety milk": "მაჩა რბილი, ხავერდოვანი რძით",
  "Espresso": "ესპრესო",
  "Steamed milk": "ცხელი რძე",
  "Milk foam": "რძის ქაფი",
  "Cold milk": "ცივი რძე",
  "Ice": "ყინული",
  "Caramel syrup": "კარამელის სიროფი",
  "Milk": "რძე",
  "Chocolate": "შოკოლადი",
  "Matcha": "მაჩა",
  "Vanilla": "ვანილი",
  "Tiramisu Slice": "ტირამისუს ნაჭერი",
  "Espresso cream, cocoa, soft ladyfingers": "ესპრესოს კრემი, კაკაო და რბილი ბისკვიტი",
  "Mascarpone cream": "მასკარპონეს კრემი",
  "Cocoa": "კაკაო",
  "Ladyfingers": "ბისკვიტი",
  "Chocolate Brownie": "შოკოლადის ბრაუნი",
  "Warm fudge brownie with vanilla cream": "თბილი ბრაუნი ვანილის კრემით",
  "Dark chocolate": "შავი შოკოლადი",
  "Butter": "კარაქი",
  "Vanilla cream": "ვანილის კრემი",
  "Honey Cheesecake": "თაფლის ჩიზქეიქი",
  "Creamy cheesecake with honey drizzle": "ნაზი ჩიზქეიქი თაფლის სოუსით",
  "Cream cheese": "კრემ-ყველი",
  "Honey": "თაფლი",
  "Biscuit base": "ბისკვიტის ფენა",
  "Almond Croissant": "ნუშის კრუასანი",
  "Buttery pastry with toasted almonds": "კარაქიანი ფენოვანი ცომი მოხალული ნუშით",
  "Butter pastry": "კარაქიანი ცომი",
  "Almond cream": "ნუშის კრემი",
  "Toasted almonds": "მოხალული ნუში",
  "Chicken Caesar": "ქათმის ცეზარი",
  "Romaine, grilled chicken, parmesan, croutons": "რომენი, გრილზე შემწვარი ქათამი, პარმეზანი, კრუტონები",
  "Romaine": "რომენი",
  "Grilled chicken": "გრილზე შემწვარი ქათამი",
  "Parmesan": "პარმეზანი",
  "Croutons": "კრუტონები",
  "Avocado Garden": "ავოკადოს სალათი",
  "Avocado, greens, cucumber, cherry tomato": "ავოკადო, მწვანილი, კიტრი, ჩერი პომიდორი",
  "Avocado": "ავოკადო",
  "Greens": "მწვანილი",
  "Cucumber": "კიტრი",
  "Cherry tomato": "ჩერი პომიდორი",
  "Greek Salad": "ბერძნული სალათი",
  "Feta, olives, tomato, cucumber, oregano": "ფეტა, ზეთისხილი, პომიდორი, კიტრი, ორეგანო",
  "Feta": "ფეტა",
  "Olives": "ზეთისხილი",
  "Tomato": "პომიდორი",
  "Oregano": "ორეგანო",
  "Quinoa Bowl": "ქინოას ბოული",
  "Quinoa, roasted vegetables, lemon dressing": "ქინოა, შემწვარი ბოსტნეული, ლიმონის დრესინგი",
  "Quinoa": "ქინოა",
  "Roasted vegetables": "შემწვარი ბოსტნეული",
  "Lemon dressing": "ლიმონის დრესინგი",
  "Earl Grey": "ერლ გრეი",
  "Black tea with bergamot and citrus aroma": "შავი ჩაი ბერგამოტით და ციტრუსის არომატით",
  "Black tea": "შავი ჩაი",
  "Bergamot": "ბერგამოტი",
  "Citrus peel": "ციტრუსის ცედრა",
  "Jasmine Green Tea": "ჟასმინის მწვანე ჩაი",
  "Green tea with delicate jasmine fragrance": "მწვანე ჩაი ნაზი ჟასმინის სურნელით",
  "Green tea": "მწვანე ჩაი",
  "Jasmine blossoms": "ჟასმინის ყვავილები",
  "Mint Herbal Tea": "პიტნის მცენარეული ჩაი",
  "Fresh mint infusion, light and calming": "ახალი პიტნის ნაყენი, მსუბუქი და დამამშვიდებელი",
  "Fresh mint": "ახალი პიტნა",
  "Herbal infusion": "მცენარეული ნაყენი",
  "Berry Hibiscus Tea": "კენკრის ჰიბისკუსის ჩაი",
  "Hibiscus tea with mixed berry notes": "ჰიბისკუსის ჩაი შერეული კენკრის ტონებით",
  "Hibiscus": "ჰიბისკუსი",
  "Mixed berries": "შერეული კენკრა",
  "Rosehip": "ასკილი",
  "The best coffee in town! Amazing atmosphere and friendly staff.": "ქალაქში საუკეთესო ყავაა! შესანიშნავი გარემო და მეგობრული პერსონალი.",
  "Every cup is perfect. My go-to place for morning coffee.": "ყოველი ფინჯანი იდეალურია. დილის ყავისთვის ჩემი საყვარელი ადგილია.",
  "I love their caramel latte! So smooth and rich.": "მათი კარამელის ლატე ძალიან მიყვარს! ნაზი და მდიდარი გემო აქვს."
};

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
if (requestedLanguage === "ka" || requestedLanguage === "en") {
  localStorage.setItem("aroma-language", requestedLanguage);
}
let currentLanguage = localStorage.getItem("aroma-language") || "en";
let currentCustomers = fallbackCustomers;
let currentMenuResult = null;
let basket = [];

const testimonialGrid = document.querySelector("#testimonialGrid");
const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const cookieBanner = document.querySelector("#cookieBanner");
const fullMenu = document.querySelector("#fullMenu");
const menuSearchForm = document.querySelector("#menuSearchForm");
const menuSearchInput = document.querySelector("#menuSearchInput");
const menuSearchStatus = document.querySelector("#menuSearchStatus");
const menuResultModal = document.querySelector("#menuResultModal");
const menuResultImage = document.querySelector("#menuResultImage");
const menuResultTitle = document.querySelector("#menuResultTitle");
const menuResultPrice = document.querySelector("#menuResultPrice");
const menuResultNote = document.querySelector("#menuResultNote");
const menuResultIngredients = document.querySelector("#menuResultIngredients");
const menuResultClose = document.querySelector(".menu-result-close");
const pageViews = document.querySelectorAll("[data-page-view]");
const contactForm = document.querySelector("#contactForm");
const passwordToggle = document.querySelector(".password-toggle");
const contactPassword = document.querySelector("#contactPassword");
const contactFormStatus = document.querySelector("#contactFormStatus");
const basketItems = document.querySelector("#basketItems");
const basketCount = document.querySelector("#basketCount");
const basketTotal = document.querySelector("#basketTotal");
const basketNavButton = document.querySelector("#basketNavButton");
const basketNavCount = document.querySelector("#basketNavCount");

const pageTitles = {
  home: "aroma Coffee & More",
  menu: "Menu | aroma",
  basket: "Basket | aroma",
  about: "About | aroma",
  contact: "Contact | aroma"
};

function t(text) {
  return currentLanguage === "ka" ? ka[text] || text : text;
}

function getCurrentPage() {
  const page = window.location.hash.replace("#", "") || "home";
  return pageTitles[page] ? page : "home";
}

function showPage(page = getCurrentPage()) {
  pageViews.forEach((view) => {
    const isActive = view.dataset.pageView === page;
    view.hidden = !isActive;
    if (isActive) {
      view.querySelectorAll(".section-reveal").forEach((element) => element.classList.add("visible"));
    }
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${page}`);
  });
  document.title = pageTitles[page];
  closeMenuResult();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function menuPhoto(item) {
  return item.photo ? `<img src="${item.photo}" alt="${t(item.name)}" loading="lazy" onerror="this.remove()">` : "";
}

function getMenuItemKey(item) {
  return item.name;
}

function menuActionButton(item) {
  return `<button class="add-basket-btn" type="button" data-add-to-basket="${getMenuItemKey(item)}">${t("Add to basket")}</button>`;
}

function menuCard(item) {
  return `
    <article class="menu-list-item">
      <div class="menu-item-image ${item.img}" role="img" aria-label="${t(item.name)}">${menuPhoto(item)}</div>
      <div>
        <h4>${t(item.name)}</h4>
        <p>${t(item.note)}</p>
      </div>
      <footer>
        <strong>${item.price}</strong>
        ${menuActionButton(item)}
      </footer>
    </article>
  `;
}

function renderFullMenu() {
  if (!fullMenu) return;
  const groups = [
    { title: "Coffee", items: drinks },
    ...fullMenuGroups
  ];
  fullMenu.innerHTML = groups.map((group) => `
    <section class="menu-category">
      <h3>${t(group.title)}</h3>
      <div class="menu-list">
        ${group.items.map(menuCard).join("")}
      </div>
    </section>
  `).join("");
}

function renderMenuSearchResults(matches) {
  if (!fullMenu) return;
  fullMenu.innerHTML = `
    <section class="menu-category menu-search-results">
      <h3>${t("Search Results")}</h3>
      <div class="menu-list">
        ${matches.map(menuCard).join("")}
      </div>
    </section>
  `;
}

function getSearchableMenuItems() {
  return [
    ...drinks.map((item) => ({ ...item, category: "Coffee" })),
    ...fullMenuGroups.flatMap((group) => group.items.map((item) => ({ ...item, category: group.title })))
  ];
}

function itemMatchesSearch(item, normalizedQuery) {
  const englishName = item.name.toLowerCase();
  const georgianName = t(item.name).toLowerCase();
  return englishName.includes(normalizedQuery) || georgianName.includes(normalizedQuery);
}

function getMenuItemByKey(key) {
  return getSearchableMenuItems().find((item) => getMenuItemKey(item) === key);
}

function priceToNumber(price) {
  return Number.parseFloat(price) || 0;
}

function formatGel(value) {
  return `${value.toFixed(2)} GEL`;
}

function addToBasket(key) {
  const item = getMenuItemByKey(key);
  if (!item) return;
  const existing = basket.find((entry) => entry.key === key);
  if (existing) {
    existing.quantity += 1;
  } else {
    basket.push({
      key,
      name: item.name,
      price: item.price,
      quantity: 1
    });
  }
  renderBasket();
}

function updateBasketQuantity(key, change) {
  const entry = basket.find((item) => item.key === key);
  if (!entry) return;
  entry.quantity += change;
  if (entry.quantity <= 0) {
    basket = basket.filter((item) => item.key !== key);
  }
  renderBasket();
}

function removeFromBasket(key) {
  basket = basket.filter((item) => item.key !== key);
  renderBasket();
}

function getBasketTotals() {
  return basket.reduce((summary, item) => {
    summary.quantity += item.quantity;
    summary.total += priceToNumber(item.price) * item.quantity;
    return summary;
  }, { quantity: 0, total: 0 });
}

function renderBasket() {
  if (!basketItems || !basketCount || !basketTotal) return;
  const totals = getBasketTotals();
  basketCount.textContent = `${totals.quantity} ${t(totals.quantity === 1 ? "item" : "items")}`;
  basketTotal.textContent = formatGel(totals.total);
  if (basketNavCount) basketNavCount.textContent = String(totals.quantity);
  if (basketNavButton) basketNavButton.setAttribute("aria-label", `${t("Open basket")} (${totals.quantity})`);

  if (!basket.length) {
    basketItems.innerHTML = `<p class="basket-empty">${t("Your basket is empty.")}</p>`;
    return;
  }

  basketItems.innerHTML = basket.map((item) => `
    <article class="basket-item">
      <div>
        <h3>${t(item.name)}</h3>
        <p>${item.price}</p>
      </div>
      <div class="basket-quantity" aria-label="${t(item.name)} quantity">
        <button type="button" data-basket-decrease="${item.key}">-</button>
        <span>${item.quantity}</span>
        <button type="button" data-basket-increase="${item.key}">+</button>
      </div>
      <strong>${formatGel(priceToNumber(item.price) * item.quantity)}</strong>
      <button class="basket-remove" type="button" data-basket-remove="${item.key}">${t("Remove")}</button>
    </article>
  `).join("");
}

function setupBasket() {
  if (basketNavButton) {
    basketNavButton.addEventListener("click", () => {
      window.location.hash = "basket";
      navLinks?.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-basket]");
    if (addButton) {
      addToBasket(addButton.dataset.addToBasket);
      return;
    }

    const increaseButton = event.target.closest("[data-basket-increase]");
    if (increaseButton) {
      updateBasketQuantity(increaseButton.dataset.basketIncrease, 1);
      return;
    }

    const decreaseButton = event.target.closest("[data-basket-decrease]");
    if (decreaseButton) {
      updateBasketQuantity(decreaseButton.dataset.basketDecrease, -1);
      return;
    }

    const removeButton = event.target.closest("[data-basket-remove]");
    if (removeButton) {
      removeFromBasket(removeButton.dataset.basketRemove);
    }
  });

}

function debounce(callback, delay = 300) {
  let timeoutId;

  function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  }

  debounced.cancel = () => clearTimeout(timeoutId);

  return debounced;
}

const contactValidationRules = {
  contactName: {
    pattern: /^[A-Za-zÀ-ÖØ-öø-ÿ\u10A0-\u10FF\s'-]{2,}$/,
    requiredMessage: "Full name is required.",
    message: "Name must contain at least two letters."
  },
  contactEmail: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    requiredMessage: "Email address is required.",
    message: "Enter a valid email address."
  },
  contactPhone: {
    pattern: /^\+?[\d\s()-]{7,20}$/,
    requiredMessage: "Phone number is required.",
    message: "Enter a valid phone number."
  },
  contactPassword: {
    pattern: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
    requiredMessage: "Password is required.",
    message: "Password must be at least 8 characters and include a letter and a number."
  },
  contactMessage: {
    pattern: /^.{10,}$/s,
    requiredMessage: "Message is required.",
    message: "Message must be at least 10 characters."
  }
};

function setFieldError(field, message = "") {
  const group = field.closest(".field-group");
  const error = document.querySelector(`#${field.id}Error`);
  field.setAttribute("aria-invalid", message ? "true" : "false");
  if (group) group.classList.toggle("invalid", Boolean(message));
  if (error) error.textContent = message ? t(message) : "";
}

function validateContactField(field) {
  const rule = contactValidationRules[field.id];
  if (!rule) return true;
  const value = field.value.trim();
  if (!value) {
    setFieldError(field, rule.requiredMessage);
    return false;
  }
  const valid = rule.pattern.test(value);
  setFieldError(field, valid ? "" : rule.message);
  return valid;
}

function setupContactForm() {
  if (!contactForm) return;
  const fields = Array.from(contactForm.querySelectorAll("input, textarea"));

  fields.forEach((field) => {
    field.setAttribute("aria-invalid", "false");

    field.addEventListener("blur", () => {
      field.dataset.touched = "true";
      validateContactField(field);
    });

    field.addEventListener("input", () => {
      if (contactFormStatus) contactFormStatus.textContent = "";
      if (field.dataset.touched === "true" || field.closest(".field-group")?.classList.contains("invalid")) {
        validateContactField(field);
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    fields.forEach((field) => {
      field.dataset.touched = "true";
    });
    const isValid = fields.map(validateContactField).every(Boolean);
    if (!isValid) {
      if (contactFormStatus) contactFormStatus.textContent = "";
      fields.find((field) => field.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }
    contactForm.reset();
    fields.forEach((field) => {
      field.dataset.touched = "false";
      setFieldError(field);
    });
    if (contactFormStatus) contactFormStatus.textContent = t("Thanks! Your message passed validation.");
  });
}

function setupPasswordToggle() {
  if (!passwordToggle || !contactPassword) return;
  passwordToggle.addEventListener("click", () => {
    const showPassword = contactPassword.type === "password";
    contactPassword.type = showPassword ? "text" : "password";
    passwordToggle.textContent = t(showPassword ? "Hide" : "Show");
    passwordToggle.setAttribute("aria-label", t(showPassword ? "Hide" : "Show"));
  });
}

function openMenuResult(item) {
  if (!menuResultModal) return;
  currentMenuResult = item;
  menuResultImage.className = `menu-result-image ${item.img}`;
  menuResultImage.innerHTML = menuPhoto(item);
  menuResultTitle.textContent = t(item.name);
  menuResultPrice.textContent = item.price;
  menuResultNote.textContent = t(item.note);
  menuResultIngredients.innerHTML = item.ingredients.map((ingredient) => `<li>${t(ingredient)}</li>`).join("");
  menuResultModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeMenuResult() {
  if (!menuResultModal) return;
  menuResultModal.hidden = true;
  currentMenuResult = null;
  document.body.classList.remove("modal-open");
}

function searchMenu(query) {
  if (!menuSearchStatus) return;
  const normalized = query.trim().toLowerCase();
  closeMenuResult();

  if (!normalized) {
    menuSearchStatus.textContent = "";
    renderFullMenu();
    return;
  }

  const matches = getSearchableMenuItems().filter((item) => itemMatchesSearch(item, normalized));

  if (!matches.length) {
    if (fullMenu) fullMenu.innerHTML = "";
    menuSearchStatus.textContent = t("No results found");
    return;
  }

  menuSearchStatus.textContent = "";
  renderMenuSearchResults(matches);
}

function renderTestimonials(customers) {
  if (!testimonialGrid) return;
  testimonialGrid.innerHTML = customers.map((customer) => {
    const reviewerName = currentLanguage === "ka" ? customer.nameKa || customer.name : customer.nameEn || customer.name;
    return `
    <article class="testimonial">
      <div class="person">
        <span class="avatar anonymous-avatar" aria-hidden="true"></span>
        <div><h3>${reviewerName}</h3><div class="stars">★ ★ ★ ★ ★</div></div>
      </div>
      <p>${t(customer.quote)}</p>
    </article>
  `;
  }).join("");
}

function translateStaticContent() {
  document.documentElement.lang = currentLanguage === "ka" ? "ka" : "en";
  document.title = t("aroma Coffee & More");

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "SVG", "PATH"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    if (!node.aromaOriginalText) node.aromaOriginalText = node.nodeValue.trim();
    const leading = node.nodeValue.match(/^\s*/)[0];
    const trailing = node.nodeValue.match(/\s*$/)[0];
    node.nodeValue = `${leading}${t(node.aromaOriginalText)}${trailing}`;
  });

  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((field) => {
    if (!field.dataset.originalPlaceholder) field.dataset.originalPlaceholder = field.placeholder;
    field.placeholder = t(field.dataset.originalPlaceholder);
  });

  const languageToggle = document.querySelector(".language-toggle");
  if (languageToggle) {
    languageToggle.textContent = currentLanguage === "ka" ? "EN" : "KA";
    languageToggle.setAttribute("aria-label", currentLanguage === "ka" ? "Switch to English" : "ქართულ ენაზე გადართვა");
  }

  if (passwordToggle && contactPassword) {
    const key = contactPassword.type === "password" ? "Show" : "Hide";
    passwordToggle.textContent = t(key);
    passwordToggle.setAttribute("aria-label", t(key));
  }

  if (contactForm) {
    contactForm.querySelectorAll(".field-group.invalid input, .field-group.invalid textarea").forEach(validateContactField);
  }
}

function setupLanguageToggle() {
  const button = document.querySelector(".language-toggle");
  if (!button) return;

  button.addEventListener("click", () => {
    currentLanguage = currentLanguage === "ka" ? "en" : "ka";
    localStorage.setItem("aroma-language", currentLanguage);
    if (menuSearchInput?.value.trim()) {
      searchMenu(menuSearchInput.value);
    } else {
      renderFullMenu();
    }
    renderTestimonials(currentCustomers);
    renderBasket();
    if (currentMenuResult) openMenuResult(currentMenuResult);
    translateStaticContent();
  });
}

async function loadCustomers() {
  if (!testimonialGrid) return;
  try {
    const response = await fetch("https://randomuser.me/api/?results=3&nat=us");
    if (!response.ok) throw new Error("Customer API failed");
    const data = await response.json();
    const quotes = fallbackCustomers.map((item) => item.quote);
    currentCustomers = data.results.map((person, index) => ({
      nameEn: reviewerNames[index]?.en || `${person.name.first} ${person.name.last.charAt(0)}.`,
      nameKa: reviewerNames[index]?.ka || `${person.name.first} ${person.name.last.charAt(0)}.`,
      quote: quotes[index],
    }));
  } catch (error) {
    currentCustomers = fallbackCustomers;
  }
  renderTestimonials(currentCustomers);
}

function setScrolledState() {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24);
}

function setupCookieBanner() {
  if (!cookieBanner) return;
  if (localStorage.getItem("aroma-cookies") === "accepted") {
    cookieBanner.classList.add("hidden");
  }
  document.querySelector("#acceptCookies").addEventListener("click", () => {
    localStorage.setItem("aroma-cookies", "accepted");
    cookieBanner.classList.add("hidden");
  });
}

function revealVisibleSections() {
  document.querySelectorAll(".section-reveal:not(.visible)").forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      element.classList.add("visible");
    }
  });
}

function setupRevealAnimation() {
  revealVisibleSections();
  window.addEventListener("scroll", revealVisibleSections);
  window.addEventListener("resize", revealVisibleSections);
}

renderFullMenu();
renderBasket();
setupLanguageToggle();
setupBasket();
setupPasswordToggle();
setupContactForm();
loadCustomers();
setupCookieBanner();
setupRevealAnimation();
setScrolledState();
translateStaticContent();
showPage();

window.addEventListener("scroll", setScrolledState);
window.addEventListener("hashchange", () => showPage());

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (menuSearchForm && menuSearchInput) {
  const debouncedSearchMenu = debounce((query) => searchMenu(query), 300);

  menuSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    debouncedSearchMenu.cancel();
    searchMenu(menuSearchInput.value);
  });
  menuSearchInput.addEventListener("input", () => debouncedSearchMenu(menuSearchInput.value));
}

if (menuResultClose) {
  menuResultClose.addEventListener("click", closeMenuResult);
}

if (menuResultModal) {
  menuResultModal.addEventListener("click", (event) => {
    if (event.target === menuResultModal) closeMenuResult();
  });
}


