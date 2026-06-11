const TIME_PER_QUESTION = 30;

const questionBank = {
    science: {
        easy: [

{
question:"What is the chemical formula of water?",
options:["H2O","CO2","O2","NaCl"],
answer:0,
explanation:"Water is made of hydrogen and oxygen."
},

{
question:"Which planet is known as the Red Planet?",
options:["Earth","Mars","Jupiter","Venus"],
answer:1,
explanation:"Mars appears red because of iron oxide."
},

{
question:"What gas do humans breathe in?",
options:["Nitrogen","Hydrogen","Oxygen","Carbon Dioxide"],
answer:2,
explanation:"Humans require oxygen for respiration."
},

{
question:"How many bones are in an adult human body?",
options:["206","180","220","250"],
answer:0,
explanation:"The adult human body has 206 bones."
},

{
question:"Which organ pumps blood throughout the body?",
options:["Liver","Heart","Kidney","Lung"],
answer:1,
explanation:"The heart pumps blood through the circulatory system."
},

{
question:"What is the nearest star to Earth?",
options:["Sirius","Sun","Polaris","Betelgeuse"],
answer:1,
explanation:"The Sun is Earth's nearest star."
},

{
question:"Which vitamin is produced by sunlight?",
options:["Vitamin A","Vitamin B","Vitamin D","Vitamin K"],
answer:2,
explanation:"Sunlight helps the body produce Vitamin D."
},

{
question:"Which part of a plant conducts photosynthesis?",
options:["Root","Stem","Leaf","Flower"],
answer:2,
explanation:"Leaves contain chlorophyll for photosynthesis."
},

{
question:"What is the boiling point of water at sea level?",
options:["50°C","75°C","100°C","150°C"],
answer:2,
explanation:"Water boils at 100°C under standard pressure."
},

{
question:"Which gas is most abundant in Earth's atmosphere?",
options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"],
answer:2,
explanation:"Nitrogen makes up about 78% of Earth's atmosphere."
},

{
question:"Which blood cells fight infection?",
options:["Red Blood Cells","White Blood Cells","Platelets","Plasma"],
answer:1,
explanation:"White blood cells help defend the body."
},

{
question:"What is the largest planet in the Solar System?",
options:["Saturn","Earth","Mars","Jupiter"],
answer:3,
explanation:"Jupiter is the largest planet."
},

{
question:"Which organ helps us breathe?",
options:["Lungs","Kidneys","Heart","Brain"],
answer:0,
explanation:"Lungs exchange oxygen and carbon dioxide."
},

{
question:"Which planet has rings?",
options:["Earth","Mars","Saturn","Mercury"],
answer:2,
explanation:"Saturn is famous for its rings."
},

{
question:"What is the center of an atom called?",
options:["Electron","Nucleus","Proton","Shell"],
answer:1,
explanation:"The nucleus contains protons and neutrons."
},

{
question:"What is frozen water called?",
options:["Steam","Ice","Vapor","Mist"],
answer:1,
explanation:"Frozen water is ice."
},

{
question:"Which sense organ is used for hearing?",
options:["Eye","Ear","Nose","Tongue"],
answer:1,
explanation:"The ear is responsible for hearing."
},

{
question:"What force pulls objects toward Earth?",
options:["Magnetism","Gravity","Friction","Electricity"],
answer:1,
explanation:"Gravity attracts objects toward Earth."
},

{
question:"Which planet is closest to the Sun?",
options:["Mercury","Venus","Earth","Mars"],
answer:0,
explanation:"Mercury is the closest planet to the Sun."
},

{
question:"Which animal is known as the largest mammal?",
options:["Elephant","Blue Whale","Shark","Giraffe"],
answer:1,
explanation:"The Blue Whale is the largest mammal."
}

],
medium:[

{
question:"What is the powerhouse of the cell?",
options:["Nucleus","Mitochondria","Ribosome","Golgi Body"],
answer:1,
explanation:"Mitochondria generate energy."
},

{
question:"What is the SI unit of force?",
options:["Newton","Joule","Watt","Volt"],
answer:0,
explanation:"Force is measured in Newtons."
},

{
question:"What type of energy is stored in food?",
options:["Chemical","Heat","Sound","Light"],
answer:0,
explanation:"Food stores chemical energy."
},

{
question:"Which blood type is known as the universal donor?",
options:["A","B","AB","O Negative"],
answer:3,
explanation:"O Negative can donate to all blood groups."
},

{
question:"What is the speed of light approximately?",
options:["300,000 km/s","150,000 km/s","30,000 km/s","3,000 km/s"],
answer:0,
explanation:"Light travels around 300,000 km/s."
},

{
question:"What is the chemical symbol for Gold?",
options:["Go","Gd","Au","Ag"],
answer:2,
explanation:"Gold's symbol is Au."
},

{
question:"Which layer protects Earth from UV rays?",
options:["Troposphere","Ozone Layer","Mesosphere","Core"],
answer:1,
explanation:"The ozone layer blocks harmful UV radiation."
},

{
question:"Which particle has a negative charge?",
options:["Proton","Neutron","Electron","Photon"],
answer:2,
explanation:"Electrons carry negative charge."
},

{
question:"What is the hardest natural substance?",
options:["Iron","Diamond","Gold","Quartz"],
answer:1,
explanation:"Diamond is the hardest natural material."
},

{
question:"Which organ filters blood?",
options:["Kidney","Heart","Lung","Pancreas"],
answer:0,
explanation:"Kidneys filter waste from blood."
},

{
question:"What process converts liquid to gas?",
options:["Condensation","Evaporation","Freezing","Melting"],
answer:1,
explanation:"Evaporation changes liquid into gas."
},

{
question:"Which scientist developed the theory of relativity?",
options:["Newton","Einstein","Galileo","Tesla"],
answer:1,
explanation:"Albert Einstein proposed relativity."
},

{
question:"What is the pH of pure water?",
options:["5","6","7","8"],
answer:2,
explanation:"Pure water has pH 7."
},

{
question:"Which gas do plants release?",
options:["Nitrogen","Oxygen","Hydrogen","Helium"],
answer:1,
explanation:"Plants release oxygen."
},

{
question:"Which organ controls the nervous system?",
options:["Heart","Brain","Kidney","Liver"],
answer:1,
explanation:"The brain controls the nervous system."
}

],

       hard:[

{
question:"What is the SI unit of electric capacitance?",
options:["Farad","Henry","Tesla","Weber"],
answer:0,
explanation:"Capacitance is measured in Farads."
},

{
question:"What is Avogadro's number?",
options:["6.022×10²³","3×10⁸","9.8","1.6×10⁻¹⁹"],
answer:0,
explanation:"Avogadro's number represents particles per mole."
},

{
question:"Which law states F = ma?",
options:["Newton's First Law","Newton's Second Law","Newton's Third Law","Ohm's Law"],
answer:1,
explanation:"Newton's Second Law defines force."
},

{
question:"What is the atomic number of Carbon?",
options:["4","6","8","12"],
answer:1,
explanation:"Carbon has atomic number 6."
},

{
question:"Which scientist discovered penicillin?",
options:["Pasteur","Alexander Fleming","Newton","Bohr"],
answer:1,
explanation:"Fleming discovered penicillin."
},

{
question:"Which element has the symbol K?",
options:["Krypton","Potassium","Calcium","Copper"],
answer:1,
explanation:"Potassium's symbol is K."
},

{
question:"What is the SI unit of pressure?",
options:["Pascal","Newton","Joule","Volt"],
answer:0,
explanation:"Pressure is measured in Pascals."
},

{
question:"What is the approximate age of Earth?",
options:["4.5 billion years","500 million years","10 billion years","1 billion years"],
answer:0,
explanation:"Earth is about 4.5 billion years old."
},

{
question:"Which organelle contains genetic material?",
options:["Mitochondria","Nucleus","Ribosome","Golgi Body"],
answer:1,
explanation:"The nucleus stores DNA."
},

{
question:"What is the SI unit of frequency?",
options:["Hertz","Newton","Tesla","Volt"],
answer:0,
explanation:"Frequency is measured in Hertz."
},

{
question:"What is the chemical formula of sulfuric acid?",
options:["HCl","H2SO4","HNO3","NaOH"],
answer:1,
explanation:"Sulfuric acid is H2SO4."
},

{
question:"What is the acceleration due to gravity on Earth?",
options:["8.9 m/s²","9.8 m/s²","10.8 m/s²","7.8 m/s²"],
answer:1,
explanation:"Earth's gravity is approximately 9.8 m/s²."
},

{
question:"What is the SI unit of power?",
options:["Joule","Watt","Volt","Ampere"],
answer:1,
explanation:"Power is measured in Watts."
},

{
question:"Which planet has the strongest gravitational pull?",
options:["Earth","Jupiter","Saturn","Neptune"],
answer:1,
explanation:"Jupiter has the strongest gravity among planets."
},

{
question:"Which scientist proposed the heliocentric model?",
options:["Galileo","Copernicus","Newton","Kepler"],
answer:1,
explanation:"Copernicus proposed the heliocentric model."
}

]
    },

    general: {
       hard:[

{
question:"What is the SI unit of electric capacitance?",
options:["Farad","Henry","Tesla","Weber"],
answer:0,
explanation:"Capacitance is measured in Farads."
},

{
question:"What is Avogadro's number?",
options:["6.022×10²³","3×10⁸","9.8","1.6×10⁻¹⁹"],
answer:0,
explanation:"Avogadro's number represents particles per mole."
},

{
question:"Which law states F = ma?",
options:["Newton's First Law","Newton's Second Law","Newton's Third Law","Ohm's Law"],
answer:1,
explanation:"Newton's Second Law defines force."
},

{
question:"What is the atomic number of Carbon?",
options:["4","6","8","12"],
answer:1,
explanation:"Carbon has atomic number 6."
},

{
question:"Which scientist discovered penicillin?",
options:["Pasteur","Alexander Fleming","Newton","Bohr"],
answer:1,
explanation:"Fleming discovered penicillin."
},

{
question:"Which element has the symbol K?",
options:["Krypton","Potassium","Calcium","Copper"],
answer:1,
explanation:"Potassium's symbol is K."
},

{
question:"What is the SI unit of pressure?",
options:["Pascal","Newton","Joule","Volt"],
answer:0,
explanation:"Pressure is measured in Pascals."
},

{
question:"What is the approximate age of Earth?",
options:["4.5 billion years","500 million years","10 billion years","1 billion years"],
answer:0,
explanation:"Earth is about 4.5 billion years old."
},

{
question:"Which organelle contains genetic material?",
options:["Mitochondria","Nucleus","Ribosome","Golgi Body"],
answer:1,
explanation:"The nucleus stores DNA."
},

{
question:"What is the SI unit of frequency?",
options:["Hertz","Newton","Tesla","Volt"],
answer:0,
explanation:"Frequency is measured in Hertz."
},

{
question:"What is the chemical formula of sulfuric acid?",
options:["HCl","H2SO4","HNO3","NaOH"],
answer:1,
explanation:"Sulfuric acid is H2SO4."
},

{
question:"What is the acceleration due to gravity on Earth?",
options:["8.9 m/s²","9.8 m/s²","10.8 m/s²","7.8 m/s²"],
answer:1,
explanation:"Earth's gravity is approximately 9.8 m/s²."
},

{
question:"What is the SI unit of power?",
options:["Joule","Watt","Volt","Ampere"],
answer:1,
explanation:"Power is measured in Watts."
},

{
question:"Which planet has the strongest gravitational pull?",
options:["Earth","Jupiter","Saturn","Neptune"],
answer:1,
explanation:"Jupiter has the strongest gravity among planets."
},

{
question:"Which scientist proposed the heliocentric model?",
options:["Galileo","Copernicus","Newton","Kepler"],
answer:1,
explanation:"Copernicus proposed the heliocentric model."
}

],


        medium:[

{
question:"Who wrote 'Hamlet'?",
options:["Charles Dickens","William Shakespeare","Mark Twain","Jane Austen"],
answer:1,
explanation:"Hamlet was written by Shakespeare."
},

{
question:"Which country hosted the 2016 Olympics?",
options:["China","Brazil","Japan","Russia"],
answer:1,
explanation:"The 2016 Olympics were held in Rio de Janeiro, Brazil."
},

{
question:"Which river is the longest in the world?",
options:["Amazon","Yangtze","Nile","Mississippi"],
answer:2,
explanation:"The Nile is traditionally considered the longest river."
},

{
question:"Who was the first President of India?",
options:["Rajendra Prasad","Nehru","Abdul Kalam","Patel"],
answer:0,
explanation:"Dr. Rajendra Prasad was the first President of India."
},

{
question:"Which is the largest democracy in the world?",
options:["USA","India","Brazil","Indonesia"],
answer:1,
explanation:"India is the world's largest democracy."
},

{
question:"What is the capital of Canada?",
options:["Toronto","Ottawa","Vancouver","Montreal"],
answer:1,
explanation:"Ottawa is Canada's capital."
},

{
question:"Who painted the Mona Lisa?",
options:["Picasso","Da Vinci","Van Gogh","Rembrandt"],
answer:1,
explanation:"Leonardo da Vinci painted the Mona Lisa."
},

{
question:"Which planet is known as Earth's twin?",
options:["Mars","Venus","Mercury","Saturn"],
answer:1,
explanation:"Venus is similar in size to Earth."
},

{
question:"Who discovered America in 1492?",
options:["Columbus","Magellan","Cook","Vespucci"],
answer:0,
explanation:"Christopher Columbus reached the Americas in 1492."
},

{
question:"Which country has the most population?",
options:["India","China","USA","Indonesia"],
answer:0,
explanation:"India currently has the world's largest population."
},

{
question:"What is the largest island in the world?",
options:["Greenland","Madagascar","Borneo","Iceland"],
answer:0,
explanation:"Greenland is the world's largest island."
},

{
question:"Which is the tallest mountain in the world?",
options:["K2","Kanchenjunga","Everest","Makalu"],
answer:2,
explanation:"Mount Everest is the tallest mountain."
},

{
question:"Who wrote the Indian National Anthem?",
options:["Tagore","Premchand","Nehru","Bankim Chandra"],
answer:0,
explanation:"Rabindranath Tagore wrote Jana Gana Mana."
},

{
question:"Which city is called the City of Love?",
options:["Rome","Paris","London","Venice"],
answer:1,
explanation:"Paris is famously called the City of Love."
},

{
question:"Which country is known as the Land of the Rising Sun?",
options:["China","Japan","Thailand","Korea"],
answer:1,
explanation:"Japan is known as the Land of the Rising Sun."
}

],

hard:[

{
question:"In which year did World War II end?",
options:["1943","1944","1945","1946"],
answer:2,
explanation:"World War II ended in 1945."
},

{
question:"Who was the first man to walk on the Moon?",
options:["Buzz Aldrin","Neil Armstrong","Yuri Gagarin","John Glenn"],
answer:1,
explanation:"Neil Armstrong walked on the Moon in 1969."
},

{
question:"Which treaty ended World War I?",
options:["Versailles","Paris","Rome","Berlin"],
answer:0,
explanation:"The Treaty of Versailles ended WWI."
},

{
question:"Who was the first Secretary-General of the United Nations?",
options:["Trygve Lie","Kofi Annan","Ban Ki-moon","Dag Hammarskjöld"],
answer:0,
explanation:"Trygve Lie served as the first UN Secretary-General."
},

{
question:"What is the smallest country in the world?",
options:["Monaco","Nauru","Vatican City","San Marino"],
answer:2,
explanation:"Vatican City is the smallest sovereign state."
},

{
question:"Which empire was ruled by Genghis Khan?",
options:["Ottoman","Mongol","Roman","Persian"],
answer:1,
explanation:"Genghis Khan founded the Mongol Empire."
},

{
question:"Who authored 'The Republic'?",
options:["Aristotle","Plato","Socrates","Homer"],
answer:1,
explanation:"The Republic was written by Plato."
},

{
question:"What is the capital of Kazakhstan?",
options:["Almaty","Astana","Tashkent","Bishkek"],
answer:1,
explanation:"Astana is Kazakhstan's capital."
},

{
question:"Which country has the most time zones?",
options:["USA","Russia","France","China"],
answer:2,
explanation:"France has the most time zones due to overseas territories."
},

{
question:"Who was India's first Prime Minister?",
options:["Patel","Rajendra Prasad","Nehru","Gandhi"],
answer:2,
explanation:"Jawaharlal Nehru was India's first PM."
},

{
question:"Which civilization built Machu Picchu?",
options:["Maya","Aztec","Inca","Roman"],
answer:2,
explanation:"Machu Picchu was built by the Inca civilization."
},

{
question:"What is the world's deepest ocean trench?",
options:["Java Trench","Puerto Rico Trench","Mariana Trench","Tonga Trench"],
answer:2,
explanation:"The Mariana Trench is the deepest known ocean trench."
},

{
question:"Which country was formerly known as Persia?",
options:["Iraq","Iran","Turkey","Syria"],
answer:1,
explanation:"Persia became officially known as Iran in 1935."
},

{
question:"Who developed the theory of evolution by natural selection?",
options:["Darwin","Mendel","Pasteur","Faraday"],
answer:0,
explanation:"Charles Darwin proposed evolution by natural selection."
},

{
question:"What is the oldest continuously inhabited city?",
options:["Jericho","Athens","Rome","Damascus"],
answer:3,
explanation:"Damascus is considered one of the oldest continuously inhabited cities."
}

]
    },
    technology: {
        easy: [

{
question:"What does CPU stand for?",
options:["Central Processing Unit","Computer Power Unit","Central Program Utility","Core Processing Unit"],
answer:0,
explanation:"CPU stands for Central Processing Unit."
},

{
question:"What does RAM stand for?",
options:["Random Access Memory","Read Access Memory","Rapid Access Module","Random Allocation Memory"],
answer:0,
explanation:"RAM temporarily stores data for quick access."
},

{
question:"Which company developed Windows?",
options:["Apple","Microsoft","Google","IBM"],
answer:1,
explanation:"Microsoft develops Windows."
},

{
question:"Which device is used to move the cursor on a computer screen?",
options:["Keyboard","Monitor","Mouse","Printer"],
answer:2,
explanation:"A mouse controls the cursor."
},

{
question:"Which key is used to delete text to the left of the cursor?",
options:["Shift","Backspace","Enter","Tab"],
answer:1,
explanation:"Backspace removes characters to the left."
},

{
question:"What does WWW stand for?",
options:["World Wide Web","World Web Window","Wide World Web","Web World Wide"],
answer:0,
explanation:"WWW stands for World Wide Web."
},

{
question:"Which company makes the iPhone?",
options:["Samsung","Google","Apple","Sony"],
answer:2,
explanation:"Apple develops the iPhone."
},

{
question:"What is the brain of a computer?",
options:["RAM","CPU","Hard Disk","Monitor"],
answer:1,
explanation:"The CPU performs calculations and processing."
},

{
question:"Which software is used to browse websites?",
options:["Browser","Compiler","Editor","Driver"],
answer:0,
explanation:"A browser allows access to websites."
},

{
question:"Which of these is a search engine?",
options:["Chrome","Firefox","Google","Windows"],
answer:2,
explanation:"Google is a search engine."
},

{
question:"What does USB stand for?",
options:["Universal Serial Bus","United System Bus","Universal System Board","Unified Serial Board"],
answer:0,
explanation:"USB stands for Universal Serial Bus."
},

{
question:"Which company created Android?",
options:["Apple","Google","Microsoft","Meta"],
answer:1,
explanation:"Google develops Android."
},

{
question:"What is the full form of PDF?",
options:["Portable Document Format","Public Data File","Portable Data Format","Program Document File"],
answer:0,
explanation:"PDF stands for Portable Document Format."
},

{
question:"Which device prints documents?",
options:["Scanner","Monitor","Printer","Router"],
answer:2,
explanation:"Printers produce physical copies."
},

{
question:"Which key refreshes a webpage?",
options:["F2","F5","F8","F12"],
answer:1,
explanation:"F5 refreshes most webpages."
},

{
question:"What is an email used for?",
options:["Gaming","Messaging","Drawing","Printing"],
answer:1,
explanation:"Email is used for communication."
},

{
question:"Which company owns YouTube?",
options:["Microsoft","Apple","Google","Amazon"],
answer:2,
explanation:"Google owns YouTube."
},

{
question:"What does Wi-Fi provide?",
options:["Electricity","Internet Connectivity","Storage","Security"],
answer:1,
explanation:"Wi-Fi enables wireless internet access."
},

{
question:"Which is an operating system?",
options:["Chrome","Windows","Google","Intel"],
answer:1,
explanation:"Windows is an operating system."
},

{
question:"What is used to hear sound from a computer?",
options:["Speaker","Scanner","Mouse","Printer"],
answer:0,
explanation:"Speakers output audio."
}

],
medium: [

{
question:"Which language runs natively in web browsers?",
options:["Python","Java","JavaScript","C++"],
answer:2,
explanation:"JavaScript is the standard browser scripting language."
},

{
question:"What does HTML stand for?",
options:["HyperText Markup Language","HighText Machine Language","Hyper Tool Markup Language","Home Text Markup Language"],
answer:0,
explanation:"HTML structures web pages."
},

{
question:"What does CSS stand for?",
options:["Creative Style Sheets","Cascading Style Sheets","Computer Style Sheets","Colorful Style Sheets"],
answer:1,
explanation:"CSS controls webpage styling."
},

{
question:"Which protocol is used to load websites securely?",
options:["FTP","HTTP","HTTPS","SMTP"],
answer:2,
explanation:"HTTPS encrypts communication."
},

{
question:"What does GPU stand for?",
options:["Graphics Processing Unit","General Processing Unit","Graphical Program Unit","Graphic Power Unit"],
answer:0,
explanation:"GPUs accelerate graphics processing."
},

{
question:"Which database language is most commonly used?",
options:["HTML","CSS","SQL","PHP"],
answer:2,
explanation:"SQL is used to query databases."
},

{
question:"What is phishing?",
options:["A programming language","A cyberattack","A hardware device","A database"],
answer:1,
explanation:"Phishing tricks users into revealing information."
},

{
question:"Which company created the Java programming language?",
options:["Sun Microsystems","Google","Microsoft","IBM"],
answer:0,
explanation:"Java was developed by Sun Microsystems."
},

{
question:"What is cloud computing?",
options:["Weather software","Internet-based computing services","Computer cooling","A browser feature"],
answer:1,
explanation:"Cloud computing delivers services over the internet."
},

{
question:"Which device connects multiple computers in a network?",
options:["Monitor","Router","Keyboard","Scanner"],
answer:1,
explanation:"Routers direct network traffic."
},

{
question:"What is open-source software?",
options:["Free hardware","Software with public source code","A paid license","A computer component"],
answer:1,
explanation:"Open-source code can be inspected and modified."
},

{
question:"Which company develops the Chrome browser?",
options:["Mozilla","Google","Microsoft","Opera"],
answer:1,
explanation:"Google develops Chrome."
},

{
question:"What is malware?",
options:["Helpful software","Malicious software","A web browser","A database"],
answer:1,
explanation:"Malware is harmful software."
},

{
question:"What does API stand for?",
options:["Application Programming Interface","Application Process Integration","Advanced Program Internet","Automated Programming Interface"],
answer:0,
explanation:"APIs allow software systems to communicate."
},

{
question:"Which programming language is commonly used for AI and ML?",
options:["Python","HTML","CSS","SQL"],
answer:0,
explanation:"Python is widely used in AI and machine learning."
}

],


        hard: [

{
question:"Which data structure follows FIFO?",
options:["Stack","Queue","Tree","Graph"],
answer:1,
explanation:"Queues operate on First In First Out."
},

{
question:"Which data structure follows LIFO?",
options:["Queue","Stack","Heap","Tree"],
answer:1,
explanation:"Stacks operate on Last In First Out."
},

{
question:"What is the time complexity of binary search?",
options:["O(n)","O(log n)","O(n²)","O(1)"],
answer:1,
explanation:"Binary search halves the search space each step."
},

{
question:"What does DNS stand for?",
options:["Domain Name System","Data Network Service","Digital Name Service","Domain Network Server"],
answer:0,
explanation:"DNS translates domain names into IP addresses."
},

{
question:"Which protocol is used for sending emails?",
options:["HTTP","SMTP","FTP","SSH"],
answer:1,
explanation:"SMTP is used for outgoing email."
},

{
question:"What is the default port for HTTPS?",
options:["21","25","80","443"],
answer:3,
explanation:"HTTPS commonly uses port 443."
},

{
question:"Which company developed the Git version control system?",
options:["Microsoft","Google","Linux Foundation","Linus Torvalds"],
answer:3,
explanation:"Git was created by Linus Torvalds."
},

{
question:"What is recursion in programming?",
options:["Looping forever","Function calling itself","Data encryption","Database indexing"],
answer:1,
explanation:"Recursion occurs when a function calls itself."
},

{
question:"Which algorithm is commonly used for shortest path problems?",
options:["Bubble Sort","Dijkstra's Algorithm","Merge Sort","Quick Sort"],
answer:1,
explanation:"Dijkstra's algorithm finds shortest paths."
},

{
question:"What is a primary key in a database?",
options:["Main password","Unique row identifier","Backup key","Index file"],
answer:1,
explanation:"Primary keys uniquely identify records."
},

{
question:"Which layer of the OSI model handles routing?",
options:["Transport","Network","Session","Physical"],
answer:1,
explanation:"The Network Layer handles routing."
},

{
question:"What is the purpose of hashing?",
options:["Sorting","Encryption","Data verification and lookup","Networking"],
answer:2,
explanation:"Hashing enables efficient lookups and integrity checks."
},

{
question:"What does IDE stand for?",
options:["Integrated Development Environment","Internet Development Engine","Internal Design Editor","Integrated Device Engine"],
answer:0,
explanation:"An IDE combines coding, debugging, and development tools."
},

{
question:"Which HTTP status code means 'Not Found'?",
options:["200","301","404","500"],
answer:2,
explanation:"404 indicates a requested resource was not found."
},

{
question:"What is machine learning?",
options:["Computer assembly","Programming without code","Systems learning patterns from data","Internet communication"],
answer:2,
explanation:"Machine learning enables systems to improve using data."
}

]
    }
};

let selectedCategory = "science";
let selectedDifficulty = "easy";

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let timerInterval = null;
let timeLeft = TIME_PER_QUESTION;

let reviewData = [];

const screens = {
    dashboard: document.getElementById("dashboard-screen"),
    quiz: document.getElementById("quiz-screen"),
    result: document.getElementById("result-screen"),
    review: document.getElementById("review-screen"),
    leaderboard: document.getElementById("leaderboard-screen"),
    achievement: document.getElementById("achievement-screen")
};

function showScreen(screenName) {

    Object.values(screens).forEach(screen => {
        screen.classList.remove("active");
        screen.classList.add("hidden");
    });

    screens[screenName].classList.remove("hidden");
    screens[screenName].classList.add("active");
}

function shuffleArray(array) {

    const arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}

function startQuiz() {

 questions = shuffleArray([
    ...questionBank[selectedCategory].easy,
    ...questionBank[selectedCategory].medium,
    ...questionBank[selectedCategory].hard
]).slice(0, 25);

    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    reviewData = [];

    document.getElementById(
        "total-questions"
    ).textContent = questions.length;

    showScreen("quiz");

    loadQuestion();
}

function loadQuestion() {

    clearInterval(timerInterval);

    const question =
        questions[currentQuestionIndex];

    document.getElementById(
        "current-question"
    ).textContent =
        currentQuestionIndex + 1;

    document.getElementById(
        "current-score"
    ).textContent =
        score;

    document.getElementById(
        "question-text"
    ).textContent =
        question.question;

    document.getElementById(
        "explanation-container"
    ).classList.add("hidden");

    document.getElementById(
        "next-btn"
    ).classList.add("hidden");

    const progress =
        ((currentQuestionIndex + 1)
        / questions.length) * 100;

    document.getElementById(
        "progress-bar"
    ).style.width = `${progress}%`;

    const optionsContainer =
        document.getElementById(
            "options-container"
        );

    optionsContainer.innerHTML = "";

    question.options.forEach(
        (option, index) => {

            const button =
                document.createElement(
                    "button"
                );

            button.className =
                "option-btn";

            button.textContent =
                option;

            button.addEventListener(
                "click",
                () => selectAnswer(index)
            );

            optionsContainer.appendChild(
                button
            );
        }
    );

    startTimer();
}

/*  TIMER SYSTEM*/

function startTimer() {

    timeLeft = TIME_PER_QUESTION;

    updateTimerDisplay();

    timerInterval = setInterval(() => {

        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            selectAnswer(-1);
        }

    }, 1000);
}

function updateTimerDisplay() {

    const timerEl =
        document.getElementById(
            "timer-display"
        );

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;

    timerEl.textContent =
        `⏳ ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 5) {

        timerEl.classList.add(
            "timer-warning"
        );

    } else {

        timerEl.classList.remove(
            "timer-warning"
        );
    }
}

/*USER STATISTICS */

let userStats = {

    totalQuizzes: 0,
    highestScore: 0,
    questionsAnswered: 0,
    correctAnswers: 0,
    achievementsUnlocked: 0,
    leaderboard: []
};

function loadStats() {

    const savedData =
        localStorage.getItem(
            "smartQuizStats"
        );

    if (savedData) {

        userStats =
            JSON.parse(savedData);
    }
}

function saveStats() {

    localStorage.setItem(
        "smartQuizStats",
        JSON.stringify(userStats)
    );
}

function updateDashboardStats() {

    const accuracy =
        userStats.questionsAnswered > 0

        ? Math.round(
            (
                userStats.correctAnswers /
                userStats.questionsAnswered
            ) * 100
        )

        : 0;

    document.getElementById(
        "stat-total-quizzes"
    ).textContent =
        userStats.totalQuizzes;

    document.getElementById(
        "stat-accuracy"
    ).textContent =
        `${accuracy}%`;

    document.getElementById(
        "stat-high-score"
    ).textContent =
        userStats.highestScore;

    document.getElementById(
        "stat-achievements"
    ).textContent =
        userStats.achievementsUnlocked;
}

/*ANSWER SELECTION */

function selectAnswer(
    selectedIndex
) {

    clearInterval(
        timerInterval
    );

    const question =
        questions[
            currentQuestionIndex
        ];

    const optionButtons =
        document.querySelectorAll(
            ".option-btn"
        );

    optionButtons.forEach(
        button => {

            button.disabled = true;
        }
    );

    const isCorrect =
        selectedIndex ===
        question.answer;

    if (isCorrect) {

        optionButtons[
            selectedIndex
        ].classList.add(
            "correct"
        );

        score +=
            10 + timeLeft;

        correctAnswers++;

    } else {

        if (
            selectedIndex !== -1
        ) {

            optionButtons[
                selectedIndex
            ].classList.add(
                "wrong"
            );
        }

        optionButtons[
            question.answer
        ].classList.add(
            "correct"
        );
    }

    reviewData.push({

        question:
            question.question,

        userAnswer:

            selectedIndex === -1

            ? "No Answer"

            : question.options[
                selectedIndex
            ],

        correctAnswer:
            question.options[
                question.answer
            ],

        explanation:
            question.explanation,

        isCorrect
    });

    document.getElementById(
        "current-score"
    ).textContent =
        score;

    document.getElementById(
        "explanation-text"
    ).textContent =
        question.explanation;

    document.getElementById(
        "explanation-container"
    ).classList.remove(
        "hidden"
    );

    const nextButton =
        document.getElementById(
            "next-btn"
        );

    nextButton.textContent =

        currentQuestionIndex <
        questions.length - 1

        ? "Next Question"

        : "View Results";

    nextButton.classList.remove(
        "hidden"
    );
}

/* NEXT QUESTION */

function nextQuestion() {

    if (

        currentQuestionIndex <
        questions.length - 1

    ) {

        currentQuestionIndex++;

        loadQuestion();

    } else {

        showResults();
    }
}

/*ACHIEVEMENT SYSTEM */

const achievements = [

    {
        id: 1,
        title: "First Quiz",
        description:
            "Complete your first quiz",

        condition:
            stats =>
            stats.totalQuizzes >= 1
    },

    {
        id: 2,
        title: "Quiz Master",
        description:
            "Score above 80 points",

        condition:
            stats =>
            stats.highestScore >= 80
    },

    {
        id: 3,
        title: "Dedicated Learner",
        description:
            "Take 10 quizzes",

        condition:
            stats =>
            stats.totalQuizzes >= 10
    }
];

function calculateAchievements() {

    let unlocked = 0;

    achievements.forEach(
        achievement => {

            if (

                achievement.condition(
                    userStats
                )

            ) {

                unlocked++;
            }
        }
    );

    userStats
        .achievementsUnlocked =
        unlocked;
}

/*LEADERBOARD */

function updateLeaderboard() {

    userStats.leaderboard.push({

        score,

        category:
            selectedCategory,

        difficulty:
            selectedDifficulty,

        date:
            new Date()
            .toLocaleDateString()
    });

    userStats.leaderboard.sort(
        (a, b) =>
        b.score - a.score
    );

    userStats.leaderboard =
        userStats.leaderboard
        .slice(0, 10);
}

function renderLeaderboard() {

    const leaderboardList =
        document.getElementById(
            "leaderboard-list"
        );

    leaderboardList.innerHTML =
        "";

    if (

        userStats
        .leaderboard
        .length === 0

    ) {

        leaderboardList.innerHTML =
            `
            <p>
                No leaderboard entries yet.
            </p>
            `;

        return;
    }

    userStats
        .leaderboard
        .forEach(
            (
                entry,
                index
            ) => {

                const item =
                    document.createElement(
                        "div"
                    );

                item.className =
                    "leaderboard-item";

                item.innerHTML =
                `
                <span>
                    #${index + 1}
                </span>

                <span>
                    ${entry.score}
                </span>

                <span>
                    ${entry.category}
                </span>
                `;

                leaderboardList
                    .appendChild(
                        item
                    );
            }
        );
}

/*SHOW RESULTS */

function showResults() {

    userStats.totalQuizzes++;

    userStats.questionsAnswered +=
        questions.length;

    userStats.correctAnswers +=
        correctAnswers;

    if (

        score >
        userStats.highestScore

    ) {

        userStats.highestScore =
            score;
    }

    updateLeaderboard();

    calculateAchievements();

    saveStats();

    updateDashboardStats();

    document.getElementById(
        "final-score"
    ).textContent =
        score;

    document.getElementById(
        "final-correct"
    ).textContent =
        correctAnswers;

    document.getElementById(
        "final-total"
    ).textContent =
        questions.length;

    let performance =
        "Needs Improvement";

    if (score >= 80) {

        performance =
            "Excellent";

    } else if (
        score >= 50
    ) {

        performance =
            "Good";
    }

    document.getElementById(
        "performance-text"
    ).textContent =
        performance;

    showScreen(
        "result"
    );
}

/*  REVIEW SCREEN */

function renderReview() {

    const reviewContainer =
        document.getElementById(
            "review-container"
        );

    reviewContainer.innerHTML = "";

    reviewData.forEach(
        (item, index) => {

            const reviewCard =
                document.createElement(
                    "div"
                );

            reviewCard.className =
                "review-card";

            reviewCard.innerHTML = `
                <h3>
                    Question ${index + 1}
                </h3>

                <p>
                    <strong>
                        ${item.question}
                    </strong>
                </p>

                <p>
                    Your Answer:
                    ${item.userAnswer}
                </p>

                <p>
                    Correct Answer:
                    ${item.correctAnswer}
                </p>

                <p class="${
                    item.isCorrect
                    ? "review-correct"
                    : "review-wrong"
                }">
                    ${
                        item.isCorrect
                        ? "✓ Correct"
                        : "✗ Incorrect"
                    }
                </p>

                <p>
                    ${item.explanation}
                </p>
            `;

            reviewContainer.appendChild(
                reviewCard
            );
        }
    );
}

/* ACHIEVEMENT RENDERING*/

function renderAchievements() {

    const achievementList =
        document.getElementById(
            "achievement-list"
        );

    achievementList.innerHTML = "";

    achievements.forEach(
        achievement => {

            const unlocked =
                achievement.condition(
                    userStats
                );

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                unlocked

                ? "achievement-card achievement-unlocked"

                : "achievement-card achievement-locked";

            card.innerHTML = `
                <h3>
                    ${achievement.title}
                </h3>

                <p>
                    ${achievement.description}
                </p>

                <strong>
                    ${
                        unlocked
                        ? "Unlocked"
                        : "Locked"
                    }
                </strong>
            `;

            achievementList.appendChild(
                card
            );
        }
    );
}

/*  THEME SWITCHER */

function loadTheme() {

    const savedTheme =
        localStorage.getItem(
            "smartQuizTheme"
        );

    if (
        savedTheme ===
        "light"
    ) {

        document.body.classList.add(
            "light-theme"
        );
    }
}

function toggleTheme() {

    document.body.classList.toggle(
        "light-theme"
    );

    const currentTheme =

        document.body.classList.contains(
            "light-theme"
        )

        ? "light"

        : "dark";

    localStorage.setItem(
        "smartQuizTheme",
        currentTheme
    );
}

/* RESET STATS*/

function resetStats() {

    if (

        !confirm(
            "Reset all quiz statistics?"
        )

    ) return;

    localStorage.removeItem(
        "smartQuizStats"
    );

    location.reload();
}

/*CATEGORY SELECTION */

function setupCategoryButtons() {

    const categoryButtons =
        document.querySelectorAll(
            ".category-btn"
        );

    categoryButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    categoryButtons.forEach(
                        btn =>

                        btn.classList.remove(
                            "active-category"
                        )
                    );

                    button.classList.add(
                        "active-category"
                    );

                    selectedCategory =
                        button.dataset.category;
                }
            );
        }
    );
}
 
/*DIFFICULTY SELECTION */

function setupDifficultyButtons() {

    const difficultyButtons =
        document.querySelectorAll(
            ".difficulty-btn"
        );

    difficultyButtons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    difficultyButtons.forEach(
                        btn =>

                        btn.classList.remove(
                            "active-difficulty"
                        )
                    );

                    button.classList.add(
                        "active-difficulty"
                    );

                    selectedDifficulty =
                        button.dataset.difficulty;
                }
            );
        }
    );
}

/*  KEYBOARD SHORTCUTS*/

function setupKeyboardShortcuts() {

    document.addEventListener(
        "keydown",

        event => {

            if (

                event.key === "Enter"

                &&

                !document
                .getElementById(
                    "next-btn"
                )
                .classList.contains(
                    "hidden"
                )

            ) {

                nextQuestion();
            }
        }
    );
}

/*  EVENT LISTENERS*/

function setupButtons() {

    document
        .getElementById(
            "start-btn"
        )
        .addEventListener(
            "click",
            startQuiz
        );

    document
        .getElementById(
            "next-btn"
        )
        .addEventListener(
            "click",
            nextQuestion
        );

    document
        .getElementById(
            "play-again-btn"
        )
        .addEventListener(
            "click",
            startQuiz
        );

    document
        .getElementById(
            "dashboard-btn"
        )
        .addEventListener(
            "click",
            () =>
            showScreen(
                "dashboard"
            )
        );

    document
        .getElementById(
            "review-btn"
        )
        .addEventListener(
            "click",
            () => {

                renderReview();

                showScreen(
                    "review"
                );
            }
        );

    document
        .getElementById(
            "review-back-btn"
        )
        .addEventListener(
            "click",
            () =>
            showScreen(
                "result"
            )
        );

    document
        .getElementById(
            "leaderboard-btn"
        )
        .addEventListener(
            "click",
            () => {

                renderLeaderboard();

                showScreen(
                    "leaderboard"
                );
            }
        );

    document
        .getElementById(
            "leaderboard-back-btn"
        )
        .addEventListener(
            "click",
            () =>
            showScreen(
                "dashboard"
            )
        );

    document
        .getElementById(
            "achievements-btn"
        )
        .addEventListener(
            "click",
            () => {

                renderAchievements();

                showScreen(
                    "achievement"
                );
            }
        );

    document
        .getElementById(
            "achievement-back-btn"
        )
        .addEventListener(
            "click",
            () =>
            showScreen(
                "dashboard"
            )
        );

    document
        .getElementById(
            "reset-btn"
        )
        .addEventListener(
            "click",
            resetStats
        );

    document
        .getElementById(
            "theme-btn"
        )
        .addEventListener(
            "click",
            toggleTheme
        );
}

/* INITIALIZATION= */

document.addEventListener(
    "DOMContentLoaded",

    () => {

        loadStats();

        loadTheme();

        updateDashboardStats();

        setupCategoryButtons();

        setupDifficultyButtons();

        setupKeyboardShortcuts();

        setupButtons();
    }
);