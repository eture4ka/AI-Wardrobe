/* =========================================================
   SmartWardrobe — шар 6.5: налаштування вигляду
   Тема, розмір тексту, шрифт заголовків і мова.
   Усе зберігається окремо від гардеробу: це налаштування
   цього браузера, а не дані користувача.
   ========================================================= */

const UI={theme:"auto",size:"m",font:"serif"};
(()=>{
  try{Object.assign(UI,JSON.parse(localStorage.getItem(UI_LS)||"{}"))}catch(e){}
})();
const saveUI=()=>{try{localStorage.setItem(UI_LS,JSON.stringify(UI))}catch(e){}};

/** Застосувати тему, розмір і шрифт до сторінки. */
function applyUI(){
  const r=document.documentElement;
  // "auto" прибирає атрибут — тоді працює медіазапит prefers-color-scheme
  if(UI.theme==="auto")r.removeAttribute("data-theme");
  else r.dataset.theme=UI.theme;
  r.dataset.size=UI.size;
  r.dataset.font=UI.font;
  // колір рядка стану в телефоні має збігатися з фоном застосунку
  const dark=UI.theme==="dark"||(UI.theme==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.remove());
  const m=document.createElement("meta");
  m.name="theme-color";m.content=dark?"#1A1813":"#F2EEE5";
  document.head.appendChild(m);
}

/* ---------- Екран налаштувань ---------- */
const setEl=()=>$("#settings");

const chipsHTML=(opts,cur)=>opts.map(([v,l,e])=>
  `<button class="chip" data-set-val="${v}" aria-pressed="${v===cur}">${e?`<span class="em">${e}</span>`:""}${esc(l)}</button>`).join("");

function renderSettings(){
  $("#setLangRow").innerHTML=chipsHTML(LANGS,lang());
  $("#setThemeRow").innerHTML=chipsHTML(THEMES,UI.theme);
  $("#setSizeRow").innerHTML=chipsHTML(TEXT_SIZES,UI.size);
  $("#setFontRow").innerHTML=chipsHTML(HEAD_FONTS,UI.font);
  $("#setAbout").innerHTML=ABOUT.map(([h,t])=>`<div class="about-row"><b>${esc(h)}</b><p>${esc(t)}</p></div>`).join("")
    +`<div class="about-row"><b>Версія застосунку:</b><p>${esc(BUILD)}</p></div>`;
}

function openSettings(){renderSettings();setEl().hidden=false;document.body.style.overflow="hidden"}
function closeSettings(){setEl().hidden=true;document.body.style.overflow=""}

/* Один обробник на весь екран: усі перемикачі — це чипи з data-set-val. */
function wireSettings(){
  $("#setBtn").onclick=openSettings;
  $("#setClose").onclick=closeSettings;
  setEl().onclick=e=>{
    const b=e.target.closest("[data-set-val]");
    if(!b)return;
    const row=b.closest("[data-set]").dataset.set;
    const v=b.dataset.setVal;
    if(row==="lang"){setLang(v);toast(T("Мову змінено"))}
    else{UI[row]=v;saveUI();applyUI()}
    renderSettings();
  };
  $("#setReset").onclick=()=>{
    UI.theme="auto";UI.size="m";UI.font="serif";
    saveUI();applyUI();renderSettings();
    toast(T("Налаштування скинуто"));
  };
  // якщо тема «як у системі», реагуємо на зміну системної теми наживо
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{
    if(UI.theme==="auto")applyUI();
  });
}

applyUI();   // застосовуємо одразу, ще до першого малювання
