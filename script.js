const characters = {
    harry: {
        name: "Гарри Поттер",
        house: "Гриффиндор",
        desc: "Ты смелый, преданный друг и всегда готов встать на защиту слабых, даже если придётся нарушить правила."
    },
    hermione: {
        name: "Гермиона Грейнджер",
        house: "Гриффиндор",
        desc: "Твоя сила — ум, логика и трудолюбие. Ты любишь порядок и всегда приходишь на выручку благодаря знаниям."
    },
    ron: {
        name: "Рон Уизли",
        house: "Гриффиндор",
        desc: "Ты душа компании с отличным чувством юмора. Семья и друзья для тебя всегда на первом месте."
    },
    draco: {
        name: "Драко Малфой",
        house: "Слизерин",
        desc: "Ты амбициозен, ценишь статус и привык добиваться своего прагматичным путём."
    },
    luna: {
        name: "Полумна Лавгуд",
        house: "Когтевран",
        desc: "Ты творческая и нестандартная личность со своим уникальным взглядом на мир."
    },
    dumbledore: {
        name: "Альбус Дамблдор",
        house: "Гриффиндор",
        desc: "Ты обладаешь редкой мудростью, умеешь видеть картину целиком и находить выход из самых запутанных ситуаций."
    },
    snape: {
        name: "Северус Снейп",
        house: "Слизерин",
        desc: "Ты сдержанный, проницательный человек с сильной волей. Ты не выставляешь чувства напоказ, но безгранично верен своим принципам."
    },
    cedric: {
        name: "Седрик Диггори",
        house: "Пуффендуй",
        desc: "Ты честный, благородный и трудолюбивый человек. Для тебя победа не имеет смысла, если она добыта нечестным путём."
    },
    neville: {
        name: "Невилл Долгопупс",
        house: "Гриффиндор",
        desc: "Ты добрый, скромный и верный. В обычной жизни ты не любишь привлекать внимание, но в критический момент проявляешь невероятную храбрость."
    },
    bellatrix: {
        name: "Беллатриса Лестрейндж",
        house: "Слизерин",
        desc: "Ты человек ярких эмоций, огромной энергии и бескомпромиссности. Если ты во что-то веришь, то отдаёшься этому делу без остатка."
    },
    sirius: {
        name: "Сириус Блэк",
        house: "Гриффиндор",
        desc: "Ты свободолюбивый бунтарь, который не терпит рамок и предрассудков. Ради друзей ты готов пойти на любой риск."
    },
    mcgonagall: {
        name: "Минерва Макгонагалл",
        house: "Гриффиндор",
        desc: "Ты строгий, справедливый и рассудительный человек. За твоей внешней суровостью скрывается большое доброе сердце."
    },
    twins: {
        name: "Фред и Джордж Уизли",
        house: "Гриффиндор",
        desc: "Ты генератор идей, оптимист и главный шутник в любой компании. С тобой никогда не бывает скучно."
    },
    hagrid: {
        name: "Рубеус Хагрид",
        house: "Гриффиндор",
        desc: "У тебя огромное доброе сердце. Ты обожаешь природу, животных и всегда готов согреть близких заботой и теплом."
    },
    ginny: {
        name: "Джинни Уизли",
        house: "Гриффиндор",
        desc: "Ты яркая, решительная и независимая личность. Ты не дашь себя в обиду и всегда знаешь, чего хочешь."
    },
    umbridge: {
        name: "Долорес Амбридж",
        house: "Слизерин",
        desc: "Ты обожаешь контроль, бюрократию и тотальный порядок. Ты умеешь добиваться власти, скрывая железную хватку за вежливой улыбкой."
    },
    lupin: {
        name: "Римус Люпин",
        house: "Гриффиндор",
        desc: "Ты тактичный, эмпатичный и мудрый человек. Ты умеешь поддержать в трудную минуту, ценишь спокойствие и всегда относишься к людям с пониманием."
    }
}

const questions = [
    {
        text: "1. Как ты обычно принимаешь важные решения?",
        options: [
            { text: "Доверяю интуиции и действую сразу", char: "harry" },
            { text: "Изучаю все факты и строю чёткий план", char: "hermione" },
            { text: "Просчитываю всё на несколько шагов вперёд", char: "dumbledore" },
            { text: "Ищу вариант с максимальной личной выгодой", char: "draco" }
        ]
    },
    {
        text: "2. Как проходит твой идеальный выходной?",
        options: [
            { text: "В весёлой компании друзей за вкусной едой", char: "ron" },
            { text: "На прогулке в тихом, необычном месте вдали от суеты", char: "luna" },
            { text: "На природе или за уходом за животными и растениями", char: "hagrid" },
            { text: "В уединении с чашкой чая и хорошей книгой", char: "lupin" }
        ]
    },
    {
        text: "3. Что ты сделаешь, увидев несправедливость?",
        options: [
            { text: "Сразу брошусь защищать слабого, не думая об опасности", char: "harry" },
            { text: "Вмешаюсь и потребую честной игры для всех", char: "cedric" },
            { text: "Пересилю страх и встану на защиту друзей, даже если противник сильнее", char: "neville" },
            { text: "Жёстко поставлю обидчика на место, используя свой авторитет", char: "mcgonagall" }
        ]
    },
    {
        text: "4. Твоё отношение к правилам и законам?",
        options: [
            { text: "Правила созданы для порядка, и их нужно строго соблюдать", char: "mcgonagall" },
            { text: "Я сам люблю придумывать правила и следить, чтобы все их выполняли!", char: "umbridge" },
            { text: "Правила — это скучные рамки, которые созданы, чтобы их нарушать!", char: "twins" },
            { text: "Правила созданы, чтобы их сметать на своём пути!", char: "bellatrix" }
        ]
    },
    {
        text: "5. Как ты ведёшь себя в стрессовой ситуации?",
        options: [
            { text: "Сохраняю ледяное спокойствие и скрываю все эмоции", char: "snape" },
            { text: "Пытаюсь разрядить обстановку шуткой", char: "ron" },
            { text: "Действую смело и решительно, беря удар на себя", char: "ginny" },
            { text: "Спокойно ищу нестандартный и мудрый выход", char: "dumbledore" }
        ]
    },
    {
        text: "6. Какое качество ты больше всего ценишь в людях?",
        options: [
            { text: "Честность, доброту и надёжность", char: "cedric" },
            { text: "Тактичность, понимание и умение выслушать без осуждения", char: "lupin" },
            { text: "Безграничную преданность и готовность пойти за тобой в огонь и воду", char: "sirius" },
            { text: "Послушание, дисциплину и уважение к старшим", char: "umbridge" }
        ]
    },
    {
        text: "7. Что для тебя значит настоящий успех?",
        options: [
            { text: "Высокий статус, признание и влияние", char: "draco" },
            { text: "Власть и возможность контролировать всё вокруг", char: "umbridge" },
            { text: "Создать что-то весёлое и крутое, что принесёт людям радость", char: "twins" },
            { text: "Стать лучшим профессионалом в своей области", char: "hermione" }
        ]
    },
    {
        text: "8. Как ты реагируешь на критику в свой адрес?",
        options: [
            { text: "Отвечу язвительным сарказмом", char: "snape" },
            { text: "Очень расстроюсь и буду переживать внутри", char: "neville" },
            { text: "Вспыхну от гнева и дам жёсткий отпор", char: "bellatrix" },
            { text: "Не дам себя в обиду и быстро поставлю критика на место", char: "ginny" }
        ]
    },
    {
        text: "9. Твоя главная слабая сторона?",
        options: [
            { text: "Излишняя упрямость и склонность к риску", char: "harry" },
            { text: "Безрассудство и нежелание сидеть на месте", char: "sirius" },
            { text: "Неуверенность в своих силах и стеснительность", char: "neville" },
            { text: "Склонность винить себя во всём и держать дистанцию", char: "lupin" }
        ]
    },
    {
        text: "10. Если ты победил в споре или соревновании не совсем честно, как поступишь?",
        options: [
            { text: "Откажусь от победы и предложу переиграть честно", char: "cedric" },
            { text: "Приму победу — победителей не судят", char: "draco" },
            { text: "Обрадуюсь, но поделюсь наградой с другом", char: "ron" },
            { text: "Мне не важна формальность, важен итоговый результат", char: "dumbledore" }
        ]
    },
    {
        text: "11. Как окружающие обычно описывают тебя?",
        options: [
            { text: "Строгий, но очень справедливый человек", char: "mcgonagall" },
            { text: "Мечтатель не от мира сего", char: "luna" },
            { text: "Яркий, уверенный в себе и энергичный человек", char: "ginny" },
            { text: "Мягкий, интеллигентный и располагающий к себе", char: "lupin" }
        ]
    },
    {
        text: "12. Какой магический предмет ты бы выбрал?",
        options: [
            { text: "Мантию-невидимку для приключений", char: "harry" },
            { text: "Маховик времени, чтобы всё успевать", char: "hermione" },
            { text: "Карту Мародёров, чтобы знать все тайные ходы", char: "sirius" },
            { text: "Меч Гриффиндора, который является только истинно смелым", char: "neville" }
        ]
    },
    {
        text: "13. Как ты проводишь время в большой компании?",
        options: [
            { text: "Устраиваю розыгрыши и веселю всех вокруг", char: "twins" },
            { text: "Держусь поближе к лучшим друзьям и много шучу", char: "ron" },
            { text: "Наблюдаю со стороны и поддерживаю порядок", char: "mcgonagall" },
            { text: "Предпочитаю стоять в стороне и не участвовать в общем веселье", char: "snape" }
        ]
    },
    {
        text: "14. Твоё отношение к домашним питомцам?",
        options: [
            { text: "Обожаю любых существ, даже самых странных и опасных!", char: "hagrid" },
            { text: "Люблю верных животных, которые понимают тебя без слов", char: "sirius" },
            { text: "Предпочитаю умных и самостоятельных питомцев, вроде кошек", char: "hermione" },
            { text: "Мне нравятся редкие и необычные создания", char: "luna" }
        ]
    },
    {
        text: "15. Что бы ты сделал, если бы кто-то попытался навязать тебе своё мнение?",
        options: [
            { text: "Сделаю всё по-своему, я не терплю давления", char: "ginny" },
            { text: "Высмею эту идею и превращу всё в шутку", char: "twins" },
            { text: "Холодно дам понять, что я сам знаю, как лучше", char: "draco" },
            { text: "Буду яростно отстаивать свои убеждения до конца", char: "bellatrix" }
        ]
    },
    {
        text: "16. Если тебе поручили руководить группой людей, каким будет твой стиль?",
        options: [
            { text: "Введу строгие правила, отчёты и наказания за малейшее нарушение", char: "umbridge" },
            { text: "Буду вдохновлять личным примером и поддерживать каждого", char: "dumbledore" },
            { text: "Постараюсь никого не обделить и всё сделать по совести", char: "cedric" },
            { text: "Буду требовать дисциплины, но останусь справедливым ко всем", char: "snape" }
        ]
    },
    {
        text: "17. Как ты обычно решаешь конфликты?",
        options: [
            { text: "Стараюсь всех выслушать и найти мирный компромисс", char: "hagrid" },
            { text: "Спокойно перевожу разговор в другое русло", char: "luna" },
            { text: "С приторной улыбкой намекаю, что лучше со мной не спорить", char: "umbridge" },
            { text: "Поддерживаю близких и помогаю им помириться", char: "hagrid" }
        ]
    }
]

let userName = ""
let currentQuestion = 0
let scores = {}

const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultScreen = document.getElementById("result-screen")
const usernameInput = document.getElementById("username-input")
const questionCounter = document.getElementById("question-counter")
const questionText = document.getElementById("question-text")
const optionsContainer = document.getElementById("options-container")
const statsTableBody = document.getElementById("stats-table-body")



showStatsTable()

document.getElementById("start-btn").onclick = startQuiz
document.getElementById("restart-btn").onclick = restartQuiz
document.getElementById("export-btn").onclick = downloadCSV
document.getElementById("clear-btn").onclick = clearDatabase


function startQuiz() {
    userName = usernameInput.value.trim()

    if (userName === "") {
        alert("Пожалуйста, введи своё имя!")
        return;
    }

    currentQuestion = 0
    scores = {harry: 0, hermione: 0, ron: 0, draco: 0, luna: 0, dumbledore: 0, snape: 0, cedric: 0, neville: 0, bellatrix: 0, sirius: 0, mcgonagall: 0, twins: 0, hagrid: 0, ginny: 0, umbridge: 0, lupin: 0}

    startScreen.classList.add("hidden")
    quizScreen.classList.remove("hidden")

    showQuestion()
}

function showQuestion() {
    const q = questions[currentQuestion]

    questionCounter.innerText = `Вопрос ${currentQuestion + 1} из ${questions.length}`
    questionText.innerText = q.text

    optionsContainer.innerHTML = ""

    q.options.forEach(option => {
        const button = document.createElement("button")
        button.className = "option-btn"
        button.innerText = option.text
        
        button.onclick = () => handleAnswer(option.char)
        
        optionsContainer.appendChild(button)
    })
}

function handleAnswer(characterKey) {
    scores[characterKey]++
    currentQuestion++

    if (currentQuestion < questions.length) {
        showQuestion()
    } else {
        showResult()
    }
}

function showResult() {
    let winnerKey = ""
    let maxPoints = 0

    for (let key in scores) {
        if (scores[key] > maxPoints) {
            maxPoints = scores[key]
            winnerKey = key
        }
    }

    const winner = characters[winnerKey]

    quizScreen.classList.add("hidden")
    resultScreen.classList.remove("hidden")

    document.getElementById("res-username").innerText = userName
    document.getElementById("res-house").innerText = winner.house
    document.getElementById("res-character").innerText = winner.name
    document.getElementById("res-description").innerText = winner.desc

    saveToDatabase(userName, winner.name)
}

function restartQuiz() {
    usernameInput.value = ""
    resultScreen.classList.add("hidden")
    startScreen.classList.remove("hidden")
}



function saveToDatabase(name, characterName) {
    const history = JSON.parse(localStorage.getItem("hp_stats")) || [];

    const date = new Date().toLocaleString("ru-RU", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit"
    });

    history.unshift({ 
        name: name, 
        character: characterName, 
        date: date 
    });

    localStorage.setItem("hp_stats", JSON.stringify(history));

    showStatsTable();
}


function showStatsTable() {
    const history = JSON.parse(localStorage.getItem("hp_stats")) || [];
    statsTableBody.innerHTML = ""; 

    if (history.length === 0) {
        statsTableBody.innerHTML = "<tr><td colspan='3'>Пока никто не прошёл опрос</td></tr>";
        return;
    }

    history.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td style="color: #d4af37;">${item.character}</td>
            <td>${item.date}</td>
        `;
        
        statsTableBody.appendChild(row);
    });
}

function clearDatabase() {
    if (confirm("Точно удалить всю статистику?")) {
        localStorage.removeItem("hp_stats");
        
        showStatsTable();
    }
}


function downloadCSV() {
    const history = JSON.parse(localStorage.getItem("hp_stats")) || [];
    
    if (history.length === 0) {
        alert("База пуста!");
        return;
    }

    let csv = "\uFEFFИмя;Персонаж;Дата\n";

    history.forEach(item => {
        csv += `${item.name};${item.character};${item.date}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "статистика_гарри_поттер.csv";
    link.click();
}
