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

// Дополнительные ситуации для тренажёра
scenarios.push(
 {sender:"Delivery Notice",address:"parcel-update.example@mailer.test",avatar:"D",subject:"Не удалось доставить посылку",text:"Для повторной доставки подтвердите адрес и оплатите небольшую комиссию. Срок подтверждения — 15 минут.",link:"parcel-update.example/confirm",answer:"suspicious",why:"Неожиданная просьба об оплате и короткий срок создают давление. Проверь заказ через официальное приложение магазина или службы доставки."},
 {sender:"Team Calendar",address:"calendar@work-tools.example",avatar:"T",subject:"Приглашение на встречу",text:"Вам отправлено приглашение. Если вы не ожидали его, проверьте отправителя и детали события в приложении календаря. Не вводите пароль на сторонней странице.",link:"Вложенная ссылка отсутствует",answer:"unclear",why:"По одному тексту нельзя подтвердить подлинность приглашения. Нужно проверить, ожидал ли ты его, кто отправитель и куда ведут ссылки в самом приглашении."},
 {sender:"Account Security",address:"security@account.example",avatar:"A",subject:"Новый вход в аккаунт",text:"Уведомление о новом входе. Не переходите по ссылкам из неожиданных писем. Откройте настройки безопасности через официальное приложение и проверьте активные сеансы.",link:"Ссылки нет",answer:"safe",why:"Сообщение не просит раскрыть секретные данные и предлагает самостоятельно открыть приложение. Всё равно проверь фактический адрес отправителя."},
 {sender:"Photo Share",address:"share@photo-viewer.example",avatar:"P",subject:"Посмотри, это ты на фото?",text:"Знакомый аккаунт прислал короткое сообщение и ссылку на просмотр фотографии. Ты не ожидал файл и не уверен, что аккаунт действительно принадлежит знакомому.",link:"photo-viewer.example/view",answer:"unclear",why:"Даже знакомый аккаунт может быть скомпрометирован. Уточни у человека другим способом, отправлял ли он ссылку, и не вводи данные на неизвестной странице."}
);
renderScenario();

// Поиск и фильтрация базы знаний
const knowledgeCards = $$('.knowledge-card');
function filterKnowledge(){
 const query=($('#knowledgeSearch')?.value||'').trim().toLowerCase();
 const filter=$('.filter-chip.active')?.dataset.filter||'all';
 knowledgeCards.forEach(card=>{
  const matchText=(card.dataset.search+' '+card.innerText).toLowerCase().includes(query);
  const matchCategory=filter==='all'||card.dataset.category===filter;
  card.hidden=!(matchText&&matchCategory);
 });
}
$('#knowledgeSearch')?.addEventListener('input',filterKnowledge);
$$('.filter-chip').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter-chip').forEach(x=>x.classList.toggle('active',x===btn));filterKnowledge();}));
const articles={
 phishing:{tag:'СОЦИАЛЬНАЯ ИНЖЕНЕРИЯ',title:'Фишинг: обман, который начинается с доверия',blocks:[['Как это работает','Злоумышленник маскирует сообщение под уведомление банка, магазина, учебной платформы или знакомого человека. Цель — заставить адресата перейти по ссылке, открыть вложение, сообщить код или самостоятельно выполнить нужное действие.'],['На что обращать внимание','Проверяй точный адрес отправителя и домен сайта. Настораживают неожиданная срочность, угрозы блокировки, обещания приза, необычные просьбы и ссылки, не совпадающие с официальным адресом. Ошибки в тексте могут быть признаком, но грамотное письмо тоже может оказаться поддельным.'],['Что делать','Не отвечай на подозрительное сообщение и не открывай вложения. Перейди в сервис через официальное приложение или введи адрес самостоятельно. Если сообщение пришло якобы от знакомого, уточни у него другим каналом. При уже введённых данных смени пароль через официальный сайт, заверши неизвестные сеансы и включи MFA.'],['Главное правило','Не принимай решение под давлением. Настоящую проблему можно проверить независимо от ссылки или номера, которые прислал неизвестный отправитель.']]},
 leaks:{tag:'ПРИВАТНОСТЬ',title:'Утечки данных и цифровой след',blocks:[['Что может попасть в утечку','Это могут быть адреса электронной почты, номера телефонов, имена пользователей, хеши паролей, история заказов и другая информация. Состав утечки зависит от сервиса и обстоятельств инцидента.'],['Почему это важно','Даже отдельные сведения могут использоваться для убедительных мошеннических сообщений. Например, известное имя сервиса и часть личной информации делают поддельное обращение более правдоподобным.'],['Как снизить риск','Используй разные пароли, включай многофакторную аутентификацию, ограничивай публикацию личных данных и проверяй уведомления сервисов об инцидентах. Не переходи по ссылкам из писем о якобы утечке — открой сайт самостоятельно.'],['Если сервис сообщил об инциденте','Следуй официальным рекомендациям сервиса. Если пароль повторялся, замени его и на других сайтах. Проверь способы восстановления доступа и активные сеансы.']]},
 sql:{tag:'ВЕБ-БЕЗОПАСНОСТЬ',title:'SQL-инъекции: почему параметры важнее склеивания строк',blocks:[['Что такое SQL','SQL — язык, с помощью которого приложения обращаются к реляционным базам данных. Сайт может использовать его, например, чтобы найти запись пользователя или показать список товаров.'],['Откуда появляется уязвимость','Если приложение строит запрос объединением SQL-команды и необработанного пользовательского текста, граница между кодом и данными может исчезнуть. Это способно привести к изменению смысла запроса. В учебной демонстрации выше показана только идея — никакие команды не выполняются.'],['Как защищаются разработчики','Основной способ — параметризованные запросы или подготовленные выражения: структура SQL задаётся отдельно, а значения передаются как параметры. Дополнительно применяют проверку входных данных, минимальные права учётной записи базы, безопасную обработку ошибок и тестирование.'],['Что важно помнить','Фильтрация символов сама по себе не заменяет параметризацию. Не следует показывать пользователям подробные внутренние ошибки базы данных. Защиту нужно проверять в собственном тестовом окружении и в рамках разрешённого аудита.']]},
 malware:{tag:'ЗАЩИТА УСТРОЙСТВ',title:'Вредоносные файлы и программы',blocks:[['Как распространяются угрозы','Риск могут представлять неожиданные вложения, поддельные установщики, программы из неизвестных источников и расширения браузера с чрезмерными разрешениями. Внешний вид файла не гарантирует его безопасность.'],['Безопасная загрузка','Скачивай программы с официальных сайтов или из проверенных магазинов. Проверяй имя издателя, разрешения приложения и отзывы из независимых источников. Не отключай защиту устройства ради запуска неизвестного файла.'],['Обновления','Обновления операционной системы, браузера и приложений часто закрывают известные уязвимости. Включай автоматические обновления там, где это возможно, и создавай резервные копии важных файлов.']]},
 accounts:{tag:'ЗАЩИТА АККАУНТОВ',title:'Как защитить свои аккаунты',blocks:[['Уникальные пароли','Если один и тот же пароль используется в нескольких местах, утечка на одном сервисе может поставить под угрозу остальные. Длинные уникальные пароли помогают разделить риски.'],['Менеджер паролей','Менеджер помогает создавать и хранить уникальные пароли. Защити его надёжной основной фразой и включи доступные дополнительные меры защиты.'],['Многофакторная аутентификация','Второй фактор затрудняет вход постороннему, даже если пароль стал известен. Не подтверждай неожиданные запросы входа и никому не сообщай одноразовые коды.'],['Восстановление','Проверь резервную почту и номер телефона, сохрани резервные коды в безопасном месте и периодически проверяй список активных устройств.']]},
 wifi:{tag:'СЕТЕВАЯ БЕЗОПАСНОСТЬ',title:'Общественный Wi-Fi и домашняя сеть',blocks:[['Публичные сети','В общественной сети убедись, что подключился к правильной точке доступа. Для важных действий предпочитай мобильную сеть или доверенное подключение. Не игнорируй предупреждения браузера о сертификате.'],['HTTPS','HTTPS защищает соединение между браузером и сайтом от многих видов перехвата и подмены. Но значок замка не доказывает, что сам сайт честный: мошеннический сайт тоже может использовать HTTPS.'],['Домашний роутер','Замени стандартный пароль администратора, используй современный режим шифрования, обновляй прошивку и отключи ненужное удалённое управление.']]}
};
$$('[data-article]').forEach(btn=>btn.addEventListener('click',()=>{
 const a=articles[btn.dataset.article];if(!a)return;
 $('#articleEyebrow').textContent=a.tag;$('#articleTitle').textContent=a.title;
 $('#articleContent').innerHTML=a.blocks.map(([h,t])=>`<h4>${h}</h4><p>${t}</p>`).join('');
 $('#articlePanel').hidden=false;$('#articlePanel').scrollIntoView({behavior:'smooth',block:'nearest'});
}));
$('#articleClose')?.addEventListener('click',()=>$('#articlePanel').hidden=true);

// Демонстрация SQL-инъекции — только визуальная модель, без выполнения SQL.
const sqlInput=$('#sqlInput'),sqlOutput=$('#sqlOutput');
$('#sqlUnsafe')?.addEventListener('click',()=>{
 const value=sqlInput.value.replace(/[<>]/g,'');
 sqlOutput.innerHTML='<strong>Небезопасный принцип:</strong><p>Приложение могло бы склеить текст запроса с пользовательским вводом. Если ввод трактуется как часть SQL-команды, возникает риск изменения логики запроса.</p><code>SELECT * FROM users WHERE name = [ввод пользователя]</code><p class="sql-warning">Это схема для объяснения, а не готовый запрос. Никакой ввод не выполняется.</p>';
});
$('#sqlSafe')?.addEventListener('click',()=>{
 sqlOutput.innerHTML='<strong>Безопасный принцип:</strong><p>Структура запроса фиксирована, а введённое значение передаётся отдельно как параметр.</p><code>SELECT * FROM users WHERE name = ?</code><p class="sql-success">Параметр передаётся как данные. В этой демонстрации база данных не используется.</p>';
});

// Переключение темы с сохранением выбора в браузере.
const themeToggle=$('#themeToggle');
function setTheme(theme){
 document.body.dataset.theme=theme;
 if(themeToggle){themeToggle.textContent=theme==='light'?'Тёмная тема':'Светлая тема';themeToggle.setAttribute('aria-label',theme==='light'?'Включить тёмную тему':'Включить светлую тему');}
 try{localStorage.setItem('cyberguard-theme',theme);}catch(e){}
}
let savedTheme='dark';try{savedTheme=localStorage.getItem('cyberguard-theme')||'dark';}catch(e){}
setTheme(savedTheme);
themeToggle?.addEventListener('click',()=>setTheme(document.body.dataset.theme==='light'?'dark':'light'));

// Ненавязчивое появление блоков при прокрутке.
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08});
 $$('.content-section,.stats,.final-cta').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}
