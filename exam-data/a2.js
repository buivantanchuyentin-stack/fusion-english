/* Fusion English – Đề luyện thi Bậc 2 (A2)
   Soạn theo định dạng đề thi tiếng Anh bậc 2 (Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam, QĐ 1482/QĐ-BGDĐT 2016):
   Nghe 25 câu (5 phần) · Đọc 30 câu (4 phần) · Viết 3 bài · Nói 4 phần.
   Có thêm phần Từ vựng – Ngữ pháp bám sát 31 bài của giáo trình Fusion (mỗi câu gắn mã bài "u").
   Đề do Fusion English tự soạn, không phải đề thi thật. Speaker: N = người dẫn, A / B = hai người nói. */
window.FUSION_EXAM = window.FUSION_EXAM || {};
window.FUSION_EXAM.a2 = {
  key: "a2", name: "Bậc 2 · A2", plays: 2, rate: 0.85,
  format: [
    "Nghe ~25 phút · 25 câu · 5 phần: thông báo ngắn, hội thoại ngắn, điền form, hội thoại dài, bài nói điền form. Mỗi bài nghe 2 lần.",
    "Đọc 40 phút · 30 câu · 4 phần: điền từ vào thư (cloze), nối câu với biển báo, điền ghi chú, đọc hiểu.",
    "Viết 35 phút · 3 bài: ghép từ thành câu (5 câu), viết ghi chú (≥ 35 từ), viết bưu thiếp (≥ 40 từ).",
    "Nói ~8 phút · 4 phần: chào hỏi, giao tiếp xã hội, mô tả, thảo luận."
  ],
  tests: [
    {
      id: "a2-1", title: "Đề luyện số 1",
      /* ===================== NGHE ===================== */
      listening: { time: 25, blocks: [
        { title: "Phần 1 · Thông báo ngắn (câu 1–5)", instr: "Nghe 5 thông báo ngắn. Chọn đáp án đúng A, B hoặc C.", kind: "mcq", items: [
          { segs: [{ s: "N", t: "Attention, please. Passengers for flight VN 245 to Da Nang, the flight is now boarding at gate twelve. Please have your boarding pass ready." }], q: "Which gate is the flight to Da Nang leaving from?", o: ["Gate 2", "Gate 12", "Gate 20"], a: 1, e: "Nghe 'gate twelve' = cổng số 12 (đừng nhầm với twenty = 20)." },
          { segs: [{ s: "N", t: "The number fifteen bus to the city centre leaves from Stop C, in front of the post office. The next bus is in ten minutes." }], q: "Where does the bus to the city centre leave from?", o: ["In front of the post office", "In front of the station", "In front of the market"], a: 0, e: "'in front of the post office' = trước bưu điện." },
          { segs: [{ s: "N", t: "Welcome to Sunny Supermarket. Today only, all fruit is half price. Bananas, apples and oranges are on sale at the back of the shop." }], q: "What is half price today?", o: ["Vegetables", "Fruit", "Milk"], a: 1, e: "'all fruit is half price' = tất cả trái cây giảm nửa giá." },
          { segs: [{ s: "N", t: "This is a message for Mr Brown. Your taxi is waiting outside the hotel. Please come to the front door." }], q: "What is waiting outside the hotel?", o: ["A taxi", "A friend", "A bus"], a: 0, e: "'Your taxi is waiting' = taxi đang chờ." },
          { segs: [{ s: "N", t: "The library will close early today, at four o'clock, because of a staff meeting. It will open as usual tomorrow at eight." }], q: "What time will the library close today?", o: ["At 4.00", "At 6.00", "At 8.00"], a: 0, e: "'close early today, at four o'clock'. Số 8 là giờ mở cửa ngày mai." }
        ] },
        { title: "Phần 2 · Hội thoại ngắn (câu 6–10)", instr: "Nghe 5 đoạn hội thoại ngắn. Chọn đáp án đúng A, B hoặc C.", kind: "mcq", items: [
          { segs: [{ s: "A", t: "Would you like tea or coffee?" }, { s: "B", t: "Coffee, please. With no sugar." }], q: "What does the woman want to drink?", o: ["Tea with sugar", "Coffee without sugar", "Coffee with sugar"], a: 1, e: "'Coffee, with no sugar' = cà phê không đường." },
          { segs: [{ s: "A", t: "Which shirt do you like, the red one or the blue one?" }, { s: "B", t: "The red one is nice, but I prefer the blue one." }], q: "Which shirt does the woman prefer?", o: ["The red one", "The blue one", "The white one"], a: 1, e: "'I prefer the blue one' = anh ấy thích cái xanh hơn." },
          { segs: [{ s: "A", t: "How do you go to work, Lan?" }, { s: "B", t: "I usually go by motorbike, but today it is raining, so I am taking the bus." }], q: "How does Lan go to work today?", o: ["By motorbike", "By bus", "On foot"], a: 1, e: "Chú ý 'today' và 'but': hôm nay đi xe buýt." },
          { segs: [{ s: "A", t: "Is your sister at home?" }, { s: "B", t: "No, she is at school. She will be back at five." }], q: "When will the woman's sister come home?", o: ["At 4.00", "At 5.00", "At 6.00"], a: 1, e: "'back at five' = về lúc 5 giờ." },
          { segs: [{ s: "A", t: "What is the weather like in Hue?" }, { s: "B", t: "It is cloudy and cold now. Take a warm coat." }], q: "What should the man take to Hue?", o: ["An umbrella", "A hat", "A warm coat"], a: 2, e: "'Take a warm coat' = hãy mang áo ấm." }
        ] },
        { title: "Phần 3 · Điền form (câu 11–15)", instr: "Nghe một cuộc gọi đăng ký khóa học. Điền vào chỗ trống. Mỗi chỗ KHÔNG QUÁ 3 TỪ và/hoặc MỘT SỐ.", kind: "fill",
          segs: [
            { s: "A", t: "Good morning. English Plus Centre. How can I help you?" },
            { s: "B", t: "Hi. I would like to join an English course." },
            { s: "A", t: "Sure. Can I have your family name, please?" },
            { s: "B", t: "It is Nguyen. N, G, U, Y, E, N." },
            { s: "A", t: "Thank you. Which course do you want, the morning course or the evening course?" },
            { s: "B", t: "The evening course, please. I work during the day." },
            { s: "A", t: "OK. The classes are on Tuesday and Thursday." },
            { s: "B", t: "Great. What time do they start?" },
            { s: "A", t: "At six thirty in the evening, and they finish at eight thirty." },
            { s: "B", t: "And how much is the course?" },
            { s: "A", t: "It is one million two hundred thousand dong for three months." },
            { s: "B", t: "That is fine." },
            { s: "A", t: "Please pay at the desk before the first class." }
          ],
          items: [
            { q: "Family name: ____", ans: ["Nguyen"], e: "Tên được đánh vần N-G-U-Y-E-N." },
            { q: "Course: ____ course", ans: ["evening"], e: "'The evening course, please.'" },
            { q: "Class days: Tuesday and ____", ans: ["Thursday"], e: "'Tuesday and Thursday'." },
            { q: "Start time: ____ p.m.", ans: ["6.30", "6:30", "630", "six thirty", "6 30"], e: "'At six thirty in the evening'." },
            { q: "Fee: ____ dong (3 months)", ans: ["1,200,000", "1200000", "1.2 million", "one million two hundred thousand"], e: "'one million two hundred thousand dong' = 1.200.000 đồng." }
          ] },
        { title: "Phần 4 · Hội thoại dài (câu 16–20)", instr: "Nghe một cuộc gọi đặt vé xem phim. Chọn đáp án đúng A, B hoặc C.", kind: "mcq",
          segs: [
            { s: "B", t: "Galaxy Cinema. Can I help you?" },
            { s: "A", t: "Hello. I would like to book tickets for tonight's film, Sea Dreams." },
            { s: "B", t: "Certainly. How many tickets do you need?" },
            { s: "A", t: "Four. Two adults and two children." },
            { s: "B", t: "There are two shows tonight, at five fifteen and at seven forty-five." },
            { s: "A", t: "Seven forty-five is better. My children finish school at five." },
            { s: "B", t: "OK. Adult tickets are eighty thousand dong, and children's tickets are fifty thousand dong." },
            { s: "A", t: "So that is two hundred and sixty thousand dong in total." },
            { s: "B", t: "That is right. Would you like to pay by card or in cash?" },
            { s: "A", t: "I will pay in cash when I arrive." },
            { s: "B", t: "Fine. Please come twenty minutes before the film starts." }
          ],
          items: [
            { q: "Which cinema does the man call?", o: ["Star Cinema", "Galaxy Cinema", "Sun Cinema"], a: 1, e: "Nhân viên mở đầu: 'Galaxy Cinema'." },
            { q: "How many tickets does he want?", o: ["Two", "Three", "Four"], a: 2, e: "'Four. Two adults and two children.'" },
            { q: "Which show does he choose?", o: ["5.15 p.m.", "7.45 p.m.", "9.15 p.m."], a: 1, e: "'Seven forty-five is better.'" },
            { q: "How much is a child's ticket?", o: ["50,000 dong", "80,000 dong", "260,000 dong"], a: 0, e: "'children's tickets are fifty thousand dong'. 80.000 là vé người lớn, 260.000 là tổng." },
            { q: "How will he pay?", o: ["By card", "In cash", "Online"], a: 1, e: "'I will pay in cash when I arrive.'" }
          ] },
        { title: "Phần 5 · Bài nói, điền form (câu 21–25)", instr: "Nghe bài giới thiệu một trung tâm thể thao. Điền vào chỗ trống. Mỗi chỗ KHÔNG QUÁ 3 TỪ và/hoặc MỘT SỐ.", kind: "fill",
          segs: [{ s: "N", t: "Welcome to Green Sports Centre. I will tell you about our facilities. On the ground floor, you can find the swimming pool. It opens at six in the morning. On the first floor, there is a gym with thirty machines. The tennis courts are behind the building, and you must book them one day before. We also have a café next to the reception. It sells fruit juice and sandwiches. The centre closes at ten o'clock every evening, except on Sunday, when we close at six. Membership costs three hundred thousand dong a month, and students get a ten percent discount." }],
          items: [
            { q: "The swimming pool is on the ____ floor.", ans: ["ground"], e: "'On the ground floor, you can find the swimming pool.'" },
            { q: "The gym has ____ machines.", ans: ["30", "thirty"], e: "'a gym with thirty machines'." },
            { q: "Book the tennis courts ____ day before.", ans: ["1", "one", "one day", "1 day"], e: "'you must book them one day before'." },
            { q: "The café sells fruit juice and ____.", ans: ["sandwiches", "sandwich"], e: "'fruit juice and sandwiches'." },
            { q: "On Sunday the centre closes at ____.", ans: ["6", "six", "6 pm", "6pm", "six pm", "6 oclock", "six oclock"], e: "'except on Sunday, when we close at six'. Các ngày khác đóng cửa lúc 10 giờ." }
          ] }
      ] },
      /* ===================== ĐỌC ===================== */
      reading: { time: 40, blocks: [
        { title: "Phần 1 · Điền từ vào thư (câu 1–8)", instr: "Đọc bức thư và chọn từ đúng A, B hoặc C cho mỗi chỗ trống.", kind: "mcq",
          text: [
            "Dear Tom,",
            "Thank you for your letter. I (1) ___ very happy to hear that you will visit Vietnam next month. I live (2) ___ a small flat in Ho Chi Minh City with my parents and my younger brother. Our flat is (3) ___ the third floor. (4) ___ a big market near my house, and we can go shopping there.",
            "In the morning I usually (5) ___ up at six o'clock, and then I go to school (6) ___ bike. Last weekend I (7) ___ to Vung Tau with my friends. It was great! I am sure you (8) ___ like it too.",
            "Write soon,",
            "Mai"
          ],
          items: [
            { q: "(1) I ___ very happy to hear that you will visit Vietnam.", o: ["am", "was", "were"], a: 1, u: "U092", e: "Cảm xúc khi vừa đọc thư (quá khứ) → was." },
            { q: "(2) I live ___ a small flat.", o: ["on", "in", "at"], a: 1, u: "U25", e: "live in + căn hộ/thành phố." },
            { q: "(3) Our flat is ___ the third floor.", o: ["in", "at", "on"], a: 2, u: "U25", e: "on the + số thứ tự + floor." },
            { q: "(4) ___ a big market near my house.", o: ["There is", "There are", "It is"], a: 0, u: "U07", e: "a big market (số ít) → There is." },
            { q: "(5) In the morning I usually ___ up at six o'clock.", o: ["get", "gets", "getting"], a: 0, u: "U091", e: "I + V nguyên mẫu (hiện tại đơn, thói quen)." },
            { q: "(6) I go to school ___ bike.", o: ["with", "by", "on"], a: 1, u: "U25", e: "by + phương tiện: by bike." },
            { q: "(7) Last weekend I ___ to Vung Tau.", o: ["go", "went", "gone"], a: 1, u: "U092", e: "Last weekend → quá khứ đơn; go – went." },
            { q: "(8) I am sure you ___ like it too.", o: ["will", "are", "do"], a: 0, u: "U093", e: "Dự đoán chắc chắn về tương lai → will + V." }
          ] },
        { title: "Phần 2 · Nối câu với biển báo (câu 9–16)", instr: "Nối mỗi tình huống (9–16) với một thông báo (A–H). Mỗi thông báo chỉ dùng một lần.", kind: "match",
          pool: [
            { k: "A", t: "SALE! Buy two T-shirts, get one free. Open every day from 9 a.m. to 9 p.m." },
            { k: "B", t: "Please turn off your mobile phone. Silence in the library." },
            { k: "C", t: "LOST: small black dog near Lake Park. Please call 0905 123 456 if you see him." },
            { k: "D", t: "Swimming lessons for children every Saturday at 8 a.m. Ask at the reception." },
            { k: "E", t: "Closed for repairs until next Monday. Sorry for the trouble." },
            { k: "F", t: "Room for rent near the university. One bedroom, $150 a month. Email: roomforrent@mail.com" },
            { k: "G", t: "Free English conversation club on Wednesday evenings. Everyone is welcome!" },
            { k: "H", t: "Please do not touch the paintings." }
          ],
          items: [
            { q: "You want to rent a place to live near the university.", a: "F", e: "F: room for rent near the university." },
            { q: "You want to buy clothes and save some money.", a: "A", e: "A: buy two T-shirts, get one free." },
            { q: "You have found a dog that belongs to someone.", a: "C", e: "C: lost dog, please call." },
            { q: "You want your child to learn to swim.", a: "D", e: "D: swimming lessons for children." },
            { q: "You want to practise speaking English with other people for free.", a: "G", e: "G: free English conversation club." },
            { q: "You are not allowed to use your phone in this place.", a: "B", e: "B: turn off your mobile phone." },
            { q: "You go to a restaurant, but you cannot eat there this week.", a: "E", e: "E: closed for repairs until next Monday." },
            { q: "You are in a museum and want to look at the pictures, but you must not touch them.", a: "H", e: "H: do not touch the paintings." }
          ] },
        { title: "Phần 3 · Điền ghi chú (câu 17–23)", instr: "Đọc thông báo và email, rồi điền vào ghi chú. Mỗi chỗ KHÔNG QUÁ 3 TỪ và/hoặc MỘT SỐ.", kind: "fill",
          text: [
            "ANNOUNCEMENT – Cooking Workshop. Learn to make Vietnamese spring rolls! Date: Saturday 14 June. Place: Community Centre, Room 3. Time: 10 a.m. to 12 noon. Price: 150,000 dong, food included. Please bring an apron.",
            "EMAIL – Hi Hoa, I want to go to the cooking workshop on Saturday. Let us meet in front of the Community Centre at 9.30, half an hour before it starts. I will bring an apron for you too, so you only need to bring the money. After the class we can have lunch at the Blue Café. See you there! Mai"
          ],
          items: [
            { q: "Workshop: making ____", ans: ["spring rolls", "Vietnamese spring rolls"], e: "'Learn to make Vietnamese spring rolls'." },
            { q: "Day: ____, 14 June", ans: ["Saturday"], e: "'Date: Saturday 14 June'." },
            { q: "Place: Room ____, Community Centre", ans: ["3", "three"], e: "'Community Centre, Room 3'." },
            { q: "Time: 10 a.m. to ____", ans: ["12", "12 noon", "noon", "twelve", "12 pm", "12pm"], e: "'10 a.m. to 12 noon'." },
            { q: "Fee: ____ dong, food included", ans: ["150,000", "150000", "150 000"], e: "'Price: 150,000 dong, food included'." },
            { q: "Meet Mai in front of the centre at ____", ans: ["9.30", "9:30", "930", "half past nine", "nine thirty"], e: "'at 9.30, half an hour before it starts' (workshop bắt đầu lúc 10)." },
            { q: "Lunch after the class at the ____ Café", ans: ["Blue"], e: "'lunch at the Blue Café'." }
          ] },
        { title: "Phần 4 · Đọc hiểu (câu 24–30)", instr: "Đọc bài văn và chọn đáp án đúng A, B hoặc C.", kind: "mcq",
          text: [
            "Honey bees are small insects that live in large groups called colonies. A colony can have up to 50,000 bees, and every bee has a job. The queen bee lays the eggs. She can lay about 1,500 eggs a day. Worker bees, which are all female, collect food, clean the nest and protect it from danger. Male bees, called drones, do not work. Their only job is to mate with the queen.",
            "Bees make honey from a sweet liquid called nectar, which they get from flowers. A bee visits about a hundred flowers on one trip. When it returns to the nest, it puts the nectar into small wax rooms. Then other bees fan the nectar with their wings until it becomes thick honey.",
            "Honey bees are also important to farmers because they carry pollen from flower to flower, and this helps plants to grow fruit. A lot of the food we eat depends on bees and other insects. Sadly, in many countries the number of bees is getting smaller because of chemicals and the loss of wild flowers."
          ],
          items: [
            { q: "What is a colony?", o: ["A kind of flower", "A large group of bees", "A bee's nest"], a: 1, e: "'live in large groups called colonies'." },
            { q: "Who lays the eggs?", o: ["The queen bee", "Worker bees", "Drones"], a: 0, e: "'The queen bee lays the eggs.'" },
            { q: "What do drones do?", o: ["They collect food.", "They clean the nest.", "They mate with the queen."], a: 2, e: "'Their only job is to mate with the queen.'" },
            { q: "Bees make honey from ____.", o: ["pollen", "nectar", "wax"], a: 1, e: "'make honey from a sweet liquid called nectar'." },
            { q: "How does nectar become thick honey?", o: ["Bees fan it with their wings.", "Bees heat it in the sun.", "Bees add water to it."], a: 0, e: "'fan the nectar with their wings until it becomes thick honey'." },
            { q: "Why are honey bees important to farmers?", o: ["They carry pollen between flowers.", "They make wax for farms.", "They eat other insects."], a: 0, e: "'carry pollen from flower to flower, and this helps plants to grow fruit'." },
            { q: "What is happening to the number of bees in many countries?", o: ["It is getting bigger.", "It is the same.", "It is getting smaller."], a: 2, e: "'the number of bees is getting smaller'." }
          ] }
      ] },
      /* ============ TỪ VỰNG – NGỮ PHÁP (bám sát giáo trình) ============ */
      grammar: { time: 15, blocks: [
        { title: "Từ vựng – Ngữ pháp (15 câu, mỗi câu gắn mã bài trong giáo trình)", instr: "Chọn đáp án đúng. Sau khi nộp bài, bấm vào mã bài để ôn lại phần lý thuyết.", kind: "mcq", items: [
          { q: "There are two ___ in the garden.", o: ["child", "childs", "children"], a: 2, u: "U03", e: "Danh từ bất quy tắc: child → children." },
          { q: "___ books over there are mine.", o: ["This", "That", "Those"], a: 2, u: "U06", e: "Xa + số nhiều → those." },
          { q: "This is my sister. ___ name is Hoa.", o: ["She", "Her", "Hers"], a: 1, u: "U08", e: "Tính từ sở hữu + danh từ: her name." },
          { q: "She ___ up at six every day.", o: ["get", "gets", "getting"], a: 1, u: "U091", e: "She + V-s (hiện tại đơn)." },
          { q: "Be quiet! The baby ___.", o: ["sleeps", "is sleeping", "slept"], a: 1, u: "U094", e: "Đang xảy ra lúc nói → hiện tại tiếp diễn." },
          { q: "We ___ a film last night.", o: ["watch", "watched", "are watching"], a: 1, u: "U092", e: "last night → quá khứ đơn." },
          { q: "I think it ___ tomorrow.", o: ["rains", "will rain", "rained"], a: 1, u: "U093", e: "Dự đoán: will + V." },
          { q: "I have ___ finished my homework.", o: ["yet", "already", "ago"], a: 1, u: "U097", e: "already đi với hiện tại hoàn thành (khẳng định)." },
          { q: "You ___ drive fast in the city. It is dangerous.", o: ["mustn't", "can", "may"], a: 0, u: "U13", e: "mustn't = cấm đoán." },
          { q: "Ha Noi is ___ than Hue.", o: ["big", "bigger", "the biggest"], a: 1, u: "U21", e: "So sánh hơn của tính từ ngắn: adj-er + than." },
          { q: "My birthday is ___ May.", o: ["in", "on", "at"], a: 0, u: "U25", e: "Tháng → in." },
          { q: "How ___ water do you drink every day?", o: ["many", "much", "few"], a: 1, u: "U26", e: "water không đếm được → how much." },
          { q: "Tom is my friend. I often play football with ___.", o: ["he", "his", "him"], a: 2, u: "U10", e: "Sau giới từ with dùng tân ngữ: him." },
          { q: "If it rains tomorrow, we ___ at home.", o: ["stay", "will stay", "stayed"], a: 1, u: "U29", e: "Câu điều kiện loại 1: If + hiện tại đơn, will + V." },
          { q: "She speaks English very ___.", o: ["good", "well", "goodly"], a: 1, u: "U11", e: "Bổ nghĩa cho động từ cần trạng từ: well." }
        ] }
      ] },
      /* ===================== VIẾT ===================== */
      writing: { time: 35, tasks: [
        { type: "sent", title: "Bài 1 · Ghép từ thành câu hoàn chỉnh (5 câu)", instr: "Dùng các từ gợi ý để viết câu hoàn chỉnh. Giữ nguyên thứ tự từ, có thể đổi dạng từ và thêm từ cần thiết.",
          items: [
            { w: "my father / work / in / a bank", ans: ["My father works in a bank."] },
            { w: "we / go / to / the cinema / last Sunday", ans: ["We went to the cinema last Sunday."] },
            { w: "there / be / some / milk / in / the fridge", ans: ["There is some milk in the fridge."] },
            { w: "she / not / like / coffee", ans: ["She does not like coffee.", "She doesn't like coffee."] },
            { w: "how much / this T-shirt / cost", ans: ["How much does this T-shirt cost?"] }
          ] },
        { type: "free", title: "Bài 2 · Viết ghi chú (ít nhất 35 từ)", min: 35,
          prompt: "You are at your friend Nam's house. You must leave a note for your mother. Say where you are going, what you will do there, and when you will come back.",
          sample: "Mum, I'm going to Nam's house to do my English homework with him. We will also play badminton in the yard. I will be home before dinner, at about six o'clock. Please don't wait for me to cook. Love, Lan." },
        { type: "free", title: "Bài 3 · Viết bưu thiếp (ít nhất 40 từ)", min: 40,
          prompt: "You are on holiday in Da Lat. Write a postcard to your friend. Tell him/her where you are, what the weather is like, what you did yesterday and what you will do tomorrow.",
          sample: "Dear Minh, Greetings from Da Lat! The weather here is cool and sometimes rainy. Yesterday I visited the flower garden and took many photos. In the evening we ate hot soup at the night market. Tomorrow we will go to the lake by bike. I wish you were here! See you soon, Hung." }
      ] },
      /* ===================== NÓI ===================== */
      speaking: { parts: [
        { title: "Phần 1 · Chào hỏi (khoảng ½ phút)", sec: 30, prompts: ["Good morning. What is your name?", "How are you today?", "Where are you from?"],
          sample: ["My name is Lan. I am fine, thank you. And you?", "I'm from Can Tho, a city in the south of Vietnam."] },
        { title: "Phần 2 · Giao tiếp xã hội (khoảng 1½ phút)", sec: 90, prompts: ["Tell me about your family. How many people are there?", "What do you like doing in your free time?", "What did you do last weekend?"],
          sample: ["There are four people in my family: my parents, my brother and me. My father is a driver and my mother is a nurse.", "In my free time I like listening to music and watching films. Last weekend I visited my grandparents and helped my grandmother cook lunch."] },
        { title: "Phần 3 · Mô tả (chuẩn bị 1 phút, nói khoảng 3 phút)", sec: 180, prep: 60, prompts: ["Describe your house or your room. Where is it? What is in it? What do you like about it?"],
          sample: ["I live in a small house in Ho Chi Minh City. It has two bedrooms, a living room and a kitchen. My room is on the second floor. There is a bed, a desk, a chair and a bookshelf in my room. I like my room because it is quiet and I can study there. There is also a big window, so my room is always bright."] },
        { title: "Phần 4 · Thảo luận (chuẩn bị 1 phút, nói khoảng 3 phút)", sec: 180, prep: 60, prompts: ["Do you think students should wear uniforms at school? Give two or three reasons.", "Follow-up: Do you like the uniform at your school? Why or why not?"],
          sample: ["I think students should wear uniforms. First, uniforms make everyone equal, so poor students and rich students look the same. Second, it saves time in the morning because you do not need to choose clothes. Also, uniforms help students feel like members of the same school. However, I think students can wear their own clothes on Fridays."] }
      ] }
    }
  ]
};

/* ---- Bổ sung Đề 1: Ngữ pháp (chia động từ, tìm lỗi sai) và Viết lại câu ---- */
(() => {
  const t = window.FUSION_EXAM.a2.tests[0];
  t.grammar.blocks.push(
    { title: "Ngữ pháp 2 · Chia động từ trong ngoặc (10 câu)", instr: "Viết dạng đúng của động từ trong ngoặc. Điền đáp án vào ô trống.", kind: "fill", items: [
      { q: "My father (work) ____ in a hospital.", ans: ["works"], u: "U091", e: "My father = he → works." },
      { q: "We (visit) ____ our grandparents last Sunday.", ans: ["visited"], u: "U092", e: "last Sunday → quá khứ đơn." },
      { q: "Look! It (rain) ____ now.", ans: ["is raining"], u: "U094", e: "Look!/now → hiện tại tiếp diễn." },
      { q: "I (not / see) ____ him since last year.", ans: ["have not seen", "haven't seen"], u: "U097", e: "since + mốc thời gian → hiện tại hoàn thành." },
      { q: "She (be) ____ at home when I called her.", ans: ["was"], u: "U092", e: "Quá khứ của to be với she: was." },
      { q: "They (play) ____ football when it started to rain.", ans: ["were playing"], u: "U095", e: "Đang làm thì bị xen ngang → quá khứ tiếp diễn." },
      { q: "I think she (pass) ____ the exam.", ans: ["will pass"], u: "U093", e: "I think + dự đoán → will + V." },
      { q: "If you (study) ____ hard, you will pass the test.", ans: ["study"], u: "U29", e: "Điều kiện loại 1: If + hiện tại đơn." },
      { q: "The windows (clean) ____ every week.", ans: ["are cleaned"], u: "U17", e: "Bị động hiện tại đơn: are + V3." },
      { q: "My sister is (tall) ____ than me.", ans: ["taller"], u: "U21", e: "So sánh hơn của tính từ ngắn: tall → taller." }
    ] },
    { title: "Ngữ pháp 3 · Tìm lỗi sai (5 câu)", instr: "Chọn phần SAI trong mỗi câu.", kind: "mcq", items: [
      { q: "She don't like coffee.", o: ["She", "don't", "like", "coffee"], a: 1, u: "U091", e: "She + doesn't." },
      { q: "We goes to school by bike.", o: ["We", "goes", "to school", "by bike"], a: 1, u: "U091", e: "We + go (không thêm es)." },
      { q: "He is more tall than his brother.", o: ["He is", "more tall", "than", "his brother"], a: 1, u: "U21", e: "Tính từ ngắn: taller." },
      { q: "There is many people in the park.", o: ["There is", "many", "people", "in the park"], a: 0, u: "U07", e: "many people (số nhiều) → There are." },
      { q: "I have lived here since five years.", o: ["have lived", "here", "since", "five years"], a: 2, u: "U097", e: "Khoảng thời gian dùng for, mốc thời gian mới dùng since." }
    ] }
  );
  t.rewrite = { time: 15, blocks: [
    { title: "Viết lại câu (10 câu)", instr: "Viết lại câu sao cho nghĩa không đổi, theo gợi ý. Chỉ điền phần còn thiếu.", kind: "fill", items: [
      { q: "I started learning English two years ago.\nI have learnt English ____.", ans: ["for two years", "for 2 years"], u: "U097", e: "started … ago → have + V3 + for + khoảng thời gian." },
      { q: "My house is smaller than yours.\nYour house is ____ my house.", ans: ["bigger than", "larger than"], u: "U21", e: "Đổi tính từ trái nghĩa và đảo chủ ngữ." },
      { q: "She is a good singer.\nShe sings ____.", ans: ["well"], u: "U11", e: "Danh từ/tính từ → trạng từ: good → well." },
      { q: "People speak English all over the world.\nEnglish ____ all over the world.", ans: ["is spoken"], u: "U17", e: "Bị động hiện tại đơn: is/are + V3." },
      { q: "Although it was cold, we went swimming.\nDespite ____, we went swimming.", ans: ["the cold weather", "the cold"], u: "U28", e: "Despite + danh từ." },
      { q: "It is wrong to forget to lock the door.\nYou ____ forget to lock the door.", ans: ["must not", "mustn't"], u: "U13", e: "mustn't = cấm đoán / không được." },
      { q: "There aren't any eggs in the fridge.\nThere are ____ eggs in the fridge.", ans: ["no"], u: "U20", e: "not any = no." },
      { q: "She is too young to drive.\nShe is not ____ to drive.", ans: ["old enough"], u: "U31", e: "too + adj = not + adj trái nghĩa + enough." },
      { q: "This is my pen.\nThis pen is ____.", ans: ["mine"], u: "U12", e: "Đại từ sở hữu của I là mine." },
      { q: "I last saw him in 2020.\nI haven't seen him ____ 2020.", ans: ["since"], u: "U097", e: "last + mốc thời gian → haven't + V3 + since." }
    ] }
  ] };
})();
