const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const lessons = {
  phishing: {title:"Фишинг и обман",text:"Фишинг — это попытка обманом заставить человека раскрыть данные, перейти по опасной ссылке или выполнить нежелательное действие. Сообщение может выглядеть так, будто его отправил знакомый сервис.",tips:["Проверяй адрес отправителя и домен сайта, а не только название.","Не торопись из-за угроз блокировки или обещания неожиданного выигрыша.","Не сообщай пароли и коды подтверждения в ответ на сообщения.","Если сомневаешься — открой официальный сайт самостоятельно, не по ссылке из письма."]},
  passwords: {title:"Надёжные пароли",text:"Хороший пароль должен быть достаточно длинным, уникальным для каждого сервиса и не содержать очевидных личных сведений. Повторное использование одного пароля повышает риск сразу для нескольких аккаунтов.",tips:["Используй длинные уникальные пароли или парольные фразы.","Не используй имя, дату рождения или простые последовательности.","Рассмотри менеджер паролей для безопасного хранения.","Включай многофакторную аутентификацию там, где она доступна."]},
  mfa: {title:"Многофакторная аутентификация",text:"Многофакторная аутентификация (MFA) добавляет к паролю дополнительное подтверждение входа. Даже если пароль станет известен постороннему, дополнительный фактор может помочь защитить аккаунт.",tips:["Включай MFA в важных аккаунтах.","Никому не сообщай одноразовые коды подтверждения.","Не подтверждай запрос на вход, который ты сам не инициировал.","Сохраняй резервные способы восстановления в безопасном месте."]},
  privacy: {title:"Личные данные",text:"Личные данные — это информация, по которой можно узнать человека или связаться с ним. Чем больше открытой информации о тебе, тем проще посторонним составить представление о твоей жизни.",tips:["Проверь настройки приватности в социальных сетях.","Не публикуй адрес, документы, номера и расписание в открытом доступе.","Ограничивай доступ приложений к камере, микрофону и геолокации.","С осторожностью относись к незнакомым людям и неожиданным просьбам."]}
};
$$("[data-lesson]").forEach(btn=>btn.addEventListener("click",()=>{
  const lesson=lessons[btn.dataset.lesson]; if(!lesson)return;
  $("#lessonTitle").textContent=lesson.title;$("#lessonText").textContent=lesson.text;
  $("#lessonTips").innerHTML=lesson.tips.map(t=>`<li>${t}</li>`).join("");
  $("#lessonPanel").hidden=false;$("#lessonPanel").scrollIntoView({behavior:"smooth",block:"nearest"});
}));
$("#lessonClose").addEventListener("click",()=>$("#lessonPanel").hidden=true);

const scenarios=[
 {sender:"Cloud Account",address:"security@cloud-account.example",avatar:"C",subject:"Вход в аккаунт",text:"Мы заметили новый вход в ваш аккаунт. Если это были вы, дополнительных действий не требуется. Если нет — самостоятельно откройте приложение или официальный сайт и проверьте активные сеансы.",link:"Ссылка в сообщении отсутствует",answer:"safe",why:"В сообщении нет ссылки для перехода, требования сообщить пароль или код. Но даже такое уведомление стоит проверять через официальное приложение или сайт, а не отвечать на него."},
 {sender:"Prize Center",address:"winner@bonus-gift.example",avatar:"P",subject:"Вы выиграли новый смартфон!",text:"Поздравляем! Вы стали случайным победителем. Заберите приз в течение 10 минут, иначе он перейдёт другому участнику. Для получения укажите данные аккаунта и подтвердите вход.",link:"bonus-gift.example/claim-now",answer:"suspicious",why:"Неожиданный приз, искусственная срочность и запрос данных аккаунта — тревожные признаки. Не переходи по ссылке и не вводи личные данные."},
 {sender:"School Portal",address:"info@school-portal.example",avatar:"S",subject:"Новое объявление",text:"В электронном журнале опубликовано новое объявление. Чтобы прочитать его, открой привычное приложение или введи адрес школьного портала самостоятельно.",link:"Ссылка не приложена",answer:"safe",why:"Текст не требует секретных данных и предлагает самостоятельно открыть привычный сервис. Всё равно проверяй источник уведомления и используй известный адрес."},
 {sender:"Account Team",address:"support.account-check.example@mail.test",avatar:"A",subject:"Аккаунт будет ограничен",text:"Ваш аккаунт будет временно ограничен. Срочно перейдите по ссылке и введите пароль и код из SMS, чтобы отменить ограничение. Не откладывайте!",link:"account-check.example/verify",answer:"suspicious",why:"Сообщение давит на срочность и просит ввести пароль вместе с кодом подтверждения. Это сильные признаки фишинга. Не используй ссылку; проверь состояние аккаунта через официальный сайт."}
];
let scenarioIndex=0, scenarioDone=false;
function renderScenario(){
 const s=scenarios[scenarioIndex];scenarioDone=false;
 $("#scenarioCount").textContent=String(scenarioIndex+1).padStart(2,"0");
 $("#scenarioProgress").style.width=`${(scenarioIndex+1)/scenarios.length*100}%`;
 $("#senderName").textContent=s.sender;$("#senderAddress").textContent=s.address;$("#senderAvatar").textContent=s.avatar;
 $("#messageSubject").textContent=s.subject;$("#messageText").textContent=s.text;$("#messageLink").textContent=s.link;
 $("#scenarioFeedback").hidden=true;$("#nextScenario").hidden=true;
 $$(".answer-option").forEach(b=>{b.disabled=false;b.style.borderColor="";});
 $("#nextScenario").textContent=scenarioIndex===scenarios.length-1?"Пройти заново ↻":"Следующая ситуация →";
}
$$(".answer-option").forEach(btn=>btn.addEventListener("click",()=>{
 if(scenarioDone)return;scenarioDone=true;
 const s=scenarios[scenarioIndex],correct=btn.dataset.answer===s.answer;
 $$(".answer-option").forEach(b=>{b.disabled=true;if(b===btn)b.style.borderColor=correct?"#55d6a0":"#e5a078";});
 const feedback=$("#scenarioFeedback");feedback.className=`feedback ${correct?"correct":"wrong"}`;
 feedback.textContent=(correct?"Верно! ":"Не совсем. ")+s.why;feedback.hidden=false;$("#nextScenario").hidden=false;
}));
$("#nextScenario").addEventListener("click",()=>{scenarioIndex=(scenarioIndex+1)%scenarios.length;renderScenario();});
renderScenario();

const passwordInput=$("#passwordInput");
function evaluatePassword(value){
 const checks={length:value.length>=12,upper:/[a-z]/.test(value)&&/[A-ZА-ЯЁ]/.test(value),number:/\d/.test(value),symbol:/[^A-Za-zА-Яа-яЁё0-9]/.test(value),common:value.length>0&&!/(1234|qwerty|password|пароль|1111|0000)/i.test(value)};
 $$("[data-check]").forEach(el=>{const ok=checks[el.dataset.check];el.classList.toggle("passed",ok);$("span",el).textContent=ok?"✓":"○";});
 let score=Object.values(checks).filter(Boolean).length;
 if(!value)score=0;
 const labels=["Нет данных","Очень просто","Слабый пример","Средний пример","Хороший пример","Более сложный пример"];
 $("#strengthLabel").textContent=labels[score];
 $$("#strengthBars i").forEach((bar,i)=>{bar.style.background=i<score?["#e58c78","#e5b078","#d7ce78","#76cda8","#68d7e8"][score-1]:"#2a3851";});
}
passwordInput.addEventListener("input",()=>evaluatePassword(passwordInput.value));
$("#clearPassword").addEventListener("click",()=>{passwordInput.value="";evaluatePassword("");passwordInput.focus();});
evaluatePassword("");

const questions=[
 {q:"Тебе пришло сообщение о неожиданном выигрыше с просьбой срочно перейти по ссылке. Что лучше сделать?",a:["Перейти, пока предложение действует","Не переходить и проверить информацию через официальный источник","Переслать сообщение друзьям"],correct:1,why:"Неожиданный выигрыш и срочность часто используются для давления. Проверяй предложения через независимый официальный источник."},
 {q:"Какой пароль лучше выбрать для важного аккаунта?",a:["12345678","Один короткий пароль для всех сайтов","Длинный уникальный пароль или парольная фраза"],correct:2,why:"Длина и уникальность важны. Не используй один пароль на разных сервисах."},
 {q:"Что такое многофакторная аутентификация (MFA)?",a:["Дополнительное подтверждение входа помимо пароля","Программа для ускорения интернета","Способ сделать пароль короче"],correct:0,why:"MFA использует дополнительный фактор подтверждения и помогает защитить аккаунт."},
 {q:"Незнакомец просит прислать код из SMS «для проверки». Как поступить?",a:["Отправить, если он вежливо попросил","Не сообщать код никому","Опубликовать код в чате"],correct:1,why:"Коды подтверждения предназначены только для тебя. Не передавай их другим людям."},
 {q:"Как безопаснее открыть сайт нужного сервиса?",a:["Нажать любую ссылку из сообщения","Найти адрес самостоятельно или открыть официальное приложение","Открыть ссылку из случайного комментария"],correct:1,why:"Самостоятельный переход на известный официальный адрес снижает риск попасть на поддельный сайт."},
 {q:"Что может быть признаком фишинга?",a:["Неожиданная срочная просьба ввести пароль по ссылке","Обычное сообщение без просьб и ссылок","Наличие логотипа компании"],correct:0,why:"Срочность, подозрительные ссылки и запрос секретных данных — важные тревожные признаки."},
 {q:"Зачем устанавливать обновления операционной системы и приложений?",a:["Только чтобы изменить внешний вид","Они могут исправлять ошибки и уязвимости безопасности","Чтобы увеличить количество рекламы"],correct:1,why:"Обновления часто содержат исправления безопасности, поэтому важно устанавливать их из официальных источников."},
 {q:"Как лучше поступить с настройками приватности в социальной сети?",a:["Оставить все данные открытыми","Проверить, кто видит публикации и личную информацию","Публиковать документы для подтверждения личности"],correct:1,why:"Ограничивай доступ к личной информации и регулярно проверяй настройки приватности."},
 {q:"Что делать, если сообщение якобы от банка просит сообщить пароль?",a:["Ответить, если логотип выглядит настоящим","Не сообщать пароль и связаться с банком через официальный канал","Отправить пароль, но без имени"],correct:1,why:"Пароли и коды нельзя сообщать в ответ на сообщения. Свяжись с организацией по официальным контактам."},
 {q:"Можно ли считать сайт безопасным только потому, что у него есть значок замка в адресной строке?",a:["Да, замок гарантирует честность сайта","Нет, он указывает на защищённое соединение, но не доказывает надёжность самого сайта","Да, если сайт красиво оформлен"],correct:1,why:"Защищённое соединение не гарантирует, что сайт настоящий или заслуживает доверия. Проверяй домен и источник."}
];
let quizIndex=0,quizScore=0,answered=false,wrongTopics=[];
function renderQuestion(){
 const q=questions[quizIndex];answered=false;
 $("#quizNumber").textContent=`${String(quizIndex+1).padStart(2,"0")} / 10`;
 $("#quizProgress").style.width=`${(quizIndex)/questions.length*100}%`;
 $("#quizQuestion").textContent=q.q;$("#quizExplanation").hidden=true;$("#quizNext").hidden=true;
 $("#quizNext").textContent=quizIndex===questions.length-1?"Посмотреть результат":"Следующий вопрос →";
 $("#quizOptions").innerHTML=q.a.map((a,i)=>`<button class="quiz-option" data-index="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("");
 $$(".quiz-option").forEach(btn=>btn.addEventListener("click",()=>{
   if(answered)return;answered=true;const chosen=Number(btn.dataset.index),correct=chosen===q.correct;
   if(correct)quizScore++;else wrongTopics.push(q.q);
   $$(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("selected");if(i===chosen&&!correct)b.style.borderColor="#e5a078";});
   $("#quizExplanation").textContent=(correct?"Верно. ":"Неверно. ")+q.why;$("#quizExplanation").hidden=false;$("#quizNext").hidden=false;
 }));
}
$("#quizNext").addEventListener("click",()=>{if(!answered)return;quizIndex++;if(quizIndex<questions.length)renderQuestion();else showResult();});
function showResult(){
 $("#quizShell").hidden=true;$("#quizResult").hidden=false;$("#quizProgress").style.width="100%";
 const percent=Math.round(quizScore/questions.length*100);
 $("#resultPoints").textContent=`${quizScore}/10`;$("#resultPercent").textContent=`${percent}%`;
 $("#resultTitle").textContent=percent>=80?"Отличная работа!":percent>=50?"Хорошее начало!":"Есть что повторить!";
 $("#resultText").textContent=percent>=80?"Ты хорошо усвоил основные правила цифровой безопасности. Продолжай применять их на практике.":percent>=50?"Ты уже знаешь часть правил. Повтори темы, в которых были ошибки, и попробуй ещё раз.":"Вернись к коротким урокам и пройди тренажёр ситуаций. Постепенно знания закрепятся.";
 $("#resultAdvice").textContent=wrongTopics.length?`Стоит повторить: ${wrongTopics.slice(0,3).join(" · ")}${wrongTopics.length>3?" и другие темы.":"."}`:"Ошибок нет — отличная работа! Повтори основные правила через некоторое время.";
}
function restartQuiz(){quizIndex=0;quizScore=0;answered=false;wrongTopics=[];$("#quizShell").hidden=false;$("#quizResult").hidden=true;renderQuestion();}
$("#restartQuiz").addEventListener("click",restartQuiz);
renderQuestion();

$("#menuToggle").addEventListener("click",()=>{const open=$("#nav").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));});
$$(".nav a").forEach(a=>a.addEventListener("click",()=>{$("#nav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}));
