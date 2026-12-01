/* =========================================================
   SmartWardrobe — шар 2: мова інтерфейсу
   Джерело правди — українська. Англійська описана словником
   «українська → англійська», тож будь-який текст, якого немає
   у словнику, просто лишається українським і нічого не ламає.

   Переклад застосовується не до коду, а до вже намальованої
   сторінки: так один словник обслуговує і index.html, і всі
   тексти, які JS збирає динамічно.
   ========================================================= */

const LANG_LS="smartwardrobe-lang";
const LANGS=[["uk","Українська","🇺🇦"],["en","English","🇬🇧"]];

let LANG=(()=>{try{return localStorage.getItem(LANG_LS)==="en"?"en":"uk"}catch(e){return "uk"}})();
const lang=()=>LANG;
const isEn=()=>LANG==="en";

/* ---------- Словник ---------- */
const EN={
  /* Навігація та загальні дії */
  "Гардероб":"Wardrobe","Підібрати":"Pick","Образи":"Outfits","Профіль":"Profile",
  "Налаштування":"Settings","Розділи":"Sections",
  "Зберегти":"Save","Скасувати":"Cancel","Закрити":"Close","Видалити":"Delete",
  "Далі":"Next","Назад":"Back","Пропустити":"Skip","Почати":"Start","Зупинити":"Stop",
  "Спробувати":"Try it","Увімкнути":"Turn on","Не зараз":"Not now","Скинути все":"Reset everything",
  "Усе":"All","або":"or","з":"of","не вказано":"not set","Без імені":"No name",
  "Інші варіанти":"Other options","Днів":"Days","Днів у поїздці":"Days away",

  /* Шапка */
  "AI-стиліст готовий":"AI stylist ready","AI вимкнено — додайте ключ":"AI off — add a key",
  "API-ключ":"API key","⬇ Встановити":"⬇ Install",

  /* Гардероб */
  "Мій гардероб":"My wardrobe",
  "Сфотографуйте річ — AI сам визначить, що це, якого кольору й на який сезон.":
    "Photograph an item — the AI works out what it is, its colour and its seasons.",
  "речей":"items","давно без діла":"unworn for a while","образів":"outfits",
  "Скільки образів можна згенерувати сьогодні":"How many outfits you can generate today",
  "＋ Додати річ":"＋ Add item","Додати річ":"Add item","🛍️ Купувати?":"🛍️ Worth buying?",
  "Фільтр за категорією":"Filter by category",
  "Гардероб поки порожній. Додайте першу річ або завантажте приклад, щоб одразу спробувати підбір образів.":
    "Your wardrobe is empty. Add your first item, or load the sample one to try the outfit picker right away.",
  "Завантажити приклад":"Load sample","Приклад гардеробу завантажено":"Sample wardrobe loaded",
  "Перейти до гардеробу":"Go to wardrobe",

  /* Категорії та дані речі */
  "Верх":"Tops","Низ":"Bottoms","Сукні":"Dresses","Верхній одяг":"Outerwear",
  "Взуття":"Shoes","Аксесуари":"Accessories",
  "Нова річ":"New item","Редагувати річ":"Edit item","Назва":"Name","Категорія":"Category",
  "Колір":"Colour","Відтінок":"Shade","Стиль":"Style","Сезони":"Seasons",
  "Ціна, грн":"Price, UAH","Ціна, грн (необов'язково)":"Price, UAH (optional)",
  "Наскільки тепла річ:":"How warm it is:",
  "Натисніть, щоб сфотографувати або вибрати фото речі":"Tap to photograph or choose a photo of the item",
  "Напр. біла футболка":"e.g. white t-shirt",
  "Вкажіть назву речі.":"Please give the item a name.",
  "Річ додано.":"Item added.","Річ додано в гардероб":"Item added to your wardrobe",
  "Зміни збережено":"Changes saved","Річ видалено":"Item deleted",
  "Видалити цю річ з гардеробу?":"Delete this item from your wardrobe?",
  "Це фото не вдалося відкрити. Спробуйте JPG або PNG.":"This photo could not be opened. Try a JPG or PNG.",
  "Це фото не вдалося відкрити.":"This photo could not be opened.",
  "Без ключа AI — заповніть поля вручну.":"No AI key — fill the fields in by hand.",
  "Схоже, на фото немає одягу. Спробуйте інше фото або заповніть поля вручну.":
    "There doesn't seem to be clothing in this photo. Try another one, or fill the fields in by hand.",
  "Готово. Перевірте поля й збережіть.":"Done. Check the fields and save.",
  "редагувати":"edit","додано":"added",

  /* Стилі */
  "Повсякденний":"Casual","Smart casual":"Smart casual","Діловий":"Business",
  "Спортивний":"Sporty","Вечірній":"Evening","Стрітстайл":"Street style",

  /* Сезони */
  "Весна":"Spring","Літо":"Summer","Осінь":"Autumn","Зима":"Winter",

  /* Підбір образу */
  "Що вдягнути?":"What to wear?",
  "AI збере образи лише з ваших речей, з урахуванням місця, події та погоди.":
    "The AI builds outfits only from your own items, taking the place, occasion and weather into account.",
  "Місто":"City","Погода":"Weather","Куди йдете":"Where you're going",
  "Температура надворі":"Temperature outside",
  "Навчання":"Study","Робота":"Work","Побачення":"Date","Вечірка":"Party",
  "Прогулянка":"A walk","Спорт":"Sport",
  "Сонячно":"Clear","Хмарно":"Cloudy","Дощ":"Rain","Сніг":"Snow","Вітер":"Wind",
  "Підібрати образи":"Pick outfits","Підібрати образ":"Pick an outfit",
  "Напр. Львів":"e.g. Lviv","Напр. Рим":"e.g. Rome","Ваше ім'я":"Your name","напр. 2000":"e.g. 2000",
  "Впишіть місто.":"Enter a city.","Впишіть місто призначення.":"Enter your destination city.",
  "Такого міста не знайшлося. Спробуйте іншу назву.":"No such city found. Try another spelling.",
  "Такого міста не знайшлося.":"No such city found.",
  "Не вдалося отримати погоду. Перевірте інтернет.":"Could not fetch the weather. Check your connection.",
  "Не вдалося отримати прогноз.":"Could not fetch the forecast.",
  "Не вдалося скласти образи з цих речей. Додайте більше одягу або змініть умови.":
    "No outfits could be built from these items. Add more clothes or change the conditions.",
  "Для підбору потрібно хоча б 3 речі.":"You need at least 3 items to pick an outfit.",
  "Чого бракує гардеробу":"What your wardrobe is missing",
  "Підібрати, де купити":"Find where to buy it",
  "Вдягну сьогодні":"Wearing today","Приміряти":"Try on","Примірка на мені":"Try-on",
  "Образ збережено.":"Outfit saved.","Збережено ✓":"Saved ✓",
  "Образ на вашому фото":"The outfit on your photo",
  "У речей цього образу немає фото. Примірка працює лише зі сфотографованими речами.":
    "The items in this outfit have no photos. Try-on only works with photographed items.",
  "Довше, ніж зазвичай. Зараз спробую легшу модель; зупинити можна кнопкою нижче.":
    "Taking longer than usual. Trying a lighter model now; you can stop with the button below.",
  "Стиліст переглядає ваш гардероб…":"The stylist is going through your wardrobe…",
  "AI розпізнає річ…":"The AI is identifying the item…",
  "Порада":"Tip",

  /* Збережені образи */
  "Збережені образи":"Saved outfits",
  "Тут з'являться образи, які ви збережете після підбору.":"Outfits you save after picking will appear here.",
  "Видалити цей образ?":"Delete this outfit?","Образ видалено":"Outfit deleted",
  "Позначайте, що вдягли сьогодні — це рухає ваші челенджі та аналітику гардеробу.":
    "Mark what you wore today — it drives your challenges and your wardrobe stats.",
  "Записано":"Noted",

  /* Профіль, челенджі, забуті речі */
  "Профіль стилю, челенджі та речі, про які ви забули.":
    "Your style profile, challenges and the items you have forgotten about.",
  "Мій стиль":"My style","Профіль стилю":"Style profile",
  "Проаналізувати мій стиль":"Analyse my style","Оновити аналіз":"Refresh the analysis",
  "AI проаналізує ваш гардероб і опише ваш стиль, а далі підбиратиме образи саме під нього.":
    "The AI will analyse your wardrobe, describe your style and then pick outfits to match it.",
  "Додайте хоча б 5 речей, щоб аналіз був змістовним.":"Add at least 5 items so the analysis means something.",
  "Профіль стилю готовий.":"Your style profile is ready.",
  "Челенджі":"Challenges","Забуті речі":"Forgotten items",
  "Ці речі давно не були в образах. Натисніть, щоб знайти нові комбінації.":
    "These haven't appeared in an outfit for a while. Tap one to find new combinations.",
  "Чудово: усі речі були в ділі за останні 30 днів.":"Nice — everything has been worn in the last 30 days.",
  "Знайти образи з":"Find outfits with",
  "Щодня вдягайте новий набір речей":"Wear a new set of items every day",
  "Покажіть, що базова річ працює по-різному":"Show that one basic item works in different ways",
  "Вдягніть те, що давно лежить без діла":"Wear something that has been sitting unused",
  "Чим повніший гардероб, тим точніші поради":"The fuller the wardrobe, the sharper the advice",
  "Челендж почався. Успіхів!":"Challenge started. Good luck!",
  "Челендж пройдено!":"Challenge complete!",
  "Акаунт":"Account","Телефон":"Phone","Вік і стать":"Age and gender",
  "Зріст і розміри":"Height and sizes","Тип фігури":"Body shape","Кольоротип":"Colour season",
  "Фото для примірки":"Try-on photo","Ваше фото":"Your photo","Замінити фото":"Replace photo",
  "Фото збережено":"Photo saved","Аватар оновлено":"Avatar updated","Аватар прибрано":"Avatar removed",
  "Редагувати анкету":"Edit questionnaire","Анкету оновлено":"Questionnaire updated",
  "Профіль: ":"Profile: ",
  "Ось що застосунок про вас знає. Усе це враховуватиметься в підборі образів.":
    "This is what the app knows about you. All of it feeds into how outfits are picked.",
  "Видалити акаунт, гардероб і всі образи? Дію не можна скасувати.":
    "Delete your account, wardrobe and all outfits? This cannot be undone.",
  "Фото на весь зріст, бажано на світлому фоні":"A full-length photo, ideally on a light background",
  "Потрібне для функції «Приміряти» на картці образу. Зберігається лише у вашому браузері.":
    "Needed for the Try-on button on an outfit card. Stored only in your browser.",
  "Фото зберігається лише у вашому браузері. Для примірки воно надсилається до AI у момент запиту й не зберігається на сервері.":
    "The photo is stored only in your browser. For a try-on it is sent to the AI at that moment and is not kept on any server.",

  /* Онбординг */
  "Повна шафа, а вдягнути нічого?":"A full wardrobe and nothing to wear?",
  "«Повна шафа, а вдягнути нічого»":"\"A full wardrobe and nothing to wear\"",
  "SmartWardrobe оцифровує ваш гардероб і щодня збирає образи саме з ваших речей.":
    "SmartWardrobe digitises your wardrobe and builds outfits from your own clothes every day.",
  "AI розпізнає одяг з фото — заповнювати нічого не треба":"The AI identifies clothes from a photo — nothing to type in",
  "Образи враховують погоду у вашому місті та подію":"Outfits account for the weather in your city and the occasion",
  "Перед покупкою скаже, скільки нових образів додасть річ":"Before you buy, it says how many new outfits an item would add",
  "Нагадає про речі, які лежать без діла":"It reminds you about items that sit unused",
  "Це навчальний прототип. Усі дані залишаються у вашому браузері й нікуди не надсилаються.":
    "This is a student prototype. All data stays in your browser and is never sent anywhere.",
  "Почати користуватися":"Get started",
  "Створення акаунта":"Create an account","Створити акаунт":"Create account",
  "Щоб зберігати ваш гардероб і прогрес.":"So your wardrobe and progress can be saved.",
  "Додати аватар":"Add an avatar","Змінити аватар":"Change avatar",
  "Ім'я":"Name","Ім'я *":"Name *","Номер телефону":"Phone number","Вік":"Age","Стать":"Gender",
  "Жінка":"Woman","Чоловік":"Man","Інше / не вказую":"Other / prefer not to say",
  "Пароля немає: це прототип без сервера. Дані зберігаються лише у вашому браузері.":
    "There is no password: this is a prototype with no server. Data is kept only in your browser.",
  "Вкажіть ім'я.":"Please enter your name.",
  "Перевірте email — схоже, там помилка.":"Check the email — something looks wrong.",
  "Акаунт створено.":"Account created.",
  "Ваші параметри":"Your measurements",
  "Потрібні для порад щодо посадки й для примірки. Усе необов'язкове.":
    "Used for fit advice and try-ons. All optional.",
  "Зріст, см":"Height, cm","Розмір одягу":"Clothing size","Розмір взуття":"Shoe size",
  "Місто потрібне, щоб застосунок сам підтягував погоду для образів.":
    "The city lets the app pull the weather for your outfits by itself.",
  "Готово":"All set","Вітаємо у SmartWardrobe!":"Welcome to SmartWardrobe!",
  "Потрібне, щоб приміряти зібрані образи на себе. Можна додати пізніше в профілі.":
    "Needed to try outfits on yourself. You can add it later in your profile.",
  "Завантажити фото":"Upload a photo",

  /* Тип фігури та кольоротип */
  "Тип фігури та кольоротип":"Body shape and colour season",
  "Найбільш очікувана функція: 68,9% опитаних хочуть, щоб образи враховували фігуру. Якщо не знаєте свій тип — пропустіть, підбір працюватиме й без цього.":
    "The most requested feature: 68.9% of the people we surveyed want outfits to account for body shape. If you don't know yours, skip it — picking works without it.",
  "Дані можна вказати на будь-якому тарифі, але враховувати їх у підборі вміє Premium.":
    "You can enter this on any plan, but only Premium applies it when picking outfits.",
  "Тип фігури впливає на крій і пропорції в образі, кольоротип — на поєднання кольорів.":
    "Body shape drives the cut and proportions of an outfit; colour season drives how colours are combined.",
  "Фігуру та кольоротип збережено, але враховує їх у підборі лише Premium.":
    "Your body shape and colour season are saved, but only Premium applies them when picking.",
  "Пісочний годинник":"Hourglass","Груша":"Pear","Яблуко":"Apple","Прямокутник":"Rectangle",
  "Перевернутий трикутник":"Inverted triangle","Трапеція":"Trapezoid","Трикутник":"Triangle","Овал":"Oval",
  "Плечі й стегна врівні, талія виражена":"Shoulders and hips level, waist defined",
  "Стегна помітно ширші за плечі":"Hips noticeably wider than shoulders",
  "Об'єм у талії, стрункі ноги":"Volume at the waist, slim legs",
  "Плечі, талія й стегна приблизно однакові":"Shoulders, waist and hips roughly equal",
  "Плечі ширші за стегна":"Shoulders wider than hips",
  "Плечі помітно ширші за талію":"Shoulders noticeably wider than the waist",
  "Талія ширша за плечі":"Waist wider than the shoulders",
  "Основний об'єм у поясі":"Most of the volume around the waist",
  "Плечі й талія приблизно однакові":"Shoulders and waist roughly equal",
  "Поки не знаю":"Not sure yet",
  "Теплі світлі відтінки: корал, персик, теплий беж":"Warm light shades: coral, peach, warm beige",
  "Холодні приглушені: пудровий, лавандовий, димчастий":"Cool muted shades: powder, lavender, smoky grey",
  "Теплі глибокі: гірчичний, теракота, хакі":"Warm deep shades: mustard, terracotta, khaki",
  "Холодні контрастні: чорний, білий, яскравий синій":"Cool high-contrast: black, white, vivid blue",
  "Орієнтуватимемось лише на ваші улюблені кольори":"We'll go by your favourite colours alone",

  /* Анкета стилю */
  "Які стилі вам до душі?":"Which styles appeal to you?",
  "Можна обрати кілька — застосунок на цьому сфокусується.":"Pick several — the app will focus on them.",
  "Можна обрати кілька — наприклад, базу й акценти.":"Pick several — a base and some accents, for instance.",
  "Можна обрати кілька.":"You can pick several.",
  "Які кольори носите найчастіше?":"Which colours do you wear most?",
  "Нейтральні":"Neutrals","Темні":"Dark","Яскраві":"Bright","Пастельні":"Pastels","Земляні":"Earthy",
  "Одноколірне чи з візерунком?":"Plain or patterned?",
  "Одноколірне":"Plain","Смужка":"Stripes","Клітинка":"Check","Горошок":"Polka dots",
  "Квіти":"Florals","Принт і графіка":"Prints and graphics",
  "Комфорт чи вигляд?":"Comfort or looks?",
  "Комфорт понад усе":"Comfort above all","Вигляд важливіший":"Looks matter more","Шукаю баланс":"Somewhere in between",
  "Чесна відповідь зробить поради реалістичними.":"An honest answer keeps the advice realistic.",
  "Любите експерименти в одязі?":"Do you like experimenting with clothes?",
  "Так, люблю сміливі рішення":"Yes, I like bold choices","Ні, тримаюся базового":"No, I stick to the basics",
  "Іноді":"Sometimes",
  "Від цього залежить, наскільки сміливі будуть образи.":"This decides how daring the outfits get.",
  "Що вас найбільше дратує?":"What frustrates you most?",
  "Довго збираюся вранці":"Mornings take too long",
  "Не знаю, що з чим поєднується":"I don't know what goes with what",
  "Купую зайве":"I buy things I don't need",
  "Це задасть загальний тон рекомендацій.":"This sets the overall tone of the recommendations.",
  "Мінімалізм":"Minimalism","Класика":"Classic","Романтичний":"Romantic","Бохо":"Boho",

  /* Тариф */
  "Безкоштовний тариф":"Free plan","У вас Premium ✨":"You're on Premium ✨",
  "Ви на безкоштовному тарифі":"You're on the free plan",
  "грн / міс":"UAH / month","грн / місяць":"UAH / month","грн за рік —":"UAH a year —",
  "Спробувати Premium (демо)":"Try Premium (demo)",
  "Повернутися на безкоштовний (демо)":"Back to the free plan (demo)",
  "Premium увімкнено (демо) ✨":"Premium enabled (demo) ✨",
  "Це демонстрація: оплата не підключена, платіжні дані не потрібні. У робочій версії тут буде оплата через платіжний сервіс.":
    "This is a demo: payment is not wired up and no card details are needed. A production version would take payment through a payment provider.",
  "Образи без денного ліміту, підбір під вашу фігуру та кольоротип і функції, які економлять гроші на покупках.":
    "Outfits with no daily limit, picking that accounts for your body shape and colour season, and features that save you money when shopping.",
  "«Купувати чи ні?» з фото з магазину":"\"Worth buying?\" from a photo in the shop",
  "«Купувати чи ні?» — функція Premium: сфотографуйте річ у магазині, і AI порівняє її з вашим гардеробом.":
    "\"Worth buying?\" is a Premium feature: photograph an item in the shop and the AI compares it with your wardrobe.",
  "Примірка образів на вашому фото":"Trying outfits on your own photo",
  "Розумна валіза для поїздок":"A smart suitcase for trips",
  "Підбір під тип фігури та кольоротип":"Picking that accounts for body shape and colour season",

  /* Що докупити */
  "Що докупити":"What to buy next",
  "AI знайде речі, яких бракує саме вашому гардеробу, і покаже, де їх шукати.":
    "The AI finds what your wardrobe is missing and shows you where to look for it.",
  "Максимальна ціна однієї речі, грн":"Maximum price per item, UAH",
  "Підібрати речі":"Find items","Підібрати, чого бракує":"Find what's missing",
  "Знайти в магазинах":"Search the shops",
  "Не вдалося підібрати. Спробуйте ще раз.":"Nothing could be picked. Try again.",

  /* Купувати чи ні */
  "Купувати чи ні?":"Worth buying?",
  "Сфотографуйте річ у магазині — AI порівняє її з вашим гардеробом і скаже, скільки нових образів вона додасть.":
    "Photograph an item in the shop — the AI compares it with your wardrobe and says how many new outfits it would add.",
  "Фото речі з магазину":"Photo of the item in the shop",
  "Оцінити покупку":"Assess the purchase","Оцінити ще раз":"Assess again",
  "Перерахувати з новою ціною":"Recalculate with the new price",
  "Впишіть ціну (якщо знаєте) і натисніть «Оцінити покупку».":"Enter the price (if you know it) and press \"Assess the purchase\".",
  "Спершу додайте фото речі.":"Add a photo of the item first.",
  "Варто купити":"Worth buying","Подумайте":"Think it over","Краще пропустити":"Better to skip it",

  /* Валіза */
  "Розумна валіза":"Smart suitcase","Спакувати валізу":"Pack the suitcase","Скласти валізу":"Pack it",
  "Куди їдете":"Where you're going",
  "Поїздка на кілька днів? AI складе образи за прогнозом погоди й мінімумом речей.":
    "A trip of a few days? The AI builds outfits from the forecast using as few items as possible.",
  "AI подивиться прогноз погоди й складе образи на кожен день з мінімальної кількості речей.":
    "The AI checks the forecast and builds an outfit for each day from as few items as possible.",
  "речей у валізі":"items packed",

  /* Ключ і помилки AI */
  "API-ключ Gemini":"Gemini API key","Ключ":"Key","Видалити ключ":"Delete key",
  "Ключ збережено, перевіряю моделі…":"Key saved, checking the models…",
  "Ключ порожній":"The key is empty",
  "Безкоштовний ключ можна отримати на aistudio.google.com у розділі Get API key. Ключ зберігається лише у вашому браузері й надсилається тільки до Google.":
    "You can get a free key at aistudio.google.com under Get API key. The key is stored only in your browser and is sent to Google alone.",
  "Швидкий режим":"Fast mode",
  "Легша модель: відповідь за кілька секунд замість півхвилини. Поради трохи простіші. Вмикайте, якщо AI часто не встигає.":
    "A lighter model: an answer in seconds rather than half a minute. The advice is a little simpler. Turn it on if the AI often runs out of time.",
  "Швидкий режим увімкнено":"Fast mode on","Швидкий режим вимкнено":"Fast mode off",
  "Версія застосунку:":"App version:",
  "Google не повернув жодної доступної моделі. Перевірте ключ.":"Google returned no available model. Check the key.",
  "Спершу додайте API-ключ (кнопка 🔑 угорі).":"Add an API key first (the 🔑 button at the top).",
  "API-ключ не підходить. Перевірте його (кнопка 🔑 угорі).":"That API key doesn't work. Check it (the 🔑 button at the top).",
  "Денний ліміт безкоштовних запитів вичерпано. Спробуйте завтра або скористайтеся іншим ключем.":
    "The daily free-request limit is used up. Try tomorrow, or use a different key.",
  "Зачекайте хвилину.":"Wait a minute.",
  "Не вдалося знайти доступну модель. Перевірте ключ і інтернет.":"No available model could be found. Check the key and your connection.",
  "Модель не повернула зображення. Примірка доступна не на всіх тарифах.":"The model returned no image. Try-on isn't available on every plan.",
  "API відхилив запит. Відкрийте консоль браузера (F12) — там буде причина.":"The API rejected the request. Open the browser console (F12) for the reason.",
  "AI не зміг обробити цей запит. Спробуйте інше фото або умови.":"The AI could not handle this request. Try another photo or different conditions.",
  "AI відповів у незрозумілому форматі. Спробуйте ще раз.":"The AI replied in a format we couldn't read. Try again.",
  "Зупинено.":"Stopped.",
  "AI не встиг відповісти навіть у швидкому режимі. Схоже, сервери Google зараз перевантажені — спробуйте за кілька хвилин.":
    "The AI ran out of time even in fast mode. Google's servers look busy — try again in a few minutes.",
  "AI не встиг відповісти — спробував дві моделі. Натисніть ще раз, або відкрийте 🔑 і увімкніть «Швидкий режим»: відповідь приходитиме за кілька секунд.":
    "The AI ran out of time — two models were tried. Press again, or open 🔑 and turn on Fast mode for answers in seconds.",
  "Немає з'єднання з AI. Перевірте інтернет або вимкніть VPN чи блокувальник реклами для цієї сторінки.":
    "No connection to the AI. Check your internet, or switch off a VPN or ad blocker for this page.",
  "Не вдалося отримати відповідь від AI. Спробуйте ще раз.":"No answer could be obtained from the AI. Try again.",
  "Можна пробувати знову.":"You can try again.","Неочікувана помилка":"Unexpected error",
  "швидка":"fast","основна":"main","примірка":"try-on","примірка недоступна":"try-on unavailable",
  "Сховище браузера переповнене. Видаліть кілька фото або речей.":"Browser storage is full. Remove a few photos or items.",
  "SmartWardrobe встановлено на пристрій":"SmartWardrobe installed on your device",

  /* Налаштування */
  "Вигляд і мова":"Appearance and language",
  "Мова інтерфейсу":"Interface language",
  "Тема оформлення":"Theme",
  "Як у системі":"Match system","Світла":"Light","Темна":"Dark",
  "Розмір тексту":"Text size","Менший":"Smaller","Звичайний":"Normal","Більший":"Larger",
  "Шрифт заголовків":"Heading font","Серифний":"Serif","Без засічок":"Sans-serif",
  "Про застосунок":"About the app",
  "Налаштування вигляду зберігаються у цьому браузері й не впливають на ваш гардероб.":
    "Appearance settings are stored in this browser and don't affect your wardrobe.",
  "Мова змінює і підписи в застосунку, і мову, якою відповідає AI.":
    "The language changes both the app's labels and the language the AI answers in.",
  "Що це таке":"What this is",
  "SmartWardrobe — навчальний прототип застосунку, який оцифровує гардероб і щодня збирає образи з ваших власних речей.":
    "SmartWardrobe is a student prototype that digitises a wardrobe and builds outfits from your own clothes every day.",
  "Як це працює":"How it works",
  "Розпізнавання речей, підбір образів і поради щодо покупок виконує модель Gemini від Google. Погоду дає безкоштовний сервіс Open-Meteo.":
    "Item recognition, outfit picking and shopping advice are done by Google's Gemini model. The weather comes from the free Open-Meteo service.",
  "Дані та приватність":"Data and privacy",
  "Гардероб, фото й API-ключ зберігаються лише у вашому браузері. Сервера немає: дані нікуди не надсилаються, окрім самих запитів до AI.":
    "Your wardrobe, photos and API key are stored only in your browser. There is no server: nothing is sent anywhere apart from the AI requests themselves.",
  "Обмеження прототипу":"Prototype limits",
  "Оплата Premium не підключена — тариф перемикається демо-кнопкою. Посилання на магазини ведуть у пошук товарів, а не до конкретних карток.":
    "Premium payment is not wired up — the plan is switched with a demo button. Shop links lead to a product search rather than to specific listings.",
  "Проєкт":"Project",
  "Курсова робота з предмета «Основи підприємництва та бізнес-планування в ІТ».":
    "Coursework for the subject \"Foundations of Entrepreneurship and Business Planning in IT\".",
  "Скинути налаштування вигляду":"Reset appearance settings",
  "Налаштування скинуто":"Settings reset",
  "Мову змінено":"Language changed",

  /* Приклад гардеробу (ті самі назви йдуть у запити до AI) */
  "біла футболка":"white t-shirt","блакитна сорочка":"light blue shirt","сірий светр":"grey jumper",
  "чорний худі":"black hoodie","чорна сукня":"black dress","спідниця міді":"midi skirt",
  "джинси прямого крою":"straight-leg jeans","чорні брюки":"black trousers","тренч":"trench coat",
  "пуховик":"puffer jacket","білі кросівки":"white trainers","чорні лофери":"black loafers",
  "шкіряна сумка":"leather bag","сіре поло":"grey polo shirt","темно-синій светр":"navy jumper",
  "сірі брюки":"grey trousers","чорні чінос":"black chinos","піджак однобортний":"single-breasted blazer",
  "куртка-бомбер":"bomber jacket","чорні дербі":"black derby shoes","шкіряний ремінь":"leather belt",
  "годинник на шкіряному ремінці":"watch on a leather strap",
  "білий":"white","чорний":"black","сірий":"grey","синій":"blue","блакитний":"light blue",
  "темно-синій":"navy","бежевий":"beige","коричневий":"brown","оливковий":"olive","пісочний":"sand",

  /* Різне */
  "Спершу оцифруйте хоча б 4 речі":"Digitise at least 4 items first",
  "поки порожньо":"empty for now",
  "У гардеробі":"Your wardrobe has",
  "інакше порівнювати нема з чим":"otherwise there's nothing to compare with",
  "Для підбору потрібно хоча б 3 речі":"At least 3 items are needed to pick an outfit"
};

/* ---------- Правила для текстів із числами та іменами ---------- */
/* Точний словник не вміє покривати «Вдягали 12 разів», тому для таких
   рядків описуємо шаблон. Перший збіг виграє. */
const EN_RULES=[
  [/^(.+) · (\d+)$/,                       (m,a,n)=>`${tr(a)} · ${n}`],
  [/^(\d+) грн за носіння$/,               (m,n)=>`${n} UAH per wear`],
  [/^Вдягали (\d+) разів, вартість одного носіння (\d+) грн$/, (m,a,b)=>`Worn ${a} times · ${b} UAH per wear`],
  [/^Вдягали (\d+) разів$/,                (m,n)=>`Worn ${n} times`],
  [/^\+(\d+) балів$/,                      (m,n)=>`+${n} points`],
  [/^(\d+) балів$/,                        (m,n)=>`${n} points`],
  [/^(\d+) балів · до рівня (.+) ще (\d+)$/,(m,p,lv,r)=>`${p} points · ${r} more to reach ${lv}`],
  [/^Записано\. Гарного дня! \+(\d+) балів$/,(m,n)=>`Noted. Have a good day! +${n} points`],
  [/^Профіль стилю готовий\. \+(\d+) балів$/,(m,n)=>`Your style profile is ready. +${n} points`],
  [/^Обрано (\d+) з (\d+)\. У Premium — до (\d+) стилів\.$/,(m,a,b,c)=>`Selected ${a} of ${b}. Premium allows up to ${c} styles.`],
  [/^У Premium — до (\d+) стилів\.$/,      (m,n)=>`Premium allows up to ${n} styles.`],
  [/^Гардероб без обмежень, (\d+) образи на день \(сьогодні лишилось (\d+)\) і (\d+) стиль в анкеті\. Premium відкриває більше:$/,
    (m,a,b,c)=>`No limit on items, ${a} outfits a day (${b} left today) and ${c} style in the questionnaire. Premium unlocks more:`],
  [/^Образи без ліміту, підбір під фігуру та кольоротип, до (\d+) стилів в анкеті — усі функції відкриті\.$/,
    (m,n)=>`Unlimited outfits, picking by body shape and colour season, up to ${n} styles in the questionnaire — every feature is open.`],
  [/^Образи без денного ліміту замість (\d+) на день$/,(m,n)=>`Outfits with no daily limit instead of ${n} a day`],
  [/^До (\d+) стилів в анкеті замість (\d+)$/,(m,a,b)=>`Up to ${a} styles in the questionnaire instead of ${b}`],
  [/^Усі (\d+) поради «що докупити» замість (\d+)$/,(m,a,b)=>`All ${a} "what to buy" suggestions instead of ${b}`],
  [/^або (\d+) грн за рік — це (\d+) грн \/ міс$/,(m,a,b)=>`or ${a} UAH a year — that's ${b} UAH a month`],
  [/^Premium за (\d+) грн \/ міс$/,        (m,n)=>`Premium for ${n} UAH / month`],
  [/^Безкоштовний тариф — (\d+) образи на день, і сьогодні вони вже використані\. Premium знімає ліміт\.$/,
    (m,n)=>`The free plan gives ${n} outfits a day and today's are used up. Premium removes the limit.`],
  [/^Моделі: (.+)$/,                       (m,rest)=>`Models: ${rest.replace(/\((швидка|основна|примірка|примірка недоступна)\)/g,(x,w)=>"("+tr(w)+")")}`],
  [/^Знайти образи з (.+)$/,               (m,n)=>`Find outfits with ${tr(n)}`],
  [/^(.+), редагувати$/,                   (m,n)=>`${tr(n)}, edit`],
  [/^Готово, (.+)!$/,                      (m,n)=>`All set, ${n}!`],
  [/^Профіль: (.+)$/,                      (m,n)=>`Profile: ${n}`],
  [/^Чудово: усі речі були в ділі за останні (\d+) днів\.$/,(m,n)=>`Nice — everything has been worn in the last ${n} days.`],
  [/^AI підбере (\d+) річ, яка відкриє найбільше нових образів разом з тим, що у вас уже є\.$/,
    (m,n)=>`The AI will suggest ${n} item that opens up the most new outfits alongside what you already own.`],
  [/^AI підбере (\d+) речі, які відкриють найбільше нових образів разом з тим, що у вас уже є\.$/,
    (m,n)=>`The AI will suggest ${n} items that open up the most new outfits alongside what you already own.`],
  [/^AI підбере речі, які відкриють найбільше нових образів разом з тим, що у вас уже є\.$/,
    ()=>`The AI will suggest items that open up the most new outfits alongside what you already own.`],
  [/^Безкоштовно показуємо (\d+) пораду\. Premium відкриває всі (\d+) і фільтр за ціною\.$/,
    (m,a,b)=>`The free plan shows ${a} suggestion. Premium opens all ${b} and the price filter.`],
  [/^Оцифруйте (\d+) речей$/,              (m,n)=>`Digitise ${n} items`],
  [/^Оживіть (\d+) забуті речі$/,          (m,n)=>`Revive ${n} forgotten items`],
  [/^(\d+) образів з однією річчю$/,       (m,n)=>`${n} outfits around one item`],
  [/^(\d+) днів без повторення образу$/,   (m,n)=>`${n} days without repeating an outfit`],
  [/^з (\d+)$/,                            (m,n)=>`of ${n}`],
  [/^Дешевше за (\d+) грн таку річ знайти важко — пошук усе одно покаже найдешевші пропозиції\.$/,
    (m,n)=>`Finding one under ${n} UAH is hard — the search will still show the cheapest offers.`],
  [/^(.+) — (\d+) грн$/,                   (m,a,n)=>`${tr(a)} — ${n} UAH`],
  [/^(.+) · середня річ у вашому гардеробі (\d+) грн$/,(m,a,n)=>`${tr(a)} · your average item costs ${n} UAH`],
  [/^(.+): (-?\d+°), (.+)$/,               (m,city,t,w)=>`${city}: ${t}, ${tr(w)}`],
  [/^([+-]?\d+°), (.+), (.+)$/,            (m,t,w,ev)=>`${t}, ${tr(w)}, ${tr(ev)}`],
  [/^Спершу оцифруйте хоча б (\d+) речі, інакше нема з чим порівнювати\.$/,
    (m,n)=>`Digitise at least ${n} items first, otherwise there's nothing to compare with.`],
  [/^У гардеробі поки порожньо\.\s*Додайте ще (\d+) речі — інакше порівнювати нема з чим\.$/,
    (m,n)=>`Your wardrobe is empty. Add ${n} more items — otherwise there's nothing to compare with.`],
  [/^У гардеробі лише (\d+) (річ|речі)\.\s*Додайте ще (\d+) (річ|речі) — інакше порівнювати нема з чим\.$/,
    (m,a,x,b)=>`Your wardrobe has only ${a} item${a==="1"?"":"s"}. Add ${b} more — otherwise there's nothing to compare with.`],
  [/^Порада: (.+)$/,                       (m,t)=>`Tip: ${t}`],
  [/^Усі доступні моделі зараз перевантажені — застосунок спробував (\d+) модел(і|ей)\./,
    (m,n)=>`All available models are busy right now — the app tried ${n}.`]
];

/* ---------- Переклад одного рядка ---------- */
function tr(s){
  if(LANG==="uk"||!s)return s;
  const t=s.trim();
  if(!t)return s;
  const pad=[s.slice(0,s.indexOf(t[0])),s.slice(s.indexOf(t[0])+t.length)];
  let out=EN[t];
  if(out===undefined){
    for(const [re,fn] of EN_RULES){
      const m=t.match(re);
      if(m){out=fn(...m);break}
    }
  }
  // «сонячно» → шукаємо «Сонячно» і повертаємо з малої літери
  if(out===undefined&&/^[а-яіїєґ]/.test(t)){
    const cap=EN[t[0].toUpperCase()+t.slice(1)];
    if(cap!==undefined)out=cap[0].toLowerCase()+cap.slice(1);
  }
  return out===undefined?s:pad[0]+out+pad[1];
}
/** Переклад рядка з коду (назви демо-речей, тексти для AI). */
const T=s=>tr(s);

/* ---------- Переклад уже намальованої сторінки ---------- */
const I18N_ATTRS=["placeholder","aria-label","title"];
let i18nBusy=false;

function trText(n){
  if(n.__out===undefined||n.nodeValue!==n.__out)n.__uk=n.nodeValue;
  const out=LANG==="uk"?n.__uk:tr(n.__uk);
  if(n.nodeValue!==out)n.nodeValue=out;
  n.__out=out;
}
function trAttrs(el){
  if(!el.getAttribute)return;
  el.__i18n=el.__i18n||{};
  for(const a of I18N_ATTRS){
    const cur=el.getAttribute(a);
    if(cur===null)continue;
    const st=el.__i18n[a];
    if(!st||st.out!==cur)el.__i18n[a]={uk:cur};
    const uk=el.__i18n[a].uk;
    const out=LANG==="uk"?uk:tr(uk);
    if(cur!==out)el.setAttribute(a,out);
    el.__i18n[a].out=out;
  }
}
function trNode(node){
  if(node.nodeType===3)return trText(node);
  if(node.nodeType!==1)return;
  if(node.closest&&node.closest("script,style"))return;
  trAttrs(node);
  node.querySelectorAll&&node.querySelectorAll("*").forEach(trAttrs);
  const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  let n;while(n=w.nextNode())trText(n);
}
/** Перекласти всю сторінку (або її частину) під поточну мову. */
function applyLang(root){
  i18nBusy=true;
  try{
    document.documentElement.lang=LANG;
    trNode(root||document.body);
  }finally{i18nBusy=false}
}

/* Нові й змінені вузли перекладаємо автоматично: інакше довелося б
   пам'ятати про переклад у кожному місці, де JS малює розмітку. */
function watchLang(){
  new MutationObserver(ms=>{
    if(i18nBusy)return;
    i18nBusy=true;
    try{
      for(const m of ms){
        if(m.type==="characterData")trText(m.target);
        else if(m.type==="attributes")trAttrs(m.target);
        else m.addedNodes.forEach(trNode);
      }
    }finally{i18nBusy=false}
  }).observe(document.body,{childList:true,subtree:true,characterData:true,
    attributes:true,attributeFilter:I18N_ATTRS});
}

function setLang(code){
  if(code!=="en"&&code!=="uk")return;
  LANG=code;
  try{localStorage.setItem(LANG_LS,code)}catch(e){}
  applyLang();
}
