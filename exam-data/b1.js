/* Fusion English – Đề luyện thi Bậc 3 (B1)
   Soạn theo định dạng đề thi tiếng Anh bậc 3 (Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam, QĐ 729/QĐ-BGDĐT 2015):
   Nghe 35 câu (3 phần) · Đọc 40 câu (4 bài) · Viết 2 bài (thư/email ~120 từ, bài luận ~250 từ) · Nói 3 phần.
   Có thêm phần Từ vựng – Ngữ pháp bám sát 31 bài của giáo trình Fusion (mỗi câu gắn mã bài "u").
   Đề do Fusion English tự soạn, không phải đề thi thật. Speaker: N = người dẫn, A / B = hai người nói. */
window.FUSION_EXAM = window.FUSION_EXAM || {};
window.FUSION_EXAM.b1 = {
  key: "b1", name: "Bậc 3 · B1", plays: 1, rate: 0.95,
  format: [
    "Nghe ~40 phút · 35 câu · 3 phần: thông báo/hội thoại ngắn (8 câu), hội thoại dài (12 câu), bài nói/bài giảng (15 câu). Thi thật chỉ nghe 1 lần.",
    "Đọc 60 phút · 40 câu · 4 bài đọc, mỗi bài 10 câu: thông tin chi tiết, ý chính, từ trong ngữ cảnh, suy luận, thái độ tác giả.",
    "Viết 60 phút · 2 bài: thư/email khoảng 120 từ (1/3 số điểm) và bài luận khoảng 250 từ (2/3 số điểm).",
    "Nói ~12 phút · 3 phần: tương tác xã hội, thảo luận giải pháp, phát triển chủ đề."
  ],
  tests: [
    {
      id: "b1-1", title: "Đề luyện số 1",
      /* ===================== NGHE ===================== */
      listening: { time: 40, blocks: [
        { title: "Phần 1 · Thông báo và hội thoại ngắn (câu 1–8)", instr: "Nghe 8 đoạn ngắn. Chọn đáp án đúng A, B, C hoặc D.", kind: "mcq", items: [
          { segs: [{ s: "N", t: "Ladies and gentlemen, because of heavy fog, the nine fifteen train to Hue has been delayed by forty minutes. We apologise for the inconvenience." }], q: "What is the announcement about?", o: ["A train will leave earlier than planned.", "A train will leave later than planned.", "A train has been cancelled.", "A platform has been changed."], a: 1, e: "'delayed by forty minutes' = bị hoãn 40 phút → khởi hành muộn hơn dự kiến." },
          { segs: [{ s: "A", t: "Did you see the notice about the history exam?" }, { s: "B", t: "Yes. It has been moved from Monday to Wednesday because of the national holiday." }], q: "Why has the exam been moved?", o: ["The teacher is ill.", "The students asked for a change.", "There is a public holiday.", "The room is not available."], a: 2, e: "'because of the national holiday' = vì ngày lễ quốc gia." },
          { segs: [{ s: "N", t: "Hi Sarah, it's Dad. I'm still at the airport. My plane landed late, so I'll take a taxi home instead of waiting for you. Don't worry about picking me up." }], q: "What does the father tell Sarah?", o: ["To collect him at the airport.", "That she does not need to collect him.", "To order a taxi for him.", "That his plane arrived early."], a: 1, e: "'Don't worry about picking me up' = con không cần đến đón bố." },
          { segs: [{ s: "A", t: "I bought this jacket last week, but it's too small. Can I change it?" }, { s: "B", t: "Of course, if you have the receipt. We can give you a bigger size or your money back." }], q: "What does the shop assistant need to see?", o: ["The price tag", "A receipt", "An identity card", "A credit card"], a: 1, e: "'if you have the receipt' = nếu có hóa đơn." },
          { segs: [{ s: "N", t: "Tomorrow will start sunny in the north, but clouds will arrive by noon, and heavy rain is expected in the evening, so take an umbrella if you are going out after work." }], q: "When is heavy rain expected tomorrow?", o: ["In the morning", "At noon", "In the evening", "All day"], a: 2, e: "'heavy rain is expected in the evening'." },
          { segs: [{ s: "A", t: "Are you going to join the football club this term?" }, { s: "B", t: "I'd love to, but I have a part-time job on Tuesdays and Thursdays, when they train." }], q: "Why can't the woman join the football club?", o: ["He doesn't like football.", "He works when the club trains.", "He has too many exams.", "He is injured."], a: 1, e: "'part-time job on Tuesdays and Thursdays, when they train'." },
          { segs: [{ s: "N", t: "This is a reminder from Doctor Lee's clinic. Your appointment is tomorrow at two thirty. Please arrive ten minutes early to fill in a form, and bring your insurance card." }], q: "What should the patient do ten minutes before the appointment?", o: ["Pay the bill", "Fill in a form", "See the doctor", "Call the clinic"], a: 1, e: "'arrive ten minutes early to fill in a form'." },
          { segs: [{ s: "A", t: "I can't decide between the red bike and the blue one." }, { s: "B", t: "The blue one is cheaper, but the red one has better brakes. Since you ride in the mountains, I'd go for the red one." }], q: "Why does the woman recommend the red bike?", o: ["It is cheaper.", "It is lighter.", "It has better brakes for the mountains.", "It is a nicer colour."], a: 2, e: "'the red one has better brakes ... you ride in the mountains'." }
        ] },
        { title: "Phần 2 · Hội thoại dài – Hội thoại 1 (câu 9–12)", instr: "Nghe cuộc trò chuyện giữa hai học sinh về bài thuyết trình. Chọn đáp án đúng.", kind: "mcq",
          segs: [
            { s: "A", t: "Hi Linh. Have you started the presentation for Mr Park's class yet?" },
            { s: "B", t: "Not really. I only chose the topic: plastic recycling in our city. Have you got any ideas?" },
            { s: "A", t: "Well, I think we should begin with some simple facts, for example how much plastic our school throws away every week." },
            { s: "B", t: "Good idea. I can ask the caretaker. He knows the numbers." },
            { s: "A", t: "Great. Then maybe a short video? I saw one last night, about three minutes long, showing how bottles are turned into clothes." },
            { s: "B", t: "That would be interesting, but we only have ten minutes, so the video must be very short. Maybe one minute at the end, and a poster in the middle." },
            { s: "A", t: "OK. And who will present?" },
            { s: "B", t: "Nam, you are better at speaking, so you present the facts, and I will make the poster and answer questions." },
            { s: "A", t: "Fine. Let's meet in the library on Thursday after class to practise." },
            { s: "B", t: "Thursday I have football. Can we meet on Friday morning instead?" },
            { s: "A", t: "Friday at eight is fine for me." }
          ],
          items: [
            { q: "What is the topic of the presentation?", o: ["Plastic recycling", "Water pollution", "Fashion", "School meals"], a: 0, e: "'plastic recycling in our city'." },
            { q: "What will Nam do in the presentation?", o: ["Make the poster", "Present the facts", "Ask the caretaker", "Film the video"], a: 1, e: "'Nam, you ... present the facts': người nói đầu tiên (Nam) sẽ trình bày các số liệu." },
            { q: "How long will the video be?", o: ["One minute", "Three minutes", "Ten minutes", "Thirty seconds"], a: 0, e: "Video 3 phút bị loại; họ chọn 'one minute at the end'." },
            { q: "When will they practise?", o: ["Thursday after class", "Thursday morning", "Friday at eight", "Friday afternoon"], a: 2, e: "Thursday không được (có bóng đá) → Friday at eight." }
          ] },
        { title: "Phần 2 · Hội thoại dài – Hội thoại 2 (câu 13–16)", instr: "Nghe cuộc trò chuyện giữa khách hàng và nhân viên du lịch. Chọn đáp án đúng.", kind: "mcq",
          segs: [
            { s: "A", t: "Good afternoon. How can I help you?" },
            { s: "B", t: "I'd like to book a family holiday for August. There will be four of us, two adults and two teenagers." },
            { s: "A", t: "Do you prefer the beach or the mountains?" },
            { s: "B", t: "The beach, definitely. But we don't like crowded places. Last year we stayed in a busy resort and we hated it." },
            { s: "A", t: "Then I suggest Phu Quoc. The south of the island is much quieter. A seven-day package costs twelve million dong per person, including flights and breakfast." },
            { s: "B", t: "Hmm, that's a bit expensive. Is there anything cheaper?" },
            { s: "A", t: "If you travel in the first week of September instead, the price falls to ten million, because the school holidays are over." },
            { s: "B", t: "My children go back to school on the fifth, so that won't work. What about a hotel without flights? We could go by bus." },
            { s: "A", t: "It's possible, but the trip takes more than twenty hours, and the ferry is extra." },
            { s: "B", t: "Then I'll think about it. Can you send me the details by email?" },
            { s: "A", t: "Of course. What's your email address?" }
          ],
          items: [
            { q: "What kind of holiday does the customer want?", o: ["A mountain trip", "A city tour", "A quiet beach holiday", "A visit to a busy resort"], a: 2, e: "'The beach, definitely. But we don't like crowded places.'" },
            { q: "How much is the August package per person?", o: ["Ten million dong", "Twelve million dong", "Twenty million dong", "Forty-eight million dong"], a: 1, e: "'twelve million dong per person'. Mười triệu là giá đầu tháng 9." },
            { q: "Why can't the family travel in early September?", o: ["The hotels are full.", "The children go back to school.", "It is too hot.", "The agent is on holiday."], a: 1, e: "'My children go back to school on the fifth'." },
            { q: "What will the agent do next?", o: ["Book the holiday", "Send details by email", "Call the customer tomorrow", "Reduce the price"], a: 1, e: "Khách xin gửi thông tin qua email; nhân viên hỏi địa chỉ email." }
          ] },
        { title: "Phần 2 · Hội thoại dài – Hội thoại 3 (câu 17–20)", instr: "Nghe cuộc phỏng vấn xin việc làm thêm. Chọn đáp án đúng.", kind: "mcq",
          segs: [
            { s: "A", t: "Thanks for coming, Minh. I see you're a university student. What are you studying?" },
            { s: "B", t: "Business. I'm in my second year." },
            { s: "A", t: "Do you have any experience of working in a café?" },
            { s: "B", t: "Not in a café, but last summer I worked in my uncle's shop for two months. I served customers and kept the shelves tidy." },
            { s: "A", t: "That's useful. We need someone for weekends. Can you work on both Saturday and Sunday?" },
            { s: "B", t: "I can work on Saturdays all day. On Sunday mornings I help my parents, so I can start after one o'clock." },
            { s: "A", t: "That would be fine. The pay is thirty thousand dong an hour, and you get a free lunch." },
            { s: "B", t: "That sounds good. Will I need a uniform?" },
            { s: "A", t: "We give you a T-shirt and an apron. You only need to bring black trousers." },
            { s: "B", t: "No problem. When would I start?" },
            { s: "A", t: "If everything goes well, next Saturday. I'll phone you tomorrow." }
          ],
          items: [
            { q: "What does Minh study?", o: ["Business", "Languages", "Cooking", "Tourism"], a: 0, e: "'Business. I'm in my second year.'" },
            { q: "What work experience does Minh have?", o: ["In a café", "In his uncle's shop", "As a teacher", "None at all"], a: 1, e: "'last summer I worked in my uncle's shop'." },
            { q: "When can Minh work on Sundays?", o: ["All day", "Only in the morning", "After one o'clock", "Not at all"], a: 2, e: "'I can start after one o'clock'." },
            { q: "What does Minh have to bring?", o: ["A T-shirt", "An apron", "Black trousers", "His lunch"], a: 2, e: "'You only need to bring black trousers.'" }
          ] },
        { title: "Phần 3 · Bài nói – Bài 1: Giấc ngủ của thanh thiếu niên (câu 21–25)", instr: "Nghe bài nói trên đài phát thanh. Chọn đáp án đúng.", kind: "mcq",
          segs: [{ s: "N", t: "Good evening, everyone. Tonight I would like to talk about something that affects every teenager: sleep. Many doctors say that teenagers need between eight and ten hours of sleep each night, but research shows that most get less than seven. One reason is homework. Another is that many students stay up late using their phones. The blue light from screens makes it harder for the brain to understand that it is time to sleep. As a result, students feel tired in the morning, find it hard to concentrate and may even get ill more often. So what can you do? First, try to go to bed at the same time every night, even at weekends. Second, turn off your phone at least one hour before bed, and read a book or listen to quiet music instead. Third, avoid drinking coffee or strong tea after four o'clock in the afternoon, because the caffeine stays in your body for many hours. Finally, keep your bedroom dark, cool and quiet. Some schools in other countries now start lessons later in the morning, and the results show that students there get better marks and are happier. Perhaps one day our schools will do the same." }],
          items: [
            { q: "How many hours of sleep do teenagers need, according to doctors?", o: ["Five to six", "Six to seven", "Eight to ten", "Eleven to twelve"], a: 2, e: "'between eight and ten hours'." },
            { q: "Why do many students sleep less than they should?", o: ["Their neighbours are noisy.", "They have homework and use their phones late.", "They have to get up very early.", "They play too much sport."], a: 1, e: "'One reason is homework. Another is ... phones.'" },
            { q: "What does the blue light from screens do?", o: ["It makes it harder for the brain to know it is time to sleep.", "It damages the eyes.", "It makes people hungry.", "It makes the room hot."], a: 0, e: "'makes it harder for the brain to understand that it is time to sleep'." },
            { q: "What does the speaker advise about coffee and strong tea?", o: ["Never drink them.", "Drink them only at breakfast.", "Avoid them after four o'clock in the afternoon.", "Drink them with milk."], a: 2, e: "'avoid drinking coffee or strong tea after four o'clock'." },
            { q: "What happened in schools that start later in the morning?", o: ["Students got better marks and were happier.", "Teachers became tired.", "Parents were unhappy.", "Nothing changed."], a: 0, e: "'students there get better marks and are happier'." }
          ] },
        { title: "Phần 3 · Bài nói – Bài 2: Tour đi bộ phố cổ (câu 26–30)", instr: "Nghe lời giới thiệu của hướng dẫn viên. Chọn đáp án đúng.", kind: "mcq",
          segs: [{ s: "N", t: "Welcome to the Old Quarter Walking Tour. My name is Hanh, and I will be your guide for the next two hours. We will walk about three kilometres in total, so I hope you are wearing comfortable shoes. We start here at Dong Xuan Market, which was built in 1889 and is the largest covered market in Hanoi. Then we will walk along Hang Bac Street, where silversmiths used to make jewellery in the past. Today you can buy souvenirs there. After that, we will have a short break at a small café, where you can try egg coffee, one of Hanoi's most famous drinks. Please remember that cars and motorbikes are very busy here, so stay together and cross the street slowly. At the end, we will visit Ngoc Son Temple on the lake, and the tour will finish at around noon. If you want to take photos, feel free, but please do not use a flash inside the temple. Does anyone have any questions before we begin?" }],
          items: [
            { q: "How long will the tour last?", o: ["One hour", "Two hours", "Three hours", "All day"], a: 1, e: "'your guide for the next two hours'." },
            { q: "What was Hang Bac Street famous for in the past?", o: ["Silver jewellery", "Silk", "Tea", "Fish"], a: 0, e: "'silversmiths used to make jewellery'." },
            { q: "What can visitors try at the café?", o: ["Egg coffee", "Iced tea", "Fruit juice", "Sugar-cane juice"], a: 0, e: "'try egg coffee'." },
            { q: "What does the guide ask people to do in the streets?", o: ["Take a taxi", "Stay together and cross slowly", "Walk alone", "Run across quickly"], a: 1, e: "'stay together and cross the street slowly'." },
            { q: "What is not allowed in the temple?", o: ["Taking photos", "Using a flash", "Wearing shoes", "Bringing food"], a: 1, e: "'please do not use a flash inside the temple'. Chụp ảnh vẫn được." }
          ] },
        { title: "Phần 3 · Bài nói – Bài 3: Cách học từ vựng (câu 31–35)", instr: "Nghe bài giảng ngắn về học từ vựng. Chọn đáp án đúng.", kind: "mcq",
          segs: [{ s: "N", t: "Today's lesson is about learning new words. Many students try to memorise long lists, but research shows this is not the best way. A much better method is to learn words in context. That means you read or listen to a whole sentence and guess the meaning from the other words. Second, review the words regularly. If you meet a new word today, review it tomorrow, then after three days, then after a week. This is called spaced repetition, and it helps to move words from short-term to long-term memory. Third, use the words quickly. Write three sentences with each new word, or use it in a conversation. Many learners also keep a vocabulary notebook, but a notebook only works if you open it often. Finally, don't try to learn too many words at once. Experts suggest that five to ten new words a day is enough for most learners. And remember: it isn't a problem if you forget some words. Forgetting is a normal part of learning, and every time you remember a word again, the memory becomes stronger." }],
          items: [
            { q: "What does the speaker say about memorising long lists of words?", o: ["It is the best method.", "It is not the best way.", "It is too easy.", "It is only for children."], a: 1, e: "'this is not the best way'." },
            { q: "What does 'learning words in context' mean?", o: ["Using a dictionary only", "Reading or listening to whole sentences and guessing the meaning", "Translating each word into your language", "Studying grammar rules"], a: 1, e: "'read or listen to a whole sentence and guess the meaning from the other words'." },
            { q: "What is 'spaced repetition'?", o: ["Reviewing a word after longer and longer periods of time", "Studying all night before an exam", "Learning only at weekends", "Repeating one word a hundred times"], a: 0, e: "Ôn sau 1 ngày, 3 ngày, 1 tuần: khoảng cách tăng dần." },
            { q: "How many new words a day are enough for most learners?", o: ["One or two", "Five to ten", "Twenty to thirty", "Fifty"], a: 1, e: "'five to ten new words a day is enough'." },
            { q: "What does the speaker say about forgetting words?", o: ["It means you are lazy.", "It is a normal part of learning.", "You should stop studying.", "It never happens to good students."], a: 1, e: "'Forgetting is a normal part of learning'." }
          ] }
      ] },
      /* ===================== ĐỌC ===================== */
      reading: { time: 60, blocks: [
        { title: "Bài đọc 1 · The return of the bicycle (câu 1–10)", instr: "Đọc bài và chọn đáp án đúng A, B, C hoặc D.", kind: "mcq",
          text: [
            "Bicycles are making a comeback in many of the world's biggest cities. For decades, planners built wide roads for cars and forgot about people on two wheels. Today the situation is changing fast. In Copenhagen, about half of all residents ride to work or school every day, and the city has built special bridges just for bicycles. In Paris, the city has added hundreds of kilometres of cycle lanes in recent years, and the number of cyclists has risen sharply.",
            "There are several reasons for this change. First, cars are the main cause of air pollution in cities, and governments want to reduce it. Second, traffic jams cost both time and money. Over short distances, a cyclist in a busy city centre is often faster than a driver, because he does not have to look for a parking space. Third, health experts keep telling us that we need more exercise, and cycling to work is an easy way to be active without spending extra time at the gym.",
            "However, cycling is not without problems. In many cities, cyclists complain that they feel unsafe among large vehicles. Bike theft is also a serious problem: in some places, thousands of bicycles disappear every year. Some critics argue that cycle lanes take away space from drivers and make traffic even worse. City officials reply that the lanes help the whole city, because every person who cycles is one less car on the road.",
            "Technology is helping, too. Electric bicycles, which have a small motor to help the rider on hills, have become very popular, particularly among older people and those who live far from their workplaces. Many cities also offer bike-sharing schemes: you take a bike from a station using a phone app and leave it at another station near your destination. These schemes are cheap, and you do not need to worry about parking or theft. Experts believe that if cities continue to invest in safe cycle routes, the bicycle may soon become the most common form of transport in city centres."
          ],
          items: [
            { q: "What is the main idea of the first paragraph?", o: ["Cars are disappearing from cities.", "Cities are beginning to support cycling again.", "Paris is better for cyclists than Copenhagen.", "Cycling is a new invention."], a: 1, e: "Đoạn 1: xe đạp đang trở lại, các thành phố xây hạ tầng cho xe đạp." },
            { q: "What is special about Copenhagen?", o: ["It has no cars.", "Many people cycle and there are bridges only for bicycles.", "It is the biggest city in the world.", "It has banned motorbikes."], a: 1, e: "'about half of all residents ride ... special bridges just for bicycles'." },
            { q: "According to the text, what is the main cause of air pollution in cities?", o: ["Factories", "Cars", "Buses", "Bicycles"], a: 1, e: "'cars are the main cause of air pollution'." },
            { q: "Why can cyclists be faster than drivers in city centres?", o: ["Bicycles have motors.", "They do not need to look for a parking space.", "The roads are empty.", "They ignore traffic lights."], a: 1, e: "'he does not have to look for a parking space'." },
            { q: "The word 'sharply' in paragraph 1 is closest in meaning to ____.", o: ["slowly", "by a large amount in a short time", "sadly", "carefully"], a: 1, e: "'risen sharply' = tăng mạnh, nhanh." },
            { q: "What do some critics say about cycle lanes?", o: ["They are too narrow.", "They take space from drivers and make traffic worse.", "They are too expensive.", "They cause many accidents."], a: 1, e: "'take away space from drivers and make traffic even worse'." },
            { q: "What does 'These schemes' in paragraph 4 refer to?", o: ["Electric bicycles", "Bike-sharing schemes", "Cycle lanes", "Gyms"], a: 1, e: "Câu trước nói 'bike-sharing schemes'." },
            { q: "Who especially likes electric bicycles?", o: ["Children", "Older people and people who live far from work", "Professional athletes", "Tourists"], a: 1, e: "'particularly among older people and those who live far from their workplaces'." },
            { q: "Which of these is NOT mentioned as a problem for cycling?", o: ["Feeling unsafe near large vehicles", "Bike theft", "Bad weather", "Cycle lanes using road space"], a: 2, e: "Thời tiết xấu không được nhắc đến." },
            { q: "What does the writer say may happen if cities invest in safe cycle routes?", o: ["Bicycles may become the most common transport in city centres.", "Cars will be banned.", "Bicycle prices will fall.", "People will stop exercising."], a: 0, e: "Câu cuối của bài." }
          ] },
        { title: "Bài đọc 2 · My first weeks in Canada (câu 11–20)", instr: "Đọc bài và chọn đáp án đúng A, B, C hoặc D.", kind: "mcq",
          text: [
            "When I landed in Toronto last September, I was both excited and terrified. It was my first time outside Vietnam, and I was going to spend a year living with a Canadian family, the Wilsons. During the flight I had practised a few sentences, but the moment the immigration officer asked me a question, my mind went blank and I could only smile.",
            "The Wilsons were waiting for me at the airport with a big sign that said 'Welcome, Huy!' Mrs Wilson hugged me, which surprised me, because in my family we don't usually hug people we have just met. Her husband carried my suitcase, and their daughter Emma, who is fifteen, asked me so many questions in the car that I understood only half of them. 'Don't worry,' Emma said, 'I talk too fast. I'll slow down.'",
            "The first week was the hardest. The food was different: instead of rice, we ate potatoes with almost every meal, and I missed my mother's soup so much that I nearly cried. At school I couldn't follow the lessons, because the teachers spoke quickly and used words I had never heard. In the cafeteria I sat alone on the first day, feeling invisible.",
            "Things began to change on the third day, when a boy named Jack sat down next to me and asked if I played table tennis. In Vietnam I played every weekend with my cousins, so I said yes. After school Jack took me to the gym, and we played for an hour. I beat him twice! He was so impressed that he invited me to join the school team. For the first time since I arrived, I felt that I was good at something here.",
            "Slowly, my English improved, too. Mr Wilson corrected my mistakes gently at dinner, and Emma taught me slang. At first I was shy about speaking, because I was afraid of making errors, but Mrs Wilson told me something I will never forget: 'Everybody makes mistakes. The only people who don't are the ones who never speak.' After that I stopped worrying and talked as much as I could.",
            "Now, three months later, I cook Vietnamese dishes for my host family every Sunday. They love my spring rolls, and Emma has asked me to teach her how to use chopsticks. Although I still miss home, I have discovered that I can be happy in two places at once."
          ],
          items: [
            { q: "How did Huy feel when he arrived in Toronto?", o: ["Bored", "Excited and afraid", "Angry", "Completely relaxed"], a: 1, e: "'both excited and terrified'." },
            { q: "Why couldn't Huy answer the immigration officer?", o: ["He was rude.", "He was so nervous that he forgot what to say.", "He did not speak any English.", "The officer was unfriendly."], a: 1, e: "'my mind went blank'." },
            { q: "What surprised Huy at the airport?", o: ["Mrs Wilson hugged him.", "They gave him a present.", "They arrived late.", "There was no sign."], a: 0, e: "'Mrs Wilson hugged me, which surprised me'." },
            { q: "What did Emma mean by 'I talk too fast'?", o: ["She was angry.", "She would speak more slowly so Huy could understand.", "She did not want to talk.", "She was learning Vietnamese."], a: 1, e: "'I'll slow down' ở câu sau." },
            { q: "What was one difficulty in Huy's first week?", o: ["He did not like the family.", "He missed Vietnamese food.", "He lost his suitcase.", "The weather was terrible."], a: 1, e: "'I missed my mother's soup so much'." },
            { q: "The phrase 'my mind went blank' means that Huy ____.", o: ["fell asleep", "could not think of anything to say", "became angry", "made a joke"], a: 1, e: "Đầu óc trống rỗng, không nghĩ ra điều gì để nói." },
            { q: "How did Jack help Huy?", o: ["He gave him homework.", "He invited him to play table tennis, which gave him confidence.", "He paid for his lunch.", "He taught him English grammar."], a: 1, e: "Đoạn 4." },
            { q: "What did Mrs Wilson tell Huy about mistakes?", o: ["They are shameful.", "Everyone makes them, so he should keep speaking.", "He should write instead of speaking.", "He should avoid talking to strangers."], a: 1, e: "'Everybody makes mistakes...'" },
            { q: "What does Huy do every Sunday now?", o: ["Plays table tennis", "Teaches at school", "Cooks Vietnamese dishes for his host family", "Visits Jack"], a: 2, e: "'I cook Vietnamese dishes for my host family every Sunday'." },
            { q: "How does Huy feel at the end of the text?", o: ["He wants to go home immediately.", "He feels he can be happy in both places.", "He regrets going to Canada.", "He is angry with the family."], a: 1, e: "'I can be happy in two places at once'." }
          ] },
        { title: "Bài đọc 3 · Coral reefs (câu 21–30)", instr: "Đọc bài và chọn đáp án đúng A, B, C hoặc D.", kind: "mcq",
          text: [
            "Coral reefs are often called the rainforests of the sea. They cover less than one percent of the ocean floor, yet about a quarter of all marine species live in or near them. Corals look like plants or rocks, but they are in fact animals. A single coral, called a polyp, is tiny, but thousands of polyps live together and build hard skeletons of limestone. Over hundreds or even thousands of years, these skeletons grow into huge reefs. The Great Barrier Reef in Australia, for example, is so large that it can be seen from space.",
            "Reefs are valuable to people in several ways. They protect coasts by reducing the power of waves during storms, which saves homes and lives. They provide food and jobs for millions of people who fish or work in tourism. Scientists also study reef organisms to find new medicines, and some drugs used to treat cancer have come from sea animals that live on reefs.",
            "Unfortunately, coral reefs are in danger. The biggest threat is climate change. When the sea becomes too warm, corals push out the tiny algae that live inside them and give them their colour and food. The coral turns white; this is known as bleaching. If the water cools down quickly, the coral can recover, but if the heat lasts too long, it dies. Other problems are pollution from farms and cities, which makes the water dirty, and overfishing, which removes the fish that keep the reef clean. In some places, fishermen even use explosives, which destroy part of a reef in seconds.",
            "There is some hope, however. Scientists are growing corals in laboratories and planting them on damaged reefs. In several countries, governments have created protected areas where fishing is not allowed, and the fish population has recovered well. Visitors can help too, by choosing tour companies that care about the environment and by never touching or taking pieces of coral. Experts agree that the reefs cannot be saved without changes in the way we live, but small actions repeated by many people really do make a difference."
          ],
          items: [
            { q: "Why are coral reefs called 'the rainforests of the sea'?", o: ["They are green.", "A large number of species live in them.", "It rains a lot above them.", "They grow near forests."], a: 1, e: "'about a quarter of all marine species live in or near them'." },
            { q: "What are corals?", o: ["Plants", "Rocks", "Animals", "Algae"], a: 2, e: "'they are in fact animals'." },
            { q: "How do reefs grow?", o: ["Fish build them.", "Many polyps build limestone skeletons over a very long time.", "Waves pile up sand.", "Algae turn into stone."], a: 1, e: "Đoạn 1." },
            { q: "How do reefs protect coasts?", o: ["They give shade.", "They reduce the power of waves.", "They stop people from fishing.", "They make the sea warmer."], a: 1, e: "'reducing the power of waves during storms'." },
            { q: "Which of these is NOT mentioned as a benefit of reefs?", o: ["Food", "Jobs", "Medicines", "Electricity"], a: 3, e: "Không có điện năng." },
            { q: "What is 'bleaching'?", o: ["Corals turning white after losing their algae", "Cleaning corals with chemicals", "Corals growing very quickly", "Fish leaving the reef"], a: 0, e: "'The coral turns white; this is known as bleaching.'" },
            { q: "What happens if the warm water lasts too long?", o: ["The coral recovers.", "The coral dies.", "The coral grows faster.", "More algae appear."], a: 1, e: "'if the heat lasts too long, it dies'." },
            { q: "What is the effect of fishing with explosives?", o: ["It protects the reef.", "It destroys part of the reef quickly.", "It catches fish more safely.", "It cleans the water."], a: 1, e: "'destroy part of a reef in seconds'." },
            { q: "The word 'recovered' in paragraph 4 is closest in meaning to ____.", o: ["became healthy again", "disappeared", "changed colour", "moved away"], a: 0, e: "recover = hồi phục." },
            { q: "What does the writer suggest visitors do?", o: ["Take small pieces of coral home.", "Stay away from reefs.", "Choose tour companies that care about the environment.", "Feed the fish."], a: 2, e: "Đoạn cuối." }
          ] },
        { title: "Bài đọc 4 · Smartphones for children? (câu 31–40)", instr: "Đọc bài và chọn đáp án đúng A, B, C hoặc D.", kind: "mcq",
          text: [
            "Smartphones for children: yes or no? Two parents give their views.",
            "Mr Tran, father of two teenagers: 'My daughter got her first phone when she was twelve, and honestly, I don't regret it. First of all, it gives me peace of mind: she can call me if she is late or if there is a problem on her way home from school. Second, a phone is not only for games. She uses it to translate words, to watch science videos and to study with friends in online groups. I think children must learn to use technology wisely, and the earlier they start, the better. Of course, there must be rules. In our house, phones are left in the kitchen during meals and at night, and she has a limit of two hours a day for entertainment apps. We also check which websites she visits, though we try to explain, not to punish. If you ban phones, children will simply find a way to use them in secret.'",
            "Mrs Hoa, mother of a ten-year-old boy: 'My son doesn't have a smartphone, and he won't get one until he is at least fourteen. I have seen what happens to the children of some of my friends. They stop playing outside, they sleep badly and they get upset when they receive unkind messages on social media. At ten, children are not mature enough to deal with those things. Also, studies suggest that young people who spend many hours on screens find it more difficult to concentrate at school. My son has a simple phone for emergencies, which can only make calls and send text messages. If he wants to play a game, he uses the family computer for an hour, which I can control. Some people say that he will be left behind by his classmates, but I don't agree: he reads, plays football and has plenty of friends. I want him to enjoy his childhood before he enters the digital world.'",
            "Both parents agree on one point: whatever decision you make, you should talk openly with your children about the reasons."
          ],
          items: [
            { q: "How old was Mr Tran's daughter when she got her first phone?", o: ["Ten", "Twelve", "Fourteen", "Sixteen"], a: 1, e: "'when she was twelve'." },
            { q: "Why does the phone give Mr Tran 'peace of mind'?", o: ["His daughter can call him if there is a problem.", "His daughter can pay for things.", "His daughter plays fewer games.", "His daughter does her homework faster."], a: 0, e: "'she can call me if she is late or if there is a problem'." },
            { q: "What does Mr Tran's daughter use the phone for, besides games?", o: ["Translating words and watching science videos", "Only making calls", "Shopping online", "Cooking"], a: 0, e: "'to translate words, to watch science videos...'" },
            { q: "What is the rule about phones at night in Mr Tran's house?", o: ["They are left in the kitchen.", "They stay in the bedroom.", "There is no rule.", "They are kept under the pillow."], a: 0, e: "'phones are left in the kitchen during meals and at night'." },
            { q: "What does Mr Tran think would happen if phones were banned?", o: ["Children would study more.", "Children would use them in secret.", "Children would be happier.", "Parents would be calmer."], a: 1, e: "'find a way to use them in secret'." },
            { q: "When will Mrs Hoa's son get a smartphone at the earliest?", o: ["At ten", "At twelve", "At fourteen", "At eighteen"], a: 2, e: "'until he is at least fourteen'." },
            { q: "Which problem does Mrs Hoa NOT mention?", o: ["Sleeping badly", "Unkind messages online", "Difficulty concentrating", "Spending too much money"], a: 3, e: "Chi phí không được nhắc." },
            { q: "What kind of phone does Mrs Hoa's son have?", o: ["A smartphone", "A phone for calls and text messages only", "No phone", "A tablet"], a: 1, e: "'can only make calls and send text messages'." },
            { q: "What does Mrs Hoa think about people who say her son will be left behind?", o: ["She agrees with them.", "She disagrees, because he has a full life.", "She does not care.", "She is angry with them."], a: 1, e: "'I don't agree: he reads, plays football and has plenty of friends'." },
            { q: "What do both parents agree on?", o: ["Phones are bad for children.", "Children do not need any rules.", "Parents should talk openly with children about the reasons.", "Children should buy their own phones."], a: 2, e: "Câu cuối của bài." }
          ] }
      ] },
      /* ============ TỪ VỰNG – NGỮ PHÁP (bám sát giáo trình) ============ */
      grammar: { time: 20, blocks: [
        { title: "Từ vựng – Ngữ pháp (20 câu, mỗi câu gắn mã bài trong giáo trình)", instr: "Chọn đáp án đúng. Sau khi nộp bài, bấm vào mã bài để ôn lại phần lý thuyết.", kind: "mcq", items: [
          { q: "I ___ in Hue since 2019.", o: ["live", "lived", "have lived", "am living"], a: 2, u: "U097", e: "since + mốc thời gian → hiện tại hoàn thành." },
          { q: "When we arrived, the film ___ already started.", o: ["has", "had", "was", "have"], a: 1, u: "U098", e: "Xảy ra trước một hành động quá khứ khác → quá khứ hoàn thành." },
          { q: "The bridge ___ in 1998.", o: ["built", "was built", "is built", "has built"], a: 1, u: "U17", e: "Bị động quá khứ đơn: was/were + V3." },
          { q: "If I ___ more time, I would learn Spanish.", o: ["have", "had", "would have", "will have"], a: 1, u: "U29", e: "Điều kiện loại 2: If + quá khứ đơn, would + V." },
          { q: "If she had studied harder, she ___ the exam.", o: ["would pass", "would have passed", "will pass", "passed"], a: 1, u: "U29", e: "Điều kiện loại 3: If + had V3, would have V3." },
          { q: "I wish I ___ speak French.", o: ["can", "could", "would", "will"], a: 1, u: "U30", e: "Wish ở hiện tại → quá khứ (could)." },
          { q: "The woman ___ lives next door is a pilot.", o: ["who", "which", "whose", "where"], a: 0, u: "U14", e: "Thay cho người làm chủ ngữ → who." },
          { q: "The man ___ at the bus stop is my uncle.", o: ["waits", "waiting", "waited", "to wait"], a: 1, u: "U15", e: "Rút gọn mệnh đề quan hệ chủ động → V-ing." },
          { q: "She suggested ___ to the beach.", o: ["go", "to go", "going", "went"], a: 2, u: "U23", e: "suggest + V-ing." },
          { q: "He decided ___ his job.", o: ["quit", "quitting", "to quit", "quits"], a: 2, u: "U23", e: "decide + to V." },
          { q: "___ it was raining, we went for a walk.", o: ["Despite", "Although", "Because", "However"], a: 1, u: "U28", e: "Although + mệnh đề (S + V)." },
          { q: "This exam was ___ than the last one.", o: ["the most difficult", "more difficult", "difficulter", "so difficult"], a: 1, u: "U21", e: "Tính từ dài: more + adj + than." },
          { q: "Neither the teacher nor the students ___ aware of the change.", o: ["is", "are", "was", "has"], a: 1, u: "U19", e: "Neither … nor: chia theo danh từ gần động từ (students)." },
          { q: "There are only ___ tickets left.", o: ["a little", "much", "few", "less"], a: 2, u: "U26", e: "tickets đếm được; 'only' + ít → few." },
          { q: "You ___ have told me earlier! Now it is too late.", o: ["should", "must", "can", "will"], a: 0, u: "U13", e: "should have + V3: lẽ ra đã nên (trách nhẹ)." },
          { q: "The letters ___ by the secretary at the moment.", o: ["are typing", "are being typed", "typed", "have typed"], a: 1, u: "U17", e: "Bị động hiện tại tiếp diễn: are being + V3." },
          { q: "By next June, she ___ here for ten years.", o: ["will work", "will have worked", "has worked", "worked"], a: 1, u: "U099", e: "By + mốc tương lai → tương lai hoàn thành." },
          { q: "I will phone you as soon as I ___ the hotel.", o: ["reach", "will reach", "reached", "am reaching"], a: 0, u: "U0912", e: "as soon as + hiện tại đơn (không dùng will trong mệnh đề thời gian)." },
          { q: "She is very good ___ playing the piano.", o: ["at", "in", "on", "for"], a: 0, u: "U25", e: "good at + V-ing." },
          { q: "Everybody was impressed by his ___ speech.", o: ["impress", "impressive", "impressively", "impression"], a: 1, u: "U11", e: "Trước danh từ speech cần tính từ: impressive." }
        ] }
      ] },
      /* ===================== VIẾT ===================== */
      writing: { time: 60, tasks: [
        { type: "free", title: "Bài 1 · Viết thư / email (khoảng 120 từ)", min: 100,
          prompt: "Your English-speaking friend, Alex, is going to visit your city next month. Write an email to Alex (about 120 words). In your email: (1) say what the weather is usually like then and what Alex should bring; (2) suggest two places to visit and explain why; (3) ask about Alex's arrival time.",
          sample: "Dear Alex, I'm so happy that you are coming to visit me next month! The weather in my city is usually warm and sometimes rainy at that time of year, so please bring light clothes, comfortable shoes and a small umbrella. I'd like to suggest two places for your visit. First, you should go to the old market in the city centre, because you can try local food and buy cheap souvenirs. Second, we could take a boat trip on the river, which is relaxing and gives you a great view of the city. By the way, could you tell me what time your plane arrives? I'll come to the airport to meet you. Write back soon! Best wishes, Lan" },
        { type: "free", title: "Bài 2 · Viết bài luận (khoảng 250 từ)", min: 200,
          prompt: "Some people think that students should do volunteer work as part of their school programme. Do you agree or disagree? Give reasons and examples to support your opinion (about 250 words).",
          sample: "In my opinion, students should do volunteer work as part of their school programme, because it brings benefits to both the students and the community.\n\nFirst of all, volunteer work teaches students valuable life skills. When they join a project, for example cleaning a beach or teaching children in a poor village, they learn how to work in a team, solve problems and manage their time. These skills are not always taught in the classroom, but they are very important in the future, especially when students look for a job.\n\nSecond, volunteering helps young people become more responsible and caring. A student who spends a Saturday helping elderly people in a nursing home will understand that not everyone has an easy life. As a result, he or she is more likely to respect others and to help people in need for the rest of his or her life.\n\nFinally, the community also gains a lot. Schools have thousands of energetic students who can plant trees, collect rubbish or support local charities. If every school organises a few activities a year, the whole city will become cleaner and kinder.\n\nSome people may argue that students are already too busy with their studies, and that volunteer work will take time away from homework. However, a few hours a month is not much, and schools can plan activities during holidays or at weekends. In addition, students often feel happier and more motivated after they help others.\n\nIn conclusion, I strongly believe that volunteer work should be part of the school programme. It develops useful skills, builds good character and improves the community." }
      ] },
      /* ===================== NÓI ===================== */
      speaking: { parts: [
        { title: "Phần 1 · Tương tác xã hội (3–6 câu hỏi về 2 chủ đề)", sec: 180, prompts: ["Topic 1 – Free time: What do you usually do in your free time? Who do you spend it with?", "Do you prefer relaxing at home or going out? Why?", "Topic 2 – Food: What is your favourite food? Can you cook it yourself?", "How often do you eat in restaurants?"],
          sample: ["In my free time I usually listen to music or watch videos on my laptop, and at weekends I play badminton with my friends. I prefer going out because I can meet people and I don't feel bored.", "My favourite food is grilled fish with rice. I can cook it myself because my mother taught me. I eat in restaurants about twice a month, usually on special occasions."] },
        { title: "Phần 2 · Thảo luận giải pháp (chuẩn bị 1 phút)", sec: 240, prep: 60, prompts: ["Situation: Your friend wants to improve his English quickly. There are three options: (A) join an English speaking club, (B) watch English films with subtitles, (C) take private lessons with a teacher. Which option is the best for him? Why? Why not the other two?"],
          sample: ["I think the best option is to join an English speaking club. First, he can practise speaking with real people, and that is the fastest way to improve. Second, it is cheap or even free, and he can make new friends. Watching films is fun, but he only listens and doesn't speak, so progress is slow. Private lessons are good, but they are expensive, and he will only talk to one person. So, in my opinion, the club is the best choice."] },
        { title: "Phần 3 · Phát triển chủ đề (chuẩn bị 1 phút)", sec: 300, prep: 60, prompts: ["Topic: Living in a big city or in the countryside?", "Ideas you can use: transport and traffic · jobs and education · cost of living · health and environment · your own experience.", "Follow-up: Which would you choose in the future? Why?"],
          sample: ["Living in a big city has many advantages. There are more jobs, better schools and hospitals, and public transport is convenient. However, the cost of living is high, the air is polluted and the traffic is terrible. In the countryside, life is quieter and healthier, and people are friendlier, but young people often have to move away to find work. Personally, I would like to live in a big city while I'm young, because I want to study and find a good job, and then move to a smaller town when I have a family."] }
      ] }
    }
  ]
};

/* ---- Bổ sung Đề 1: Ngữ pháp (chia động từ, tìm lỗi sai) và Viết lại câu ---- */
(() => {
  const t = window.FUSION_EXAM.b1.tests[0];
  t.grammar.blocks.push(
    { title: "Ngữ pháp 2 · Chia động từ trong ngoặc (10 câu)", instr: "Viết dạng đúng của động từ trong ngoặc.", kind: "fill", items: [
      { q: "If I (win) ____ the lottery, I would buy a big house.", ans: ["won"], u: "U29", e: "Điều kiện loại 2: If + quá khứ đơn." },
      { q: "By the time we arrived, the film (already / start) ____.", ans: ["had already started"], u: "U098", e: "Xảy ra trước một mốc quá khứ → quá khứ hoàn thành." },
      { q: "This house (build) ____ in 1990.", ans: ["was built"], u: "U17", e: "Bị động quá khứ đơn." },
      { q: "She enjoys (swim) ____ in the sea.", ans: ["swimming"], u: "U23", e: "enjoy + V-ing." },
      { q: "I wish I (not / eat) ____ so much yesterday.", ans: ["had not eaten", "hadn't eaten"], u: "U30", e: "Wish về quá khứ → had + V3." },
      { q: "By next month, they (live) ____ here for ten years.", ans: ["will have lived"], u: "U099", e: "By + mốc tương lai → tương lai hoàn thành." },
      { q: "He (work) ____ in this company since 2018.", ans: ["has worked", "has been working"], u: "U097", e: "since + mốc thời gian → hiện tại hoàn thành (tiếp diễn)." },
      { q: "The report must (finish) ____ by Friday.", ans: ["be finished"], u: "U17", e: "Bị động với modal: must be + V3." },
      { q: "While I (cook) ____, the phone rang.", ans: ["was cooking"], u: "U095", e: "Hành động đang diễn ra bị xen ngang → quá khứ tiếp diễn." },
      { q: "I would rather (stay) ____ at home tonight.", ans: ["stay"], u: "U23", e: "would rather + V nguyên mẫu." }
    ] },
    { title: "Ngữ pháp 3 · Tìm lỗi sai (5 câu)", instr: "Chọn phần SAI trong mỗi câu.", kind: "mcq", items: [
      { q: "She suggested to go to the cinema.", o: ["She", "suggested", "to go", "to the cinema"], a: 2, u: "U23", e: "suggest + V-ing." },
      { q: "If I would have more time, I would travel more.", o: ["If I", "would have", "more time", "would travel"], a: 1, u: "U29", e: "Mệnh đề If loại 2 dùng quá khứ đơn: If I had." },
      { q: "The man who his car was stolen called the police.", o: ["The man", "who his car", "was stolen", "called the police"], a: 1, u: "U14", e: "Sở hữu → whose car." },
      { q: "Despite of the rain, we went out.", o: ["Despite of", "the rain", "we", "went out"], a: 0, u: "U28", e: "Despite + N (không có of); in spite of mới có of." },
      { q: "Neither of the students were late.", o: ["Neither of", "the students", "were", "late"], a: 2, u: "U19", e: "Neither of + N số nhiều → động từ số ít: was." }
    ] }
  );
  t.rewrite = { time: 20, blocks: [
    { title: "Viết lại câu (10 câu)", instr: "Viết lại câu sao cho nghĩa không đổi, theo gợi ý. Chỉ điền phần còn thiếu.", kind: "fill", items: [
      { q: "They built this bridge in 1998.\nThis bridge ____ in 1998.", ans: ["was built", "was built by them"], u: "U17", e: "Chủ động → bị động quá khứ đơn." },
      { q: "I don't have enough money, so I can't buy this laptop.\nIf I ____ enough money, I could buy this laptop.", ans: ["had"], u: "U29", e: "Điều kiện loại 2 (không có thật ở hiện tại)." },
      { q: "She regrets not studying harder.\nShe wishes she ____ harder.", ans: ["had studied"], u: "U30", e: "Wish về quá khứ → had + V3." },
      { q: "The woman is my aunt. She lives next door.\nThe woman ____ lives next door is my aunt.", ans: ["who", "that"], u: "U14", e: "Đại từ quan hệ thay cho người: who/that." },
      { q: "The man who is standing there is my teacher.\nThe man ____ there is my teacher.", ans: ["standing"], u: "U15", e: "Rút gọn mệnh đề quan hệ chủ động → V-ing." },
      { q: "Although he was tired, he kept working.\nIn spite of ____, he kept working.", ans: ["being tired", "his tiredness"], u: "U28", e: "In spite of + V-ing / danh từ." },
      { q: "My brother is taller than I am.\nI am not ____ my brother.", ans: ["as tall as", "so tall as"], u: "U21", e: "So sánh hơn → so sánh bằng phủ định." },
      { q: "She started playing the piano five years ago.\nShe has played the piano ____ five years.", ans: ["for"], u: "U097", e: "for + khoảng thời gian." },
      { q: "It is wrong to smoke here.\nYou ____ smoke here.", ans: ["must not", "mustn't"], u: "U13", e: "mustn't = cấm." },
      { q: "It is a good idea for you to see a doctor.\nYou ____ see a doctor.", ans: ["should", "ought to", "had better"], u: "U13", e: "Lời khuyên: should." }
    ] }
  ] };
})();
