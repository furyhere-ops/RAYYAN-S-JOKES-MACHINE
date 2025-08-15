// Array of Joke Objects - Rayyan's Jokes Machine
const jokes = [
    // --- FUNNY JOKES ---
    { id: 1, category: "Funny", text: "Why don't scientists trust atoms? Because they make up everything!" },
    { id: 2, category: "Funny", text: "What do you call a fake noodle? An impasta!" },
    { id: 3, category: "Funny", text: "Why did the scarecrow win an award? Because he was outstanding in his field!" },
    { id: 4, category: "Funny", text: "I told my wife she was drawing her eyebrows too high. She looked surprised." },
    { id: 5, category: "Funny", text: "What do you call a can opener that doesn't work? A can't opener!" },
    { id: 6, category: "Funny", text: "My dog used to chase people on a bike. It got so bad, I had to take his bike away." },
    { id: 7, category: "Funny", text: "How do you organize a space party? You planet!" },
    { id: 8, category: "Funny", text: "What do you call a boomerang that won't come back? A stick!" },
    { id: 9, category: "Funny", text: "What's orange and sounds like a parrot? A carrot!" },
    { id: 10, category: "Funny", text: "I'm reading a book about anti-gravity. It's impossible to put down!" },
    { id: 11, category: "Funny", text: "Why did the bicycle fall over? Because it was two-tired!" },
    { id: 12, category: "Funny", text: "What do you call a snowman with a six-pack? An abdominal snowman!" },
    { id: 13, category: "Funny", text: "Why don't skeletons fight each other? They don't have the guts." },
    { id: 14, category: "Funny", text: "Did you hear about the restaurant on the moon? Great food, no atmosphere." },
    { id: 15, category: "Funny", text: "What do you call a sad strawberry? A blueberry!" },
    { id: 16, category: "Funny", text: "My math teacher called me average. How mean!" },
    { id: 17, category: "Funny", text: "What's brown and sticky? A stick!" },
    { id: 18, category: "Funny", text: "Why did the coffee file a police report? It got mugged." },
    { id: 19, category: "Funny", text: "I used to be a baker, but I couldn't make enough dough." },
    { id: 20, category: "Funny", text: "Why was the M&M sent to jail? For being a chocolate chip." },
    { id: 21, category: "Funny", text: "What do you call cheese that isn't yours? Nacho cheese!" },
    { id: 22, "category": "Funny", "text": "How do you make a tissue dance? Put a little boogie in it!" },
    { id: 23, "category": "Funny", "text": "Why did the tomato turn red? Because it saw the salad dressing!" },
    { id: 24, "category": "Funny", "text": "What's the best thing about Switzerland? I don't know, but the flag is a big plus." },
    { id: 25, "category": "Funny", "text": "What do you call a fish with no eyes? Fsh!" },
    { id: 26, "category": "Funny", "text": "I only know 25 letters of the alphabet. I don't know Y." },
    { id: 27, "category": "Funny", "text": "Why did the computer go to the doctor? Because it had a virus!" },
    { id: 28, "category": "Funny", "text": "What's a vampire's favorite fruit? A neck-tarine!" },
    { id: 29, "category": "Funny", "text": "Why don't eggs tell jokes? Because they'd crack each other up!" },
    { id: 30, "category": "Funny", "text": "What do you call a lazy kangaroo? Pouch potato!" },
    { id: 31, "category": "Funny", "text": "What did the grape say when it got stepped on? Nothing, it just let out a little wine!" },
    { id: 32, "category": "Funny", "text": "What do you call a sleeping bull? A bulldozer!" },
    { id: 33, "category": "Funny", "text": "Why did the chicken cross the playground? To get to the other slide!" },
    { id: 34, "category": "Funny", "text": "What do you call a wealthy, artistic cat? Purr-casso!" },
    { id: 35, "category": "Funny", "text": "How do you catch a squirrel? Climb a tree and act like a nut!" },
    { id: 36, "category": "Funny", "text": "What did one wall say to the other wall? I'll meet you at the corner!" },
    { id: 37, "category": "Funny", "text": "Why did the man get fired from the orange juice factory? He couldn't concentrate." },
    { id: 38, "category": "Funny", "text": "What's a magician's favorite type of car? A card-illac!" },
    { id: 39, "category": "Funny", "text": "Why are ghosts bad liars? Because you can see right through them!" },
    { id: 40, "category": "Funny", "text": "What do you call a bear with no teeth? A gummy bear!" },
    { id: 41, "category": "Funny", "text": "What's green and has wheels? Grass, I lied about the wheels." },
    { id: 42, "category": "Funny", "text": "Why did the student eat his homework? Because the teacher said it was a piece of cake." },
    { id: 43, "category": "Funny", "text": "What do you call a sad piece of cheese? Blue cheese." },
    { id: 44, "category": "Funny", "text": "Why did the bank break up with the credit card? It had too many issues." },
    { id: 45, "category": "Funny", "text": "What do you get if you cross a snowman and a vampire? Frostbite!" },
    { id: 46, "category": "Funny", "text": "What do you call a belt made of watches? A waist of time!" },
    { id: 47, "category": "Funny", "text": "How do you make holy water? You boil the hell out of it." },
    { id: 48, "category": "Funny", "text": "What's a foot long and smells? A shoe!" },
    { id: 49, "category": "Funny", "text": "Why did the cookie go to the doctor? Because it felt crummy." },
    { id: 50, "category": "Funny", "text": "What's a pirate's favorite letter? Rrr!" },
    { id: 51, "category": "Funny", "text": "What do you call a blind dinosaur? A Do-you-think-he-saurus!" },
    { id: 52, "category": "Funny", "text": "What do you call a cow with no legs? Ground beef!" },
    { id: 53, "category": "Funny", "text": "What did the ocean say to the sailboat? Nothing, it just waved." },
    { id: 54, "category": "Funny", "text": "Why did the frog take the bus? His car was toad!" },
    { id: 55, "category": "Funny", "text": "What's a ghost's favorite dessert? Ice scream!" },
    { id: 56, "category": "Funny", "text": "What do you call an alligator in a vest? An investigator!" },
    { id: 57, "category": "Funny", "text": "Why did the donut go to the dentist? It needed a filling!" },
    { id: 58, "category": "Funny", "text": "What did one toilet say to the other? You look a bit flushed." },
    { id: 59, "category": "Funny", "text": "What do you call a sleeping bull? A bulldozer!" },
    { id: 60, "category": "Funny", "text": "What kind of music do planets like? Nep-tunes!" },
    { id: 61, "category": "Funny", "text": "What did the left eye say to the right eye? Between us, something smells!" },
    { id: 62, "category": "Funny", "text": "What do you call a sad strawberry? A blueberry." },
    { id: 63, "category": "Funny", "text": "Why don't scientists trust stairs? Because they're always up to something." },
    { id: 64, "category": "Funny", "text": "What do you call a man with a rubber toe? Roberto!" },
    { id: 65, "category": "Funny", "text": "What do you call a boomerang that won't come back? A stick." },
    { id: 66, "category": "Funny", "text": "Why was the math book sad? It had too many problems." },
    { id: 67, "category": "Funny", "text": "What's a good way to catch a squirrel? Act like a nut!" },
    { id: 68, "category": "Funny", "text": "What do you call a fake noodle? An impasta." },
    { id: 69, "category": "Funny", "text": "What's a mushroom's favorite room in the house? The living room." },
    { id: 70, "category": "Funny", "text": "Why did the coffee report the tea to the police? It got mugged." },
    { id: 71, "category": "Funny", "text": "What do you call a blind deer? No-eye deer." },
    { id: 72, "category": "Funny", "text": "Why did the student bring a ladder to school? Because he wanted to go to high school." },
    { id: 73, "category": "Funny", "text": "What do you call a sad pizza? A deep-dish-appointment." },
    { id: 74, "category": "Funny", "text": "What did one hat say to the other? You stay here, I'll go on ahead." },
    { id: 75, "category": "Funny", "text": "Why did the scarecrow win an award? Because he was outstanding in his field." },
    { id: 76, "category": "Funny", "text": "What do you call a group of cows playing instruments? A moo-sical!" },
    { id: 77, "category": "Funny", "text": "What's a potato's favorite TV show? The Late Show with Spud Colbert." },
    { id: 78, "category": "Funny", "text": "What do you call a talking chameleon? A blabber-leon." },
    { id: 79, "category": "Funny", "text": "Why did the picture go to jail? Because it was framed." },
    { id: 80, "category": "Funny", "text": "What do you call a snoring T-Rex? A dino-snore!" },
    { id: 81, "category": "Funny", "text": "What do you call a pencil with two erasers? Pointless." },
    { id: 82, "category": "Funny", "text": "Why did the drum get sent to jail? It was arrested for beating." },
    { id: 83, "category": "Funny", "text": "What's a vampire's favorite type of coffee? Decoffinated." },
    { id: 84, "category": "Funny", "text": "Why did the soda get an award? Because it was outstanding!" },
    { id: 85, "category": "Funny", "text": "What do you call a pig that does karate? A pork chop!" },
    { id: 86, "category": "Funny", "text": "Why did the bicycle fall over? Because it was two-tired!" },
    { id: 87, "category": "Funny", "text": "What do you call a factory that makes good products? A satisfactory!" },
    { id: 88, "category": "Funny", "text": "What did the janitor say when he jumped out of the closet? Supplies!" },
    { id: 89, "category": "Funny", "text": "Why did the golfer bring two pairs of pants? In case he got a hole in one." },
    { id: 90, "category": "Funny", "text": "What do you call a lazy kangaroo? Pouch potato." },
    { id: 91, "category": "Funny", "text": "What's a dog's favorite kind of pizza? Pupperoni!" },
    { id: 92, "category": "Funny", "text": "Why did the skeleton not cross the road? He didn't have the guts." },
    { id: 93, "category": "Funny", "text": "What do you call a nervous javelin thrower? Shakespeare." },
    { id: 94, "category": "Funny", "text": "What do you call a sad piece of cheese? Blue cheese." },
    { id: 95, "category": "Funny", "text": "What do you call an angry bird? A cross-bill." },
    { id: 96, "category": "Funny", "text": "Why don't we tell secrets in a cornfield? Too many ears." },
    { id: 97, "category": "Funny", "text": "What's a fish's favorite instrument? A bass guitar!" },
    { id: 98, "category": "Funny", "text": "What do you call a pile of cats? A meowtain!" },
    { id: 99, "category": "Funny", "text": "Why did the computer wear glasses? To improve its web-site!" },
    { id: 100, "category": "Funny", "text": "I used to play piano by ear, but now I use my hands." },

    // --- PROGRAMMING JOKES ---
    { id: 101, category: "Programming", text: "There are 10 types of people in the world: those who understand binary, and those who don't." },
    { id: 102, category: "Programming", text: "Debugging: Removing the needles from the haystack, only to realize the haystack was the needle." },
    { id: 103, category: "Programming", text: "Java is like a bad relationship. It's all about exceptions." },
    { id: 104, category: "Programming", text: "Why was the JavaScript developer sad? Because he didn't Node how to Express himself." },
    { id: 105, category: "Programming", text: "Why do programmers prefer dark mode? Because light attracts bugs!" },
    { id: 106, category: "Programming", text: "Measuring programming progress by lines of code is like measuring aircraft building progress by weight." },
    { id: 107, category: "Programming", text: "What's a programmer's favorite place to hang out? Foo Bar." },
    { id: 108, category: "Programming", text: "Why did the programmer quit his job? He didn't get arrays." },
    { id: 109, category: "Programming", text: "How do you comfort a JavaScript bug? You console it." },
    { id: 110, category: "Programming", text: "There are only two hard things in computer science: cache invalidation, naming things, and off-by-one errors." },
    { id: 111, category: "Programming", text: "Why do C++ programmers wear glasses? Because they don't C#." },
    { id: 112, category: "Programming", text: "What do you call a security breach at a programming conference? A stack overflow." },
    { id: 113, category: "Programming", text: "Why did the developer go broke? Because he used up all his cache!" },
    { id: 114, category: "Programming", text: "Debugging: Removing the needles from the haystack, only to find the haystack was the problem." },
    { id: 115, category: "Programming", text: "What's a programmer's favorite place to hang out? Foo Bar." },
    { id: 116, category: "Programming", text: "How many programmers does it take to change a light bulb? None, that's a hardware problem." },
    { id: 117, category: "Programming", text: "Why did the CSS developer break up with the HTML developer? They just couldn't style together." },
    { id: 118, category: "Programming", text: "What's a programmer's favorite kind of music? Algo-rhythm and Blues." },
    { id: 119, category: "Programming", text: "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'" },
    { id: 120, category: "Programming", text: "Why do programmers always mix up Halloween and Christmas? Because Oct 31 == Dec 25!" },
    { id: 121, category: "Programming", text: "What's a programmer's least favorite day? Caturday, because it has too many purr-fect errors." },
    { id: 122, category: "Programming", text: "What do you call a programmer who's always angry? Grumpy code." },
    { id: 123, category: "Programming", text: "Optimist: 'The glass is half full.' Pessimist: 'The glass is half empty.' Programmer: 'The glass is twice as large as necessary.'" },
    { id: 124, category: "Programming", text: "Why was the web developer bad at poker? Because he was always folding." },
    { id: 125, category: "Programming", text: "What's the object-oriented way to become wealthy? Inheritance." },
    { id: 126, category: "Programming", text: "Knock, knock. Who's there? Long pause... Java." },
    { id: 127, category: "Programming", text: "Why was the computer cold? Because it left its Windows open." },
    { id: 128, category: "Programming", text: "What's a programmer's favorite snack? Microchips." },
    { id: 129, category: "Programming", text: "My code doesn't work. I don't know why. My code works. I don't know why." },
    { id: 130, category: "Programming", text: "Why did the developer quit his job? He didn't get arraysed." },
    { id: 131, category: "Programming", text: "What's a database's favorite type of music? SQL-funk." },
    { id: 132, category: "Programming", text: "Why was the JavaScript array stuck in a loop? Because it kept thinking it was an object." },
    { id: 133, category: "Programming", text: "What's a programmer's favorite game? Solitaire, because they prefer working alone." },
    { id: 134, category: "Programming", text: "Why don't programmers like nature? It has too many branches." },
    { id: 135, category: "Programming", text: "What do you call a programmer who knows their stuff? Full stack." },
    { id: 136, category: "Programming", text: "Why did the developer bring a ladder to work? Because they wanted to reach new heights in their code." },
    { id: 137, category: "Programming", text: "What's the difference between a programmer and a non-programmer? A programmer knows how to count from 0." },
    { id: 138, category: "Programming", text: "How do you tell if a programmer is an extrovert? They look at your shoes when they talk to you." },
    { id: 139, category: "Programming", text: "What's a programmer's favorite type of boat? A data-boat." },
    { id: 140, category: "Programming", text: "Why did the software engineer break up with the UX designer? He said, 'I just don't see the interface between us.'" },
    { id: 141, category: "Programming", text: "What's the best thing about booleans? Even if you're wrong, you're only off by a bit." },
    { id: 142, category: "Programming", text: "Why are keyboards always so tired? Because they have too many 'shifts'." },
    { id: 143, category: "Programming", text: "What's a programmer's favorite kind of sandwich? A byte-sized one." },
    { id: 144, category: "Programming", text: "Why did the developer get locked out of his house? He forgot his keys." },
    { id: 145, category: "Programming", text: "What's a programmer's favorite holiday? App-ril Fools' Day." },
    { id: 146, category: "Programming", text: "Why do programmers get paid so much? Because they do all the hard work while the computer does the easy work." },
    { id: 147, category: "Programming", text: "My computer died today. It was a Dell." },
    { id: 148, category: "Programming", text: "What do you call a very small, well-behaved programmer? A micro-softie." },
    { id: 149, category: "Programming", text: "Why was the programming interview so intense? They really tried to find his 'logic' gate." },
    { id: 150, category: "Programming", text: "What did the compiler say to the programmer? 'You've got some errors, but I'm not going to tell you where.'" },
    { id: 151, category: "Programming", text: "What's a programmer's favorite type of car? A RAM-bler." },
    { id: 152, category: "Programming", text: "Why did the programmer take up gardening? He wanted to grow a better root directory." },
    { id: 153, category: "Programming", text: "What's the difference between a good programmer and a great programmer? A good programmer writes code. A great programmer deletes code." },
    { id: 154, category: "Programming", text: "Why do programmers always use a debugger? Because they're always in a state of confusion." },
    { id: 155, category: "Programming", text: "What do you call a computer that sings? A Dell-ightful machine!" },
    { id: 156, category: "Programming", text: "Why did the network go down? Because it couldn't handle the traffic." },
    { id: 157, category: "Programming", text: "What's a programmer's favorite kind of weather? Cloud-y with a chance of data." },
    { id: 158, category: "Programming", text: "How many programmers does it take to screw in a light bulb? One, but they'll spend 6 months writing the documentation." },
    { id: 159, category: "Programming", text: "Why was the variable always running late? Because it was declared 'volatile'." },
    { id: 160, category: "Programming", text: "What do you call a developer who can't commit? A Git-ter." },
    { id: 161, category: "Programming", text: "Why did the web developer quit his job? He didn't like the CSS-tems." },
    { id: 162, category: "Programming", text: "What's a programmer's favorite kind of dog? A terabyte." },
    { id: 163, category: "Programming", text: "Why did the array get lonely? Because it had no elements." },
    { id: 164, category: "Programming", text: "What's a database's favorite type of sport? SQL-leyball." },
    { id: 165, category: "Programming", text: "Why are programmers always tired? Because they're always working with bytes." },
    { id: 166, category: "Programming", text: "What do you call a lazy programmer? A compiler." },
    { id: 167, category: "Programming", text: "Why was the JavaScript file feeling insecure? Because it didn't have any 'const' declarations." },
    { id: 168, category: "Programming", text: "What do you call a programmer who sells their house? A de-bugger." },
    { id: 169, category: "Programming", text: "Why did the programmer get stuck in the shower? The shampoo bottle said, 'Lather, Rinse, Repeat.'" },
    { id: 170, category: "Programming", text: "What's a programmer's favorite type of tea? Java-licious." },
    { id: 171, category: "Programming", text: "Why did the SQL database break up with the NoSQL database? It felt like they had too many 'relationships'." },
    { id: 172, category: "Programming", text: "What do you call a bear that programs? A bear-y good coder!" },
    { id: 173, category: "Programming", text: "Why did the developer bring a map to work? So he wouldn't get lost in the server rack." },
    { id: 174, category: "Programming", text: "What's a programmer's favorite type of tree? A binary tree." },
    { id: 175, category: "Programming", text: "Why was the compiler a terrible comedian? It always gave syntax errors instead of punchlines." },
    { id: 176, category: "Programming", text: "What do you call a security expert who likes to eat? A byte-sized hacker." },
    { id: 177, category: "Programming", text: "Why do programmers confuse Christmas and Halloween? Because Oct 31 equals Dec 25." },
    { id: 178, category: "Programming", text: "What's a programmer's favorite part of a joke? The punchline, after they've debugged it." },
    { id: 179, category: "Programming", text: "Why did the web server go to therapy? It had too many requests." },
    { id: 180, category: "Programming", text: "What do you call a programmer who's afraid of commitment? A non-commital variable." },
    { id: 181, category: "Programming", text: "Why did the computer cross the road? To get to the other side .com." },
    { id: 182, category: "Programming", text: "What's a programmer's favorite animal? A Python." },
    { id: 183, category: "Programming", text: "Why was the programmer always calm? Because they had good exception handling." },
    { id: 184, category: "Programming", text: "What do you call a group of programmers who sing together? A co-chorus." },
    { id: 185, category: "Programming", text: "Why did the developer get kicked out of the band? He couldn't find the right 'key'." },
    { id: 186, category: "Programming", text: "What's a programmer's favorite type of game? Memory Lane." },
    { id: 187, category: "Programming", text: "Why don't programmers get cold? Because they have too many layers." },
    { id: 188, category: "Programming", text: "What's a programmer's favorite kind of pie? Pi." },
    { id: 189, category: "Programming", text: "Why was the C++ developer so bad at hide-and-seek? Because he always used 'goto'." },
    { id: 190, category: "Programming", text: "What do you call a programming language that's always late? Pro-crastina-tion." },
    { id: 191, category: "Programming", text: "Why did the database administrator get angry? Someone was making too many 'alter'cations." },
    { id: 192, category: "Programming", text: "What's a programmer's favorite type of fruit? An Apple (if they work at Apple)." },
    { id: 193, category: "Programming", text: "Why was the network engineer always in a hurry? He had to keep up with the 'packets'." },
    { id: 194, category: "Programming", text: "What's a programmer's favorite type of dance? The algo-rhythm." },
    { id: 195, category: "Programming", text: "Why did the code get a promotion? Because it was always executing well." },
    { id: 196, category: "Programming", text: "What do you call a programmer's pet that barks in binary? A one-oh-one-derful dog." },
    { id: 197, category: "Programming", text: "Why was the programmer a good detective? He always found the 'root' cause." },
    { id: 198, category: "Programming", text: "What's a programmer's favorite type of movie? Sci-fi, because it's full of 'data'." },
    { id: 199, category: "Programming", text: "Why did the developer refuse to play cards? Because he was afraid of 'stack' overflows." },
    { id: 200, category: "Programming", text: "What do you call a happy programmer? Content-ed." },
    { id: 201, category: "Programming", text: "Why did the compiler get upset? It had too many 'errors' in its life." },
    { id: 202, category: "Programming", text: "What's a programmer's favorite type of coffee? A byte-sized cup." },
    { id: 203, category: "Programming", text: "Why was the testing team always happy? Because they found all the 'bugs'." },
    { id: 204, category: "Programming", "text": "What do you call a programmer who can't swim? A 'null' pointer." },
    { id: 205, category: "Programming", "text": "Why did the operating system go to school? To learn how to 'boot' up." },
    { id: 206, category: "Programming", "text": "What's a programmer's favorite type of weather? Clear skies, so they can see the 'cloud' clearly." },
    { id: 207, category: "Programming", "text": "Why don't programmers like elevators? Too many ups and downs in their 'stack'." },

    // --- DOCTOR JOKES ---
    { id: 501, category: "Doctor", text: "Patient: Doctor, I have a pain in my eye when I drink coffee. Doctor: Try taking the spoon out of the cup." },
    { id: 502, category: "Doctor", text: "Why did the doctor carry a red pen? In case he needed to draw blood." },
    { id: 503, category: "Doctor", text: "Doctor: I'm afraid I have bad news and bad news. Patient: Oh dear, what's the bad news? Doctor: You have 24 hours to live. Patient: And the other bad news? Doctor: I've been trying to reach you since yesterday." },
    { id: 504, category: "Doctor", text: "Patient: Doctor, I think I'm a pair of curtains. Doctor: Pull yourself together!" },
    { id: 505, category: "Doctor", text: "Why did the invisible man turn down the doctor's offer? He couldn't see himself doing it." },
    { id: 506, category: "Doctor", text: "What's a doctor's favorite kind of music? Anything with a good 'heart' beat." },
    { id: 507, category: "Doctor", text: "Why did the doctor get fired from the hospital? He had no patience." },
    { id: 508, category: "Doctor", text: "What did the doctor say to the patient who complained about a sore throat? 'Sounds like you have a case of the Mondays.'" },
    { id: 509, category: "Doctor", text: "Why was the math book sad? It had too many problems, and the doctor couldn't solve them." },
    { id: 510, category: "Doctor", text: "What do you call a doctor who fixes websites? A URL-ologist." },
    { id: 511, category: "Doctor", text: "Why did the doctor open a restaurant? He wanted to serve a balanced diet." },
    { id: 512, category: "Doctor", text: "What's a doctor's favorite type of coffee? De-caf-ine!" },
    { id: 513, category: "Doctor", text: "Why did the doctor go to art school? He wanted to learn how to draw blood without fainting." },
    { id: 514, category: "Doctor", text: "What's the difference between a doctor and a lawyer? One tries to cure you, the other tries to bill you." },
    { id: 515, category: "Doctor", text: "Why did the patient bring a ladder to the doctor's office? He heard the doctor was a high achiever." },
    { id: 516, category: "Doctor", text: "What did the doctor say when a patient swallowed a spoon? 'Don't stir.'" },
    { id: 517, category: "Doctor", text: "Why did the skeleton not go to the doctor? He didn't have the guts." },
    { id: 518, category: "Doctor", text: "What's a doctor's favorite fruit? A blood orange." },
    { id: 519, category: "Doctor", text: "Why did the doctor always carry a pencil behind his ear? He liked to draw conclusions." },
    { id: 520, category: "Doctor", text: "What do you call a fake doctor? A quack-titioner." },
    { id: 521, category: "Doctor", text: "Why did the doctor prescribe a map? For a patient who was always losing their way." },
    { id: 522, category: "Doctor", text: "What's a doctor's favorite type of joke? One that's good for your health!" },
    { id: 523, category: "Doctor", text: "Why did the patient bring a piece of rope to the doctor? He wanted to tie up loose ends." },
    { id: 524, category: "Doctor", text: "What did the doctor say to the patient who thought he was a dog? 'Have a seat, Rover.'" },
    { id: 525, category: "Doctor", text: "Why did the doctor get lost in the forest? He couldn't find his way back to the 'root' canal." },
    { id: 526, category: "Doctor", text: "What's a doctor's favorite sport? Golf, because of all the 'putts'." },
    { id: 527, category: "Doctor", text: "Why did the patient feel better after seeing the doctor? The doctor gave him a dose of good humor." },
    { id: 528, category: "Doctor", text: "What did the doctor say to the worried mother? 'Don't worry, I've seen worse... in medical textbooks!'" },
    { id: 529, category: "Doctor", text: "Why did the doctor always wear clean shoes? He didn't want to get 'sole' infections." },
    { id: 530, category: "Doctor", text: "What's a doctor's favorite type of car? A heal-thy one." },
    { id: 531, category: "Doctor", text: "Why did the patient sue the hospital? He got an IV of concentrated orange juice." },
    { id: 532, category: "Doctor", text: "What's a doctor's favorite movie genre? Docu-mentaries." },
    { id: 533, category: "Doctor", text: "Why did the doctor write on the wall? He wanted to make a quick 'note'." },
    { id: 534, category: "Doctor", text: "What do you call a doctor who works with animals? A vet-eran." },
    { id: 535, category: "Doctor", text: "Why did the patient stop seeing the doctor? He kept giving him the same old pills." },
    { id: 536, category: "Doctor", text: "What's a doctor's favorite dessert? An Rx-cellent cake." },
    { id: 537, category: "Doctor", text: "Why did the doctor bring a ladder to the operating room? To perform high-level surgery." },
    { id: 538, category: "Doctor", text: "What did the doctor say to the cheese? 'You look gouda!'" },
    { id: 539, category: "Doctor", text: "Why did the doctor get an award? He had outstanding bedside manner." },
    { id: 540, category: "Doctor", text: "What's a doctor's favorite kind of plant? A heal-ing herb." },
    { id: 541, category: "Doctor", text: "Why did the patient refuse surgery? He was afraid of cutting corners." },
    { id: 542, category: "Doctor", text: "What did the doctor say to the impatient patient? 'Patience is a virtue!'" },
    { id: 543, category: "Doctor", text: "Why did the doctor get a speeding ticket? He was rushing to save time." },
    { id: 544, category: "Doctor", text: "What's a doctor's favorite game? Operation." },
    { id: 545, category: "Doctor", text: "Why did the patient bring a pencil to the doctor's office? To draw blood, if necessary." },
    { id: 546, category: "Doctor", text: "What do you call a doctor who specializes in eyes, ears, and throat? A nose-it-all." },
    { id: 547, category: "Doctor", text: "Why did the doctor retire early? He lost his 'patients'." },
    { id: 548, category: "Doctor", text: "What's a doctor's favorite instrument? The organ." },
    { id: 549, category: "Doctor", text: "Why did the patient go to the doctor with a broken leg? He heard the doctor was good at mending things." },
    { id: 550, category: "Doctor", text: "What did the doctor say about the light switch? 'It's on, and it's off.'" },
    { id: 551, category: "Doctor", text: "Why did the doctor get confused during surgery? He couldn't find his 'bearings'." },
    { id: 552, category: "Doctor", text: "What's a doctor's favorite kind of weather? Clear skies, so he can see clearly." },
    { id: 553, category: "Doctor", text: "Why did the patient get a referral to a chef? He kept complaining about heartburn." },
    { id: 554, category: "Doctor", text: "What did the doctor say to the fish? 'How are you feeling, gill-ty?'" },
    { id: 555, category: "Doctor", text: "Why was the doctor always calm? He had good 'temper'-ature control." },
    { id: 556, category: "Doctor", text: "What's a doctor's favorite kind of school? Med-ical school." },
    { id: 557, category: "Doctor", text: "Why did the patient get stuck in the waiting room? He couldn't find the 'exit' sign." },
    { id: 558, category: "Doctor", text: "What did the doctor say to the plant? 'You need to take root!'" },
    { id: 559, category: "Doctor", text: "Why did the doctor get into trouble? He was caught taking 'shortcuts'." },
    { id: 560, category: "Doctor", text: "What's a doctor's favorite type of bread? Whole grain, for a healthy heart." },
    { id: 561, category: "Doctor", text: "Why did the patient refuse the MRI? He was afraid of getting 'scanned'." },
    { id: 562, category: "Doctor", text: "What did the doctor say to the comedian? 'Your jokes are killing me!'" },
    { id: 563, category: "Doctor", text: "Why did the doctor get an award for his bedside manner? He was very 'patient'." },
    { id: 564, category: "Doctor", text: "What's a doctor's favorite type of painting? A still life, because it's so calm." },
    { id: 565, category: "Doctor", text: "Why did the patient bring a dictionary to the doctor? He wanted to look up his symptoms." },
    { id: 566, category: "Doctor", text: "What did the doctor say to the broken bone? 'I'll fix you up, you're in good hands!'" },
    { id: 567, category: "Doctor", text: "Why was the doctor so good at puzzles? He knew how to put all the 'pieces' together." },
    { id: 568, category: "Doctor", text: "What's a doctor's favorite board game? Operation." },
    { id: 569, category: "Doctor", text: "Why did the patient wear sunglasses to the doctor's office? He wanted to avoid a 'bright' diagnosis." },
    { id: 570, category: "Doctor", text: "What did the doctor say to the cloud? 'You're looking a bit under the weather.'" },
    { id: 571, category: "Doctor", text: "Why did the doctor bring a compass to work? He wanted to find his 'bearing' on the case." },
    { id: 572, category: "Doctor", text: "What's a doctor's favorite kind of bird? A stetho-scope." },
    { id: 573, category: "Doctor", text: "Why did the patient bring a map to the doctor? He heard the doctor was good at finding solutions." },
    { id: 574, category: "Doctor", text: "What did the doctor say to the tired patient? 'You need more 'R&R' - rest and recovery!'" },
    { id: 575, category: "Doctor", text: "Why did the doctor always carry a flashlight? To shed some light on the problem." },
    { id: 576, category: "Doctor", text: "What's a doctor's favorite type of exercise? Heart-pumping cardio." },
    { id: 577, category: "Doctor", text: "Why did the patient get a bad report card? He was always skipping 'check-ups'." },
    { id: 578, category: "Doctor", text: "What did the doctor say to the computer? 'You've got a virus!'" },
    { id: 579, category: "Doctor", text: "Why did the doctor bring a watch to surgery? He wanted to keep track of the 'time' of operation." },
    { id: 580, category: "Doctor", text: "What's a doctor's favorite kind of story? A 'case' study." },
    { id: 581, category: "Doctor", text: "Why did the patient bring a broom to the doctor? He heard the doctor swept away illnesses." },
    { id: 582, category: "Doctor", text: "What did the doctor say to the worried patient? 'Just breathe, you'll be fine!'" },
    { id: 583, category: "Doctor", text: "Why did the doctor get a prize for his handwriting? It was illegible, but consistently so." },
    { id: 584, category: "Doctor", text: "What's a doctor's favorite type of dance? The operation shuffle." },
    { id: 585, category: "Doctor", text: "Why did the patient bring a pillow to the doctor? He wanted a soft place to land his 'headaches'." },
    { id: 586, category: "Doctor", text: "What did the doctor say to the sleepy patient? 'Wake up and smell the coffee!'" },
    { id: 587, category: "Doctor", text: "Why did the doctor get confused by the twins? He couldn't tell them apart." },
    { id: 588, category: "Doctor", text: "What's a doctor's favorite type of car? A 'heal'-ing machine." },
    { id: 589, category: "Doctor", text: "Why did the patient bring a blanket to the doctor? He heard the doctor's office was 'chilly'." },
    { id: 590, category: "Doctor", text: "What did the doctor say to the worried computer? 'Don't worry, I can 'debug' you!'" },
    { id: 591, category: "Doctor", text: "Why did the doctor go to the bakery? He needed to get some 'dough' for his patients." },
    { id: 592, category: "Doctor", text: "What's a doctor's favorite place to visit? The 'emergency' room." },
    { id: 593, category: "Doctor", text: "Why did the patient bring a camera to the doctor? He wanted to 'capture' the moment of healing." },
    { id: 594, category: "Doctor", text: "What did the doctor say to the tired nurse? 'You need a 'shot' of energy!'" },
    { id: 595, category: "Doctor", text: "Why did the doctor always have a smile? He loved his 'work'." },
    { id: 596, category: "Doctor", text: "What's a doctor's favorite type of weather? A 'clear' diagnosis." },
    { id: 597, category: "Doctor", text: "Why did the patient bring a magnet to the doctor? He heard the doctor had a 'pull' with patients." },
    { id: 598, category: "Doctor", text: "What did the doctor say to the worried family? 'Everything will be 'alright'!'" },
    { id: 599, category: "Doctor", text: "Why did the doctor go to the circus? He heard they had a lot of 'patients' there." },
    { id: 600, category: "Doctor", text: "What's a doctor's favorite kind of music? Anything with a good 'pulse'." },
    { id: 601, category: "Doctor", text: "Why did the patient bring a remote control to the doctor? He wanted to 'control' his health." },
    { id: 602, category: "Doctor", text: "What did the doctor say to the happy patient? 'Glad to see you're feeling 'well'!'" },


    // --- GAMING JOKES ---
    { id: 603, category: "Gaming", text: "Why did the gamer break up with his girlfriend? She kept pausing his online game." },
    { id: 604, category: "Gaming", text: "What's a gamer's favorite type of music? Anything with a good 'beat 'em up' rhythm!" },
    { id: 605, category: "Gaming", text: "Why don't gamers get lost? Because they always know where the 'spawn' point is." },
    { id: 606, category: "Gaming", text: "What do you call a zombie who loves to play games? A dead-icated gamer." },
    { id: 607, category: "Gaming", text: "Why was the video game character always calm? Because he had good 'health' points." },
    { id: 608, category: "Gaming", text: "What's a gamer's favorite kind of cookie? An 'oreo' (as in, 'oh, reload!')." },
    { id: 609, category: "Gaming", text: "Why did the gamer go to art school? He wanted to learn how to draw 'loot'." },
    { id: 610, category: "Gaming", text: "What do you call a sad gamer? A 'console'-ation prize." },
    { id: 611, category: "Gaming", text: "Why did the gamer get kicked out of the band? He kept mashing buttons instead of playing notes." },
    { id: 612, category: "Gaming", text: "What's a gamer's favorite kind of sandwich? A 'level up' sub." },
    { id: 613, category: "Gaming", text: "Why did the console break up with the TV? It just couldn't 'pixelate' their relationship." },
    { id: 614, category: "Gaming", text: "What's a gamer's favorite type of weather? Controller-able." },
    { id: 615, category: "Gaming", text: "Why did the gamer get a ticket? He was caught 'speedrunning' through a red light." },
    { id: 616, category: "Gaming", text: "What do you call a lazy gamer? A 'couch' co-op player." },
    { id: 617, category: "Gaming", text: "Why did the developer go broke? He kept losing all his 'coins'." },
    { id: 618, category: "Gaming", text: "What's a gamer's favorite insect? A 'bug' that gets patched." },
    { id: 619, category: "Gaming", text: "Why did the gamer wear glasses? To improve his 'vision' in the game." },
    { id: 620, category: "Gaming", text: "What do you call a ghost who loves to game? A 'spirit' level player." },
    { id: 621, category: "Gaming", text: "Why did the gamer bring a ladder to the tournament? He wanted to reach the 'next level'." },
    { id: 622, category: "Gaming", text: "What's a gamer's favorite type of exercise? 'Quest'-ing." },
    { id: 623, category: "Gaming", text: "Why did the game get a promotion? Because it was always 'leveling up'." },
    { id: 624, category: "Gaming", text: "What do you call a gamer who's also a great chef? A 'pro-gamer' with a 'recipe' for success." },
    { id: 625, category: "Gaming", text: "Why did the gamer bring a pencil to the competition? To 'draw' out his strategy." },
    { id: 626, category: "Gaming", text: "What's a gamer's favorite fruit? A 'power-up' berry." },
    { id: 627, category: "Gaming", text: "Why did the gamer get an award? He had outstanding 'game-play'." },
    { id: 628, category: "Gaming", text: "What do you call a computer that loves to game? A 'gaming' rig." },
    { id: 629, category: "Gaming", text: "Why did the gamer get confused during a puzzle game? He couldn't find the right 'piece' of information." },
    { id: 630, category: "Gaming", text: "What's a gamer's favorite type of car? A 'race' car, of course!" },
    { id: 631, category: "Gaming", text: "Why did the patient bring a controller to the doctor? He wanted to 'control' his health." },
    { id: 632, category: "Gaming", text: "What do you call a gaming mouse that's also a detective? A 'pointer' for clues." },
    { id: 633, category: "Gaming", text: "Why did the gamer get good grades? He was always 'studying' the game mechanics." },
    { id: 634, category: "Gaming", text: "What's a gamer's favorite type of animal? A 'console' cat." },
    { id: 635, category: "Gaming", text: "Why did the game get emotional? It had too many 'cutscenes'." },
    { id: 636, category: "Gaming", text: "What do you call a very small, well-behaved gamer? A 'mini-boss'." },
    { id: 637, category: "Gaming", text: "Why did the gamer refuse to play cards? He was afraid of 'lag'." },
    { id: 638, category: "Gaming", text: "What's a gamer's favorite holiday? 'Level-up' Day." },
    { id: 639, category: "Gaming", text: "Why did the game stop working? It had too many 'glitches'." },
    { id: 640, category: "Gaming", text: "What do you call a programmer who plays a lot of games? A 'code' warrior." },
    { id: 641, category: "Gaming", text: "Why did the gamer bring a map to the virtual world? He didn't want to get 'lost'." },
    { id: 642, category: "Gaming", text: "What's a gamer's favorite type of joke? One with a good 'punch-out' line." },
    { id: 643, category: "Gaming", text: "Why did the gamer get a job at the bakery? He loved making 'dough' for new games." },
    { id: 644, category: "Gaming", text: "What do you call a game that's always singing? A 'melody' of pixels." },
    { id: 645, category: "Gaming", text: "Why did the gamer always carry a flashlight? To shed some light on hidden 'easter eggs'." },
    { id: 646, category: "Gaming", text: "What's a gamer's favorite type of exercise? Button-mashing." },
    { id: 647, category: "Gaming", text: "Why did the patient get a bad report card? He was always 'respawning' in class." },
    { id: 648, category: "Gaming", text: "What do you call a gamer who's always happy? A 'joy-stick' enthusiast." },
    { id: 649, category: "Gaming", text: "Why did the game get stuck in traffic? It was downloading too slowly." },
    { id: 650, category: "Gaming", text: "What's a gamer's favorite type of book? A 'strategy' guide." },
    { id: 651, category: "Gaming", text: "Why did the gamer bring a remote control to the party? He wanted to 'control' the music." },
    { id: 652, category: "Gaming", text: "What do you call a gamer who can't swim? A 'water-logged' player." },
    { id: 653, category: "Gaming", text: "Why did the game go to therapy? It had too many 'issues'." },
    { id: 654, category: "Gaming", text: "What's a gamer's favorite type of dessert? A 'byte'-sized brownie." },
    { id: 655, category: "Gaming", text: "Why did the gamer get arrested? He was caught 'hacking' into the system." },
    { id: 656, category: "Gaming", text: "What do you call a very rich gamer? A 'loot' lord." },
    { id: 657, category: "Gaming", text: "Why did the game get a promotion? Because it was always 'winning'." },
    { id: 658, category: "Gaming", text: "What's a gamer's favorite kind of art? Pixel art." },
    { id: 659, category: "Gaming", text: "Why did the gamer bring a camera to the convention? He wanted to 'capture' the moment." },
    { id: 660, category: "Gaming", text: "What do you call a programmer who loves playing RPGs? A 'role-playing' coder." },
    { id: 661, category: "Gaming", text: "Why did the gamer get a cold? He spent too much time in 'frozen' levels." },
    { id: 662, category: "Gaming", text: "What's a gamer's favorite kind of plant? A 'game'-boree." },
    { id: 663, category: "Gaming", text: "Why did the game get a speeding ticket? It was always 'fast-traveling'." },
    { id: 664, category: "Gaming", text: "What do you call a group of gamers who sing together? A 'chorus' of controllers." },
    { id: 665, category: "Gaming", text: "Why did the gamer bring a blanket to the LAN party? He heard it was 'chilly'." },
    { id: 666, category: "Gaming", text: "What's a gamer's favorite type of weather? 'Cloudy' with a chance of multiplayer." },
    { id: 667, category: "Gaming", text: "Why did the game get confused? It had too many 'branches' in its story." },
    { id: 668, category: "Gaming", text: "What do you call a gamer who's also a great dancer? A 'rhythm' game master." },
    { id: 669, category: "Gaming", text: "Why did the gamer get into trouble? He was caught 'exploiting' a bug." },
    { id: 670, category: "Gaming", text: "What's a gamer's favorite type of building? An 'arcade'." },
    { id: 671, category: "Gaming", text: "Why did the game go to the library? It wanted to 'read' up on lore." },
    { id: 672, category: "Gaming", text: "What do you call a gaming console that tells jokes? A 'pun-station'." },
    { id: 673, category: "Gaming", text: "Why did the gamer bring a shield to school? To 'block' out distractions." },
    { id: 674, category: "Gaming", text: "What's a gamer's favorite type of pet? A 'pixel' pup." },
    { id: 675, category: "Gaming", text: "Why did the game get an award for its music? It had an amazing 'soundtrack'." },
    { id: 676, category: "Gaming", text: "What do you call a game that's always gossiping? A 'chatty' game." },
    { id: 677, category: "Gaming", text: "Why did the gamer get a job as a pilot? He loved 'flying' through virtual worlds." },
    { id: 678, category: "Gaming", text: "What's a gamer's favorite type of bird? A 'tweet' bird, for sharing highlights." },
    { id: 679, category: "Gaming", text: "Why did the game get a haircut? It had too many 'split' screens." },
    { id: 680, category: "Gaming", text: "What do you call a gamer who's always on time? A 'frame-rate' perfect player." },
    { id: 681, category: "Gaming", text: "Why did the gamer bring a magnet to the arcade? He wanted to 'attract' high scores." },
    { id: 682, category: "Gaming", text: "What's a gamer's favorite type of tree? A 'skill' tree." },
    { id: 683, category: "Gaming", text: "Why did the game get tired? It had too many 'loading' screens." },
    { id: 684, category: "Gaming", text: "What do you call a game that's always telling fortunes? A 'prophecy' game." },
    { id: 685, category: "Gaming", text: "Why did the gamer get a job as a detective? He was good at finding 'hidden' objects." },
    { id: 686, category: "Gaming", text: "What's a gamer's favorite type of cheese? 'Swiss', because of all the 'holes' for aiming." },
    { id: 687, category: "Gaming", text: "Why did the game always win arguments? It had an excellent 'logic' gate." },
    { id: 688, category: "Gaming", text: "What do you call a gamer who's also a musician? A 'note-worthy' player." },
    { id: 689, category: "Gaming", text: "Why did the game go to school? To learn about 'algorithms'." },
    { id: 690, category: "Gaming", text: "What's a gamer's favorite type of weather? A 'storm' of enemies." },
    { id: 691, category: "Gaming", text: "Why did the gamer get stuck in a loop? He kept pressing 'retry'." },
    { id: 692, category: "Gaming", text: "What do you call a happy game? A 'joy-ful' experience." },
    { id: 693, category: "Gaming", text: "Why did the game get cold? It left its 'fan' on too long." },
    { id: 694, category: "Gaming", text: "What's a gamer's favorite type of art? 'Sprite' art." },
    { id: 695, category: "Gaming", text: "Why did the gamer bring a broom to the dungeon? To 'sweep' away the monsters." },
    { id: 696, category: "Gaming", text: "What do you call a game that's always laughing? A 'giggle'-byte." },
    { id: 697, category: "Gaming", text: "Why did the game get a job as a gardener? It loved to 'grow' its world." },
    { id: 698, category: "Gaming", text: "What's a gamer's favorite type of car part? The 'graphics' card." },
    { id: 699, category: "Gaming", text: "Why did the gamer bring a flashlight to the console? To 'illuminate' his choices." },
    { id: 700, category: "Gaming", text: "What do you call a game that's always running? An 'athletic' title." },
    { id: 701, category: "Gaming", text: "Why did the game get confused at the crossroads? It didn't know which 'path' to take." },
    { id: 702, category: "Gaming", text: "What's a gamer's favorite word? 'GG!'" },
];

// --- DOM Elements ---
const body = document.body;
const jokeTextElement = document.getElementById('jokeText');
const categorySelect = document.getElementById('category');
const newJokeBtn = document.getElementById('newJokeBtn');
const copyJokeBtn = document.getElementById('copyJokeBtn');
const listenJokeBtn = document.getElementById('listenJokeBtn');
const shareJokeBtn = document.getElementById('shareJokeBtn'); // Share Text
const shareImageBtn = document.getElementById('shareImageBtn'); // NEW: Share Image
const socialShareFallback = document.getElementById('socialShareFallback');
const whatsappShare = document.getElementById('whatsappShare');
const twitterShare = document.getElementById('twitterShare');
const emailShareFallback = document.getElementById('emailShareFallback');
const copyToClipboardFallback = document.getElementById('copyToClipboardFallback');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const jokeSearchInput = document.getElementById('jokeSearchInput');
const favoriteJokeBtn = document.getElementById('favoriteJokeBtn');
const viewFavoritesBtn = document.getElementById('viewFavoritesBtn');
const jokeCountElement = document.getElementById('jokeCount');
const jokeDisplaySection = document.getElementById('jokeDisplaySection'); // Element to screenshot
const prevJokeBtn = document.getElementById('prevJokeBtn'); // NEW: Previous Joke Button
const nextJokeBtn = document.getElementById('nextJokeBtn'); // NEW: Next Joke Button


let currentJoke = null; // Stores the current joke object (id, category, text)
let filteredJokes = []; // Stores jokes filtered by category/search
let favorites = JSON.parse(localStorage.getItem('rayyansFavorites')) || []; // Load favorites from local storage

// Joke History variables
const jokeHistory = []; // Stores displayed joke objects for navigation
const MAX_HISTORY_SIZE = 10; // Max number of jokes to keep in history
let currentHistoryIndex = -1; // Index of the current joke in history

// --- Helper Functions ---

function updateFavoriteButton() {
    if (currentJoke && favorites.some(fav => fav.id === currentJoke.id)) {
        favoriteJokeBtn.innerHTML = '<i class="fas fa-heart"></i> Favorited'; // Solid heart
    } else {
        favoriteJokeBtn.innerHTML = '<i class="far fa-heart"></i> Favorite'; // Outline heart
    }
}

function updateJokeCount() {
    jokeCountElement.textContent = `${filteredJokes.length} Jokes`;
}

function getRandomGradient() {
    const gradients = [
        ['#e0f2f7', '#d0e0ed'], // Light Blue
        ['#fdeff9', '#f3e6e8'], // Light Pink/Purple
        ['#e6f7e3', '#d9edcf'], // Light Green
        ['#fff3e0', '#ffe0b2']  // Light Orange
    ];
    const randomIndex = Math.floor(Math.random() * gradients.length);
    const [start, end] = gradients[randomIndex];

    // Update CSS variables for the gradient
    document.documentElement.style.setProperty('--gradient-start', start);
    document.documentElement.style.setProperty('--gradient-end', end);
}

function enableActionButtons() {
    copyJokeBtn.disabled = false;
    listenJokeBtn.disabled = false;
    favoriteJokeBtn.disabled = false;
    shareJokeBtn.disabled = false;
    shareImageBtn.disabled = false; // Enable new button
}

function disableActionButtons() {
    copyJokeBtn.disabled = true;
    listenJokeBtn.disabled = true;
    favoriteJokeBtn.disabled = true;
    shareJokeBtn.disabled = true;
    shareImageBtn.disabled = true; // Disable new button
}

// NEW: Update History Navigation Buttons
function updateHistoryButtons() {
    prevJokeBtn.disabled = (currentHistoryIndex <= 0);
    nextJokeBtn.disabled = (currentHistoryIndex >= jokeHistory.length - 1);
}

// --- Main Functions ---

// 1. Display a Joke (modified to handle history)
function displayJoke(jokeToDisplay, addToHistory = true) {
    if (socialShareFallback) {
        socialShareFallback.style.display = 'none'; // Hide fallback share options
    }

    if (!jokeToDisplay) {
        // No jokes found for the current filters
        jokeTextElement.textContent = "No jokes found for this category/search. Try another!";
        currentJoke = null;
        disableActionButtons();
    } else {
        currentJoke = jokeToDisplay;
        jokeTextElement.textContent = currentJoke.text;
        enableActionButtons();

        if (addToHistory) {
            // If we're not at the end of history (e.g., user went back and clicked new joke),
            // truncate the history from the current index forward.
            if (currentHistoryIndex < jokeHistory.length - 1) {
                jokeHistory.splice(currentHistoryIndex + 1);
            }
            jokeHistory.push(currentJoke);
            if (jokeHistory.length > MAX_HISTORY_SIZE) {
                jokeHistory.shift(); // Remove oldest joke if history exceeds limit
            }
            currentHistoryIndex = jokeHistory.length - 1; // Always at the end after adding
        }
    }
    updateFavoriteButton(); // Update favorite button state for the new joke
    updateJokeCount(); // Update the joke count display (count of filtered, not history)
    updateHistoryButtons(); // NEW: Update prev/next button states
    getRandomGradient(); // Change gradient
}


// 2. Get and Display Random Joke (main entry for new jokes)
function displayRandomJoke(isFavoriteDisplay = false) {
    // Determine the source of jokes: favorites or all jokes
    let sourceJokes = isFavoriteDisplay ? favorites : jokes;

    const selectedCategory = categorySelect.value;
    const searchTerm = jokeSearchInput.value.toLowerCase().trim();

    // Apply category filter
    let tempFilteredJokes = sourceJokes;
    if (selectedCategory !== 'all') {
        tempFilteredJokes = tempFilteredJokes.filter(joke => joke.category === selectedCategory);
    }

    // Apply search filter (if a search term exists)
    if (searchTerm !== '') {
        tempFilteredJokes = tempFilteredJokes.filter(joke => joke.text.toLowerCase().includes(searchTerm));
    }

    filteredJokes = tempFilteredJokes; // Update the global filteredJokes for count

    if (filteredJokes.length === 0) {
        displayJoke(null); // No joke found
    } else {
        const randomIndex = Math.floor(Math.random() * filteredJokes.length);
        displayJoke(filteredJokes[randomIndex], true); // Add to history
    }
}


// 3. Navigate Joke History
function navigateHistory(direction) {
    let newIndex = currentHistoryIndex + direction;

    if (newIndex >= 0 && newIndex < jokeHistory.length) {
        currentHistoryIndex = newIndex;
        displayJoke(jokeHistory[currentHistoryIndex], false); // Don't add to history again
    }
}


// 4. Toggle Theme
function toggleTheme() {
    if (body.classList.contains('theme-light')) {
        body.classList.remove('theme-light');
        body.classList.add('theme-dark');
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>'; // Sun icon for dark theme
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('theme-dark');
        body.classList.add('theme-light');
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>'; // Moon icon for light theme
        localStorage.setItem('theme', 'light');
    }
}

// 5. Copy Joke to Clipboard
function copyJoke() {
    if (currentJoke && currentJoke.text) {
        navigator.clipboard.writeText(currentJoke.text)
            .then(() => {
                alert('Joke copied to clipboard!');
            })
            .catch(err => {
                console.error('Failed to copy joke: ', err);
                alert('Failed to copy joke. Please try again or copy manually.');
            });
    } else {
        alert("No joke to copy!");
    }
}

// 6. Listen to Joke (Text-to-Speech)
function listenJoke() {
    if (currentJoke && currentJoke.text && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(currentJoke.text);
        utterance.lang = 'en-US'; // Set language
        speechSynthesis.speak(utterance);
    } else if (!('speechSynthesis' in window)) {
        alert("Sorry, your browser doesn't support text-to-speech.");
    } else {
        alert("No joke to read aloud!");
    }
}

// 7. Toggle Favorite Joke
function toggleFavoriteJoke() {
    if (!currentJoke) return;

    const index = favorites.findIndex(fav => fav.id === currentJoke.id);

    if (index === -1) {
        // Not favorited, add it
        favorites.push(currentJoke);
        alert('Added to favorites!');
    } else {
        // Already favorited, remove it
        favorites.splice(index, 1);
        alert('Removed from favorites!');
    }
    localStorage.setItem('rayyansFavorites', JSON.stringify(favorites));
    updateFavoriteButton(); // Update button icon
}

// 8. View Favorite Jokes
function viewFavoriteJokes() {
    // Clear search and set category to 'all' to show all favorites
    jokeSearchInput.value = '';
    categorySelect.value = 'all';
    // When viewing favorites, we want to start a new history path
    jokeHistory.length = 0; // Clear history
    currentHistoryIndex = -1;
    displayRandomJoke(true); // Pass true to indicate showing favorites
}

// 9. Share Joke (Web Share API with fallback for text)
function shareJoke() {
    if (currentJoke && currentJoke.text) {
        // Attempt to use Web Share API first
        if (navigator.share) {
            navigator.share({
                title: "Rayyan's Joke Machine",
                text: currentJoke.text,
                url: window.location.href // Shares the current page URL
            })
            .then(() => console.log('Joke shared successfully'))
            .catch((error) => {
                // If Web Share API fails or is cancelled, show the fallback
                console.error('Error sharing with Web Share API:', error);
                showSocialShareFallback();
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            showSocialShareFallback();
        }
    } else {
        alert("No joke to share!");
    }
}

// NEW: Share Joke as Image
async function shareJokeAsImage() {
    if (!currentJoke) {
        alert("No joke to share as an image!");
        return;
    }

    // Temporarily hide action and navigation buttons for clean screenshot
    const jokeActions = jokeDisplaySection.querySelector('.joke-actions');
    const jokeNavigation = jokeDisplaySection.querySelector('.joke-navigation');
    jokeActions.style.display = 'none';
    if (jokeNavigation) jokeNavigation.style.display = 'none'; // Check if exists before hiding

    try {
        // Use html2canvas to render the joke display section to a canvas
        const canvas = await html2canvas(jokeDisplaySection, {
            scale: 2, // Increase resolution for better image quality
            useCORS: true, // Important if you use external fonts/images
            backgroundColor: null // Keep transparent background if desired, or set a solid color
        });

        // Restore button visibility immediately
        jokeActions.style.display = 'flex'; // Restore as flex
        if (jokeNavigation) jokeNavigation.style.display = 'flex'; // Restore as flex

        // Option 1: Offer for download
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = `rayyans-joke-${currentJoke.id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert('Joke image downloaded!');

        // Option 2 (more advanced, less universally supported for images): Web Share API
        // if (navigator.canShare && navigator.canShare({ files: [new File([blob], 'joke.png', { type: 'image/png' })] })) {
        //     const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        //     const file = new File([blob], 'rayyans-joke.png', { type: 'image/png' });
        //     navigator.share({
        //         files: [file],
        //         title: "Rayyan's Jokes Machine",
        //         text: currentJoke.text
        //     }).then(() => {
        //         console.log('Image shared successfully');
        //     }).catch((error) => {
        //         console.error('Error sharing image:', error);
        //         alert('Failed to share image directly. It has been downloaded.');
        //     });
        // } else {
        //     alert('Your browser does not support direct image sharing. Image downloaded.');
        // }

    } catch (err) {
        console.error('Error capturing joke as image:', err);
        // Ensure buttons are restored even if error occurs
        jokeActions.style.display = 'flex';
        if (jokeNavigation) jokeNavigation.style.display = 'flex';
        alert('Failed to generate image. Please try again or use text share.');
    }
}


function showSocialShareFallback() {
    if (!socialShareFallback) {
        console.error("socialShareFallback element not found when trying to show fallback.");
        return;
    }
    socialShareFallback.style.display = 'block';
    const encodedJoke = encodeURIComponent(currentJoke.text);
    const pageUrl = encodeURIComponent(window.location.href);

    // WhatsApp Share Link
    whatsappShare.href = `https://wa.me/?text=${encodedJoke}%0A${pageUrl}`; // %0A is newline

    // Twitter Share Link
    twitterShare.href = `https://twitter.com/intent/tweet?text=${encodedJoke}&url=${pageUrl}&hashtags=RayyansJokes,FunnyJokes`;

    // Email Share Link
    emailShareFallback.href = `mailto:?subject=${encodeURIComponent("A joke from Rayyan's Jokes Machine!")}&body=${encodedJoke}%0A%0ACheck out more jokes at: ${pageUrl}`;

    // Fallback Copy to Clipboard for sharing link (instead of just joke text)
    copyToClipboardFallback.onclick = () => {
        const shareContent = `${currentJoke.text}\n${window.location.href}`;
        navigator.clipboard.writeText(shareContent)
            .then(() => {
                alert('Joke and page link copied to clipboard!');
            })
            .catch(err => {
                console.error('Failed to copy share content: ', err);
                alert('Failed to copy share content. Please copy manually.');
            });
    };
}


// --- Event Listeners ---
newJokeBtn.addEventListener('click', () => displayRandomJoke(false));
categorySelect.addEventListener('change', () => {
    jokeSearchInput.value = ''; // Clear search when category changes
    // When category changes, clear history and start fresh
    jokeHistory.length = 0;
    currentHistoryIndex = -1;
    displayRandomJoke(false);
});
jokeSearchInput.addEventListener('input', () => {
    // When search changes, clear history and start fresh
    jokeHistory.length = 0;
    currentHistoryIndex = -1;
    displayRandomJoke(false);
});
copyJokeBtn.addEventListener('click', copyJoke);
listenJokeBtn.addEventListener('click', listenJoke);
favoriteJokeBtn.addEventListener('click', toggleFavoriteJoke);
viewFavoritesBtn.addEventListener('click', viewFavoriteJokes);
shareJokeBtn.addEventListener('click', shareJoke);
shareImageBtn.addEventListener('click', shareJokeAsImage); // NEW Listener for Share Image
prevJokeBtn.addEventListener('click', () => navigateHistory(-1)); // NEW Listener for Previous
nextJokeBtn.addEventListener('click', () => navigateHistory(1)); // NEW Listener for Next
themeToggleBtn.addEventListener('click', toggleTheme);


// Initial Load Logic
document.addEventListener('DOMContentLoaded', () => {
    // Apply saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.remove('theme-light', 'theme-dark');
        body.classList.add(`theme-${savedTheme}`);
        themeToggleBtn.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    } else {
        // Default to light theme if no preference saved
        body.classList.add('theme-light');
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    displayRandomJoke(); // Display a joke on initial page load
});