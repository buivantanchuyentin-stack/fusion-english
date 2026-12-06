/* Fusion English – Đề luyện Bậc 1 (A1)
   Bậc 1 của Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam tương đương A1 (Thông tư 01/2014/TT-BGDĐT).
   Chưa có định dạng thi quốc gia riêng cho bậc 1, nên đề này soạn theo cấu trúc rút gọn của đề bậc 2:
   Nghe 10 câu · Đọc 15 câu · Ngữ pháp 20 câu · Viết lại câu 8 câu · Viết 2 bài · Nói 3 phần.
   Nội dung bám sát các bài 1–10 của giáo trình Fusion (mỗi câu ngữ pháp gắn mã bài "u").
   Đề do Fusion English tự soạn. Speaker: N = người dẫn, A = người nói thứ nhất, B = người nói thứ hai. */
window.FUSION_EXAM = window.FUSION_EXAM || {};
window.FUSION_EXAM.a1 = {
  key: "a1", name: "Bậc 1 · A1", plays: 2, rate: 0.65,
  format: [
    "Nghe 10 câu · 2 phần: nghe câu ngắn chọn đáp án (5 câu), nghe hội thoại điền thông tin cá nhân (5 câu). Mỗi bài nghe 2 lần.",
    "Đọc 15 câu · 3 phần: đọc biển báo, điền từ vào đoạn văn ngắn, đọc hiểu đoạn văn về một ngày của bạn Lan.",
    "Ngữ pháp 20 câu: chọn đáp án (10), chia động từ (5), tìm lỗi sai (5). Viết lại câu 8 câu.",
    "Viết 2 bài: ghép từ thành câu (5 câu) và viết đoạn tự giới thiệu (≥ 25 từ). Nói 3 phần: tự giới thiệu, nói về gia đình, tả căn phòng."
  ],
  tests: [
    {
      id: "a1-1", title: "Đề luyện số 1",
      listening: { time: 15, blocks: [
        { title: "Phần 1 · Nghe câu ngắn (câu 1–5)", instr: "Nghe và chọn đáp án đúng A, B hoặc C.", kind: "mcq", items: [
          { segs: [{ s: "N", t: "Hello. I am Tom. T, O, M. Nice to meet you." }], q: "What is his name?", o: ["Tom", "Tim", "Tony"], a: 0, e: "Tên được đánh vần T-O-M." },
          { segs: [{ s: "A", t: "How much is this book?" }, { s: "B", t: "It is fifteen thousand dong." }], q: "How much is the book?", o: ["15,000 dong", "50,000 dong", "16,000 dong"], a: 0, e: "fifteen = 15 (đừng nhầm với fifty = 50)." },
          { segs: [{ s: "A", t: "What time is it?" }, { s: "B", t: "It is half past seven." }], q: "What time is it?", o: ["6.30", "7.30", "7.15"], a: 1, e: "half past seven = bảy giờ rưỡi." },
          { segs: [{ s: "N", t: "My mother is a nurse. My father is a driver. I have one brother." }], q: "What is the father's job?", o: ["A nurse", "A driver", "A teacher"], a: 1, e: "'My father is a driver'." },
          { segs: [{ s: "A", t: "Where is the cat?" }, { s: "B", t: "It is under the table." }], q: "Where is the cat?", o: ["On the table", "Under the table", "In the box"], a: 1, e: "under = bên dưới." }
        ] },
        { title: "Phần 2 · Nghe và điền thông tin (câu 6–10)", instr: "Nghe cô giáo hỏi bạn Mai. Điền MỘT TỪ hoặc MỘT SỐ vào chỗ trống.", kind: "fill",
          segs: [
            { s: "A", t: "What is your name?" }, { s: "B", t: "My name is Mai. M, A, I." },
            { s: "A", t: "How old are you?" }, { s: "B", t: "I am twelve." },
            { s: "A", t: "Where do you live?" }, { s: "B", t: "I live in Hue." },
            { s: "A", t: "What is your phone number?" }, { s: "B", t: "It is zero nine zero, one two three, four five six." },
            { s: "A", t: "What is your favourite colour?" }, { s: "B", t: "I like blue." }
          ],
          items: [
            { q: "Name: ____", ans: ["Mai"], e: "M-A-I." },
            { q: "Age: ____", ans: ["12", "twelve"], e: "'I am twelve.'" },
            { q: "City: ____", ans: ["Hue"], e: "'I live in Hue.'" },
            { q: "Phone number: ____", ans: ["090123456", "090 123 456"], e: "zero nine zero, one two three, four five six = 090 123 456." },
            { q: "Favourite colour: ____", ans: ["blue"], e: "'I like blue.'" }
          ] }
      ] },
      reading: { time: 20, blocks: [
        { title: "Phần 1 · Biển báo và thông báo (câu 1–5)", instr: "Đọc và chọn đáp án đúng A, B hoặc C.", kind: "mcq", items: [
          { q: "Sign: \"NO SWIMMING\". What does it mean?", o: ["You can swim here.", "You cannot swim here.", "The pool is open."], a: 1, e: "No + V-ing = cấm làm gì." },
          { q: "Sign: \"Shop open Monday to Friday, 8 a.m. to 5 p.m. Closed Saturday and Sunday.\" When is the shop closed?", o: ["On Friday", "On Saturday", "On Monday"], a: 1, e: "'Closed Saturday and Sunday'." },
          { q: "Sign: \"Please be quiet. Students are taking a test.\" What should you do?", o: ["Talk loudly", "Make no noise", "Take a test"], a: 1, e: "be quiet = giữ yên lặng." },
          { q: "Sign: \"Bus station – Platform 3\". Where do you go for the bus?", o: ["Platform 1", "Platform 3", "Platform 13"], a: 1, e: "Platform 3 = sân ga số 3." },
          { q: "Menu: \"Today's special: chicken and rice – 45,000 dong\". How much is chicken and rice today?", o: ["40,000 dong", "45,000 dong", "54,000 dong"], a: 1, e: "45,000 dong." }
        ] },
        { title: "Phần 2 · Điền từ (câu 6–10)", instr: "Đọc đoạn văn và chọn từ đúng cho mỗi chỗ trống.", kind: "mcq",
          text: ["My name is Ben. I (6) ___ eleven years old. I live (7) ___ a small house with my family. There (8) ___ four people in my family: my father, my mother, my sister and me. My sister (9) ___ a student. She (10) ___ football every Sunday."],
          items: [
            { q: "(6) I ___ eleven years old.", o: ["am", "is", "are"], a: 0, u: "U01", e: "I + am." },
            { q: "(7) I live ___ a small house.", o: ["in", "on", "at"], a: 0, u: "U25", e: "live in + nhà/thành phố." },
            { q: "(8) There ___ four people in my family.", o: ["is", "are", "am"], a: 1, u: "U07", e: "four people (số nhiều) → There are." },
            { q: "(9) My sister ___ a student.", o: ["am", "is", "are"], a: 1, u: "U01", e: "My sister = she → is." },
            { q: "(10) She ___ football every Sunday.", o: ["play", "plays", "playing"], a: 1, u: "U091", e: "She + V-s (thói quen)." }
          ] },
        { title: "Phần 3 · Đọc hiểu (câu 11–15)", instr: "Đọc bài và chọn đáp án đúng.", kind: "mcq",
          text: ["Lan gets up at six o'clock. She has breakfast at six thirty: bread and milk. She goes to school by bike. School starts at seven fifteen. In the afternoon she does her homework, and in the evening she watches TV with her family."],
          items: [
            { q: "What time does Lan get up?", o: ["At 6.00", "At 6.30", "At 7.15"], a: 0, e: "'gets up at six o'clock'." },
            { q: "What does she have for breakfast?", o: ["Rice and fish", "Bread and milk", "Eggs and tea"], a: 1, e: "'bread and milk'." },
            { q: "How does she go to school?", o: ["By bus", "On foot", "By bike"], a: 2, e: "'by bike'." },
            { q: "What does she do in the afternoon?", o: ["She does her homework.", "She watches TV.", "She goes to school."], a: 0, e: "'In the afternoon she does her homework'." },
            { q: "Who does she watch TV with?", o: ["Her friends", "Her family", "Her teacher"], a: 1, e: "'with her family'." }
          ] }
      ] },
      grammar: { time: 20, blocks: [
        { title: "Ngữ pháp 1 · Chọn đáp án đúng (10 câu)", instr: "Chọn đáp án đúng. Sau khi nộp bài, bấm vào mã bài để ôn lại lý thuyết.", kind: "mcq", items: [
          { q: "I ___ a student.", o: ["am", "is", "are"], a: 0, u: "U01", e: "I luôn đi với am." },
          { q: "They ___ from Hue.", o: ["is", "am", "are"], a: 2, u: "U01", e: "They → are." },
          { q: "She has ___ umbrella.", o: ["a", "an", "two"], a: 1, u: "U02", e: "umbrella bắt đầu bằng nguyên âm → an." },
          { q: "I have two ___.", o: ["cat", "cats", "cates"], a: 1, u: "U03", e: "Số nhiều thêm -s." },
          { q: "___ is your name?", o: ["What", "Where", "Who"], a: 0, u: "U04", e: "Hỏi tên dùng What." },
          { q: "___ is my pen. (đây, số ít)", o: ["This", "These", "Those"], a: 0, u: "U06", e: "Gần + số ít = this." },
          { q: "There ___ two chairs in the room.", o: ["is", "are", "am"], a: 1, u: "U07", e: "two chairs (số nhiều) → There are." },
          { q: "This is Lan's bag. It is ___ bag.", o: ["she", "her", "hers"], a: 1, u: "U08", e: "Tính từ sở hữu + danh từ: her bag." },
          { q: "He ___ to school every day.", o: ["go", "goes", "going"], a: 1, u: "U091", e: "He + V-es (go → goes)." },
          { q: "Look at Tom. I like ___.", o: ["he", "his", "him"], a: 2, u: "U10", e: "Tân ngữ của he là him." }
        ] },
        { title: "Ngữ pháp 2 · Chia động từ trong ngoặc (5 câu)", instr: "Viết dạng đúng của động từ.", kind: "fill", items: [
          { q: "She (be) ____ a teacher.", ans: ["is"], u: "U01", e: "She + is." },
          { q: "My brother (play) ____ football on Sundays.", ans: ["plays"], u: "U091", e: "My brother = he → plays." },
          { q: "Look! The children (run) ____ in the park.", ans: ["are running"], u: "U094", e: "Look! → đang xảy ra: are running." },
          { q: "I (go) ____ to the market yesterday.", ans: ["went"], u: "U092", e: "yesterday → quá khứ; go – went." },
          { q: "There (be) ____ a book on the desk.", ans: ["is"], u: "U07", e: "a book (số ít) → is." }
        ] },
        { title: "Ngữ pháp 3 · Tìm lỗi sai (5 câu)", instr: "Chọn phần SAI trong mỗi câu.", kind: "mcq", items: [
          { q: "She are a nurse.", o: ["She", "are", "a", "nurse"], a: 1, u: "U01", e: "She đi với is." },
          { q: "I have a apple.", o: ["I", "have", "a", "apple"], a: 2, u: "U02", e: "apple bắt đầu bằng nguyên âm → an apple." },
          { q: "There is three books on the table.", o: ["There is", "three books", "on", "the table"], a: 0, u: "U07", e: "three books (số nhiều) → There are." },
          { q: "He don't like fish.", o: ["He", "don't", "like", "fish"], a: 1, u: "U091", e: "He + doesn't." },
          { q: "These is my friends.", o: ["These", "is", "my", "friends"], a: 1, u: "U06", e: "These đi với are." }
        ] }
      ] },
      rewrite: { time: 15, blocks: [
        { title: "Viết lại câu (8 câu)", instr: "Viết lại câu sao cho nghĩa không đổi, theo gợi ý. Chỉ điền phần còn thiếu.", kind: "fill", items: [
          { q: "I am a student. (phủ định)\nI ____", ans: ["am not a student", "'m not a student"], u: "U01", e: "am + not." },
          { q: "She is a nurse. (câu hỏi)\n____ a nurse?", ans: ["Is she"], u: "U04", e: "Đảo to be lên trước chủ ngữ." },
          { q: "They have a dog. (phủ định)\nThey ____ a dog.", ans: ["do not have", "don't have"], u: "U091", e: "They + don't + V." },
          { q: "This is a pen. (số nhiều)\n____ pens.", ans: ["These are"], u: "U06", e: "This is → These are." },
          { q: "This is her pen.\nThis pen is ____.", ans: ["hers"], u: "U12", e: "Đại từ sở hữu của she là hers." },
          { q: "He goes to school by bus. (phủ định)\nHe ____ to school by bus.", ans: ["does not go", "doesn't go"], u: "U091", e: "He + doesn't + V nguyên mẫu." },
          { q: "There is a cat in the garden. (hai con mèo)\nThere ____ two cats in the garden.", ans: ["are"], u: "U07", e: "two cats (số nhiều) → are." },
          { q: "I have twenty pencils. (hỏi số lượng)\nHow many ____ do you have?", ans: ["pencils"], u: "U26", e: "How many + danh từ đếm được số nhiều." }
        ] }
      ] },
      writing: { time: 20, tasks: [
        { type: "sent", title: "Bài 1 · Ghép từ thành câu (5 câu)", instr: "Dùng các từ gợi ý để viết câu hoàn chỉnh. Giữ nguyên thứ tự từ, có thể đổi dạng từ.",
          items: [
            { w: "I / be / ten / years old", ans: ["I am ten years old.", "I am 10 years old.", "I'm ten years old."] },
            { w: "she / live / in / Ho Chi Minh City", ans: ["She lives in Ho Chi Minh City."] },
            { w: "my sister / have / two / cats", ans: ["My sister has two cats."] },
            { w: "there / be / a table / in / the room", ans: ["There is a table in the room."] },
            { w: "what / your / name", ans: ["What is your name?", "What's your name?"] }
          ] },
        { type: "free", title: "Bài 2 · Viết đoạn tự giới thiệu (ít nhất 25 từ)", min: 25,
          prompt: "Write about yourself. Say your name, your age, where you live, who is in your family and one thing you like.",
          sample: "Hello! My name is Hoa. I am eleven years old. I live in Da Nang with my family. There are four people in my family: my father, my mother, my brother and me. I like music and I play the piano every day." }
      ] },
      speaking: { parts: [
        { title: "Phần 1 · Tự giới thiệu", sec: 60, prompts: ["What is your name?", "How old are you?", "Where do you live?"],
          sample: ["My name is Hoa. I am eleven years old. I live in Da Nang."] },
        { title: "Phần 2 · Nói về gia đình", sec: 90, prompts: ["Who is in your family?", "What does your father (or mother) do?", "Do you have brothers or sisters?"],
          sample: ["There are four people in my family: my father, my mother, my brother and me. My father is a driver. My mother is a teacher. I have one brother."] },
        { title: "Phần 3 · Tả căn phòng (chuẩn bị 30 giây)", sec: 90, prep: 30, prompts: ["Describe your room. What is in it?"],
          sample: ["This is my room. It is small. There is a bed, a desk and a chair. There are many books on the desk. I like my room."] }
      ] }
    }
  ]
};

/* ======================= Đề A1 số 2–3 ======================= */
(() => {
  const { M, F, G, ML, W } = window.EX;
  const L1 = "Nghe và chọn đáp án đúng A, B hoặc C.", L2 = "Nghe và điền MỘT TỪ hoặc MỘT SỐ vào chỗ trống.";
  const R1 = "Đọc và chọn đáp án đúng A, B hoặc C.", R2 = "Đọc đoạn văn và chọn từ đúng cho mỗi chỗ trống.", R3 = "Đọc bài và chọn đáp án đúng.";
  const GI = "Chọn đáp án đúng. Sau khi nộp bài, bấm vào mã bài để ôn lại lý thuyết.";
  const mk = (id, title, d) => ({
    id, title,
    listening: { time: 15, blocks: [
      { title: "Phần 1 · Nghe câu ngắn (câu 1–5)", instr: L1, kind: "mcq", items: d.l1 },
      { title: "Phần 2 · Nghe và điền thông tin (câu 6–10)", instr: d.l2i || L2, kind: "fill", segs: G(d.l2g), items: d.l2 }
    ] },
    reading: { time: 20, blocks: [
      { title: "Phần 1 · Biển báo và thông báo (câu 1–5)", instr: R1, kind: "mcq", items: d.r1 },
      { title: "Phần 2 · Điền từ (câu 6–10)", instr: R2, kind: "mcq", text: [d.r2t], items: d.r2 },
      { title: "Phần 3 · Đọc hiểu (câu 11–15)", instr: R3, kind: "mcq", text: [d.r3t], items: d.r3 }
    ] },
    grammar: { time: 20, blocks: [
      { title: "Ngữ pháp 1 · Chọn đáp án đúng (10 câu)", instr: GI, kind: "mcq", items: d.g1 },
      { title: "Ngữ pháp 2 · Chia động từ trong ngoặc (5 câu)", instr: "Viết dạng đúng của động từ.", kind: "fill", items: d.g2 },
      { title: "Ngữ pháp 3 · Tìm lỗi sai (5 câu)", instr: "Chọn phần SAI trong mỗi câu.", kind: "mcq", items: d.g3 }
    ] },
    rewrite: { time: 15, blocks: [{ title: "Viết lại câu (8 câu)", instr: "Viết lại câu sao cho nghĩa không đổi, theo gợi ý. Chỉ điền phần còn thiếu.", kind: "fill", items: d.rw }] },
    writing: { time: 20, tasks: [
      { type: "sent", title: "Bài 1 · Ghép từ thành câu (5 câu)", instr: "Dùng các từ gợi ý để viết câu hoàn chỉnh. Giữ nguyên thứ tự từ, có thể đổi dạng từ.", items: d.w1 },
      { type: "free", title: "Bài 2 · Viết đoạn văn ngắn (ít nhất 25 từ)", min: 25, prompt: d.w2p, sample: d.w2s }
    ] },
    speaking: { parts: d.sp }
  });
  const T = window.FUSION_EXAM.a1.tests;
  window.EX.mkA1 = mk;

  /* ---------- Đề 2: Đồ ăn và mua sắm ---------- */
  T.push(mk("a1-2", "Đề luyện số 2", {
    l1: [
      ML("A:What would you like?|B:A glass of orange juice, please.", "What does she want to drink?", "Orange juice|Milk|Water", 0, "'orange juice' = nước cam."),
      ML("A:How many eggs do you want?|B:Six, please.", "How many eggs does she want?", "Four|Six|Sixteen", 1, "six = 6 (sixteen = 16)."),
      ML("A:Is there any milk in the fridge?|B:No, there isn't. But there are some eggs.", "What is in the fridge?", "Milk|Some eggs|Nothing", 1, "'there are some eggs'."),
      ML("N:The shop opens at eight o'clock in the morning and closes at nine o'clock in the evening.", "When does the shop close?", "At 8 a.m.|At 9 p.m.|At 9 a.m.", 1, "closes at nine in the evening = 9 p.m."),
      ML("A:Can I try this T-shirt?|B:Of course. The changing room is over there.", "Where is the changing room?", "Over there|Upstairs|Outside", 0, "'over there' = ở đằng kia.")
    ],
    l2g: "A:Good morning. Can I help you?|B:Yes. I want some apples, please.|A:How many?|B:Five, please.|A:Anything else?|B:Yes. A bottle of water.|A:That is twenty-five thousand dong.|B:Here you are. Thirty thousand.|A:Your change is five thousand dong.",
    l2i: "Nghe cuộc trò chuyện ở cửa hàng. Điền MỘT TỪ hoặc MỘT SỐ.",
    l2: [F("Fruit: ____", "apples|apple", "'some apples'."), F("Number: ____ apples", "5|five", "'Five, please.'"), F("Drink: a bottle of ____", "water", "'A bottle of water.'"), F("Total: ____ dong", "25,000|25000|twenty five thousand", "twenty-five thousand = 25.000."), F("Change: ____ dong", "5,000|5000|five thousand", "'Your change is five thousand dong.'")],
    r1: [
      M("Sign: \"Keep off the grass.\" What does it mean?", "Do not walk on the grass.|Please sit on the grass.|The grass is for sale.", 0, "keep off = tránh xa, không đi lên."),
      M("Notice: \"Fruit sale: 3 mangoes for 20,000 dong.\" How many mangoes can you buy for 20,000 dong?", "Three|Two|Twenty", 0, "3 mangoes for 20,000."),
      M("Sign: \"EXIT\". What does it show?", "The way in|The way out|The toilet", 1, "exit = lối ra."),
      M("Message: \"Mum, I am at Lan's house. Back at 6.\" When will the writer come home?", "At 6|At Lan's house|Tomorrow", 0, "Back at 6 = về lúc 6 giờ."),
      M("Menu: \"Noodle soup 30,000 dong. Fried rice 35,000 dong.\" Which is cheaper?", "Fried rice|Noodle soup|They are the same", 1, "30.000 < 35.000.")
    ],
    r2t: "Hoa goes to the market with her mother. They (6) ___ some vegetables and fish. The vegetables (7) ___ cheap today. Hoa wants (8) ___ orange, but her mother says, \"No, we have (9) ___ oranges at home.\" Then they (10) ___ home by bike.",
    r2: [M("(6) They ___ some vegetables and fish.", "buy|buys|buying", 0, "They + V nguyên mẫu.", "U091"), M("(7) The vegetables ___ cheap today.", "are|is|am", 0, "vegetables (số nhiều) → are.", "U01"), M("(8) Hoa wants ___ orange.", "an|a|two", 0, "orange bắt đầu bằng nguyên âm → an.", "U02"), M("(9) We have ___ oranges at home.", "some|an|a", 0, "some + danh từ số nhiều.", "U26"), M("(10) They ___ home by bike.", "go|goes|going", 0, "They + go.", "U091")],
    r3t: "Mr Nam has a small shop near the school. It opens at seven in the morning. Students come to buy pens, notebooks and snacks. His shop is busy at lunch time. At night, he closes the shop at nine and goes home by motorbike. On Sundays the shop is closed, and he plays football with his friends.",
    r3: [M("Where is Mr Nam's shop?", "Near the school|Near the market|Near the park", 0, "'near the school'."), M("What do students buy there?", "Pens, notebooks and snacks|Shoes and bags|Fruit and fish", 0, "Dòng 3."), M("When is the shop busy?", "At lunch time|In the morning|At night", 0, "'busy at lunch time'."), M("How does Mr Nam go home?", "By motorbike|By bike|On foot", 0, "'by motorbike'."), M("What does he do on Sundays?", "He plays football.|He opens the shop.|He goes to school.", 0, "'plays football with his friends'.")],
    g1: [M("She ___ some milk.", "has|have|having", 0, "She + has.", "U091"), M("I ___ not hungry.", "am|is|are", 0, "I + am.", "U01"), M("Is there ___ egg in the box?", "an|a|some", 0, "egg bắt đầu bằng nguyên âm.", "U02"), M("How ___ are these shoes?", "much|many|old", 0, "Hỏi giá: How much.", "U26"), M("Those ___ my books.", "are|is|am", 0, "Those (số nhiều) → are.", "U06"), M("There ___ a lot of fruit in the basket.", "is|are|am", 0, "fruit không đếm được → is.", "U07"), M("What time ___ you get up?", "do|does|are", 0, "Câu hỏi hiện tại đơn: do you.", "U091"), M("He doesn't ___ coffee.", "drink|drinks|drinking", 0, "doesn't + V nguyên mẫu.", "U091"), M("These are ___ shoes. (của họ)", "their|they|them", 0, "Tính từ sở hữu: their.", "U08"), M("I want ___ glass of water.", "a|an|two", 0, "glass bắt đầu bằng phụ âm → a.", "U02")],
    g2: [F("My mother (cook) ____ dinner every day.", "cooks", "My mother = she → cooks.", "U091"), F("We (not / like) ____ fish.", "do not like|don't like", "We + don't + V.", "U091"), F("She (have) ____ a new bag.", "has", "She + has.", "U091"), F("There (be) ____ three eggs on the table.", "are", "three eggs → are.", "U07"), F("I (buy) ____ some bread yesterday.", "bought", "yesterday → quá khứ; buy – bought.", "U092")],
    g3: [M("Tom and Ben is my friends.", "Tom and Ben|is|my|friends", 1, "Tom and Ben (số nhiều) → are.", "U01"), M("There are a cat on the sofa.", "There are|a cat|on|the sofa", 0, "a cat (số ít) → There is.", "U07"), M("She likes a bananas.", "She|likes|a|bananas", 2, "bananas số nhiều, không dùng a.", "U02"), M("I don't has a car.", "I|don't|has|a car", 2, "don't + V nguyên mẫu: have.", "U091"), M("This are my shoes.", "This|are|my|shoes", 1, "This + is; số nhiều dùng These are.", "U06")],
    rw: [F("She is a doctor. (phủ định)\nShe ____", "is not a doctor|isn't a doctor", "is + not.", "U01"), F("You like tea. (câu hỏi)\n____ tea?", "Do you like", "Câu hỏi hiện tại đơn: Do + S + V.", "U091"), F("I have two brothers. (hỏi số lượng)\nHow many brothers ____?", "do you have", "How many + N + do you have?", "U26"), F("These are books. (số ít)\nThis is a ____.", "book", "These are → This is a.", "U06"), F("The bag is mine.\nThis is ____ bag.", "my", "mine = my + danh từ.", "U08"), F("There are two apples. (phủ định)\nThere ____ any apples.", "are not|aren't", "not any.", "U07"), F("He plays football. (quá khứ)\nHe ____ football yesterday.", "played", "yesterday → V-ed.", "U092"), F("I eat rice. (đang xảy ra)\nI ____ rice now.", "am eating", "now → hiện tại tiếp diễn.", "U094")],
    w1: [W("I / want / some / apples", "I want some apples."), W("how much / be / this bag", "How much is this bag?"), W("she / buy / a new shirt / yesterday", "She bought a new shirt yesterday."), W("there / not / be / any milk / in / the fridge", "There isn't any milk in the fridge.|There is not any milk in the fridge."), W("my mother / cook / dinner / every day", "My mother cooks dinner every day.")],
    w2p: "Write about your favourite food. Say what it is, where you eat it, who you eat it with and why you like it.",
    w2s: "My favourite food is fried rice. I often eat it at home with my family. My mother cooks it very well. It is hot and delicious. I like it because it has eggs, vegetables and meat.",
    sp: [
      { title: "Phần 1 · Hỏi đáp ngắn", sec: 60, prompts: ["What is your favourite food?", "Do you like fruit?", "What do you have for breakfast?"], sample: ["My favourite food is fried rice. Yes, I like fruit, especially mangoes. I have bread and milk for breakfast."] },
      { title: "Phần 2 · Mua sắm", sec: 90, prompts: ["Do you go shopping? Who do you go with?", "What do you buy at the market?"], sample: ["Yes, I go shopping on Sundays with my mother. We buy vegetables, fish and fruit at the market."] },
      { title: "Phần 3 · Tả một cửa hàng (chuẩn bị 30 giây)", sec: 90, prep: 30, prompts: ["Describe a shop or a market near your house."], sample: ["There is a small market near my house. It opens at five in the morning. People sell vegetables, fruit and fish there. It is busy and noisy, but I like it."] }
    ]
  }));

  /* ---------- Đề 3: Trường học và một ngày của em ---------- */
  T.push(mk("a1-3", "Đề luyện số 3", {
    l1: [
      ML("A:What is your favourite subject?|B:I like English.", "What subject does she like?", "English|Maths|History", 0, "'I like English'."),
      ML("A:What time does school start?|B:It starts at seven fifteen.", "What time does school start?", "7.15|7.50|6.15", 0, "seven fifteen = 7.15."),
      ML("A:Do you walk to school?|B:No, I go by bus.", "How does she go to school?", "On foot|By bus|By bike", 1, "'I go by bus'."),
      ML("N:Today is Monday. We have Maths at eight, English at nine and Music at ten.", "What lesson is at nine?", "Maths|English|Music", 1, "English at nine."),
      ML("A:Where is my pen?|B:It is in your bag.", "Where is the pen?", "On the desk|In the bag|Under the chair", 1, "in your bag = trong cặp.")
    ],
    l2g: "A:What time do you get up, Nam?|B:I get up at six.|A:What do you have for breakfast?|B:I have noodles.|A:How do you go to school?|B:I go by bike.|A:What do you do after school?|B:I play football with my friends.|A:And what time do you go to bed?|B:At ten o'clock.",
    l2i: "Nghe cô giáo hỏi bạn Nam. Điền MỘT TỪ hoặc MỘT SỐ.",
    l2: [F("Get up at ____", "6|six|6 oclock|six oclock", "'I get up at six.'"), F("Breakfast: ____", "noodles|noodle", "'I have noodles.'"), F("Go to school by ____", "bike", "'I go by bike.'"), F("After school: play ____", "football", "'I play football'."), F("Go to bed at ____", "10|ten|10 oclock|ten oclock", "'At ten o'clock.'")],
    r1: [
      M("Sign: \"School gate closes at 7.30 a.m.\" What time does the gate close?", "7.30|7.00|8.30", 0, "7.30 a.m."),
      M("Notice: \"Library: no food and no drink.\" What can't you do in the library?", "Eat and drink|Read books|Borrow books", 0, "no food, no drink."),
      M("Note: \"Please bring your notebook and a pen tomorrow.\" What should you bring?", "A notebook and a pen|A dictionary|Your lunch", 0, "bring = mang theo."),
      M("Sign: \"Wait here for the bus.\" What does it mean?", "Stand here when you want the bus.|The bus is here.|Do not wait here.", 0, "wait = chờ."),
      M("Timetable: \"Friday: Maths 8.00, Art 9.00, PE 10.00.\" What is the lesson at ten on Friday?", "PE|Art|Maths", 0, "PE 10.00.")
    ],
    r2t: "Minh is a student. He (6) ___ in grade 6. His school (7) ___ near his house, so he goes there (8) ___ foot. There (9) ___ forty students in his class. He (10) ___ English very much.",
    r2: [M("(6) He ___ in grade 6.", "is|are|am", 0, "He + is.", "U01"), M("(7) His school ___ near his house.", "is|are|be", 0, "school (số ít) → is.", "U01"), M("(8) He goes there ___ foot.", "on|by|in", 0, "on foot = đi bộ.", "U25"), M("(9) There ___ forty students in his class.", "are|is|am", 0, "forty students → are.", "U07"), M("(10) He ___ English very much.", "likes|like|liking", 0, "He + V-s.", "U091")],
    r3t: "My school day starts at seven o'clock. First, we have Maths and Literature. At nine thirty, there is a break. We play games in the yard and eat snacks. After the break, we have English and Science. School finishes at eleven thirty. In the afternoon, I do my homework and help my mother in the kitchen.",
    r3: [M("What time does school start?", "At 7.00|At 9.30|At 11.30", 0, "'starts at seven'."), M("What are the first lessons?", "Maths and Literature|English and Science|Music and Art", 0, "'First, we have Maths and Literature'."), M("When is the break?", "At 9.30|At 7.00|At 11.30", 0, "'At nine thirty, there is a break'."), M("What time does school finish?", "At 11.30|At 9.30|At 12.30", 0, "'finishes at eleven thirty'."), M("What does she do in the afternoon?", "She does homework and helps her mother.|She goes to school.|She plays games in the yard.", 0, "Câu cuối.")],
    g1: [M("My brother ___ to school by bus.", "goes|go|going", 0, "My brother = he → goes.", "U091"), M("___ you like Maths?", "Do|Does|Are", 0, "Câu hỏi với you: Do.", "U091"), M("She ___ breakfast at six thirty.", "has|have|having", 0, "She + has.", "U091"), M("We have English ___ Monday.", "on|in|at", 0, "Thứ trong tuần → on.", "U25"), M("There ___ thirty students in my class.", "are|is|am", 0, "thirty students → are.", "U07"), M("This is Nam. ___ is my friend.", "He|His|Him", 0, "Chủ ngữ: He.", "U01"), M("I like Lan. I often play with ___.", "her|she|hers", 0, "Tân ngữ: her.", "U10"), M("Where ___ your school?", "is|are|do", 0, "school (số ít) → is.", "U04"), M("What ___ is it? – It's eight o'clock.", "time|clock|hour", 0, "What time is it?", "U04"), M("Open ___ book, please. (sách của các em)", "your|you|yours", 0, "Tính từ sở hữu: your.", "U08")],
    g2: [F("He (study) ____ English every night.", "studies", "study → studies.", "U091"), F("They (go) ____ to school at seven.", "go", "They + go.", "U091"), F("She (not / like) ____ homework.", "does not like|doesn't like", "She + doesn't + V.", "U091"), F("The students (play) ____ in the yard now.", "are playing", "now → hiện tại tiếp diễn.", "U094"), F("I (be) ____ late yesterday.", "was", "yesterday → quá khứ; I was.", "U092")],
    g3: [M("He go to school at seven.", "He|go|to school|at seven", 1, "He + goes.", "U091"), M("We has English today.", "We|has|English|today", 1, "We + have.", "U091"), M("There is five boys in the room.", "There is|five boys|in|the room", 0, "five boys → There are.", "U07"), M("She is my teacher. I like she.", "She is|my teacher|I like|she", 3, "Tân ngữ: her.", "U10"), M("What time you get up?", "What time|you|get|up", 1, "Thiếu trợ động từ: do you.", "U04")],
    rw: [F("I get up at six. (She)\nShe ____ at six.", "gets up", "She + V-s.", "U091"), F("They are students. (phủ định)\nThey ____ students.", "are not|aren't", "are + not.", "U01"), F("She goes to school. (câu hỏi)\n____ she go to school?", "Does", "Does + S + V.", "U091"), F("This is my bag. (số nhiều)\n____ my bags.", "These are", "This is → These are.", "U06"), F("He has a bike. (phủ định)\nHe ____ a bike.", "does not have|doesn't have", "He + doesn't + V.", "U091"), F("The pen is on the desk. (hỏi nơi chốn)\nWhere ____ the pen?", "is", "Where + is.", "U04"), F("I watch TV every night. (quá khứ)\nI ____ TV last night.", "watched", "last night → V-ed.", "U092"), F("There is one chair. (hai cái ghế)\nThere ____ two chairs.", "are", "two chairs → are.", "U07")],
    w1: [W("he / get up / at / six o'clock", "He gets up at six o'clock."), W("we / have / English / on / Monday", "We have English on Monday."), W("my school / be / near / my house", "My school is near my house."), W("there / be / forty students / in / my class", "There are forty students in my class."), W("what time / you / go / to school", "What time do you go to school?")],
    w2p: "Write about your school day. Say what time you get up, how you go to school and what your favourite subject is.",
    w2s: "I get up at six o'clock every day. I have breakfast and then I go to school by bike. School starts at seven. My favourite subject is English because my teacher is kind and the lessons are fun.",
    sp: [
      { title: "Phần 1 · Hỏi đáp ngắn", sec: 60, prompts: ["What is the name of your school?", "What class are you in?", "Do you like your school?"], sample: ["My school is Nguyen Du School. I am in class 6A. Yes, I like my school very much."] },
      { title: "Phần 2 · Thói quen mỗi ngày", sec: 90, prompts: ["What time do you get up?", "How do you go to school?", "What do you do after school?"], sample: ["I get up at six o'clock. I go to school by bike. After school, I do my homework and play football."] },
      { title: "Phần 3 · Tả lớp học (chuẩn bị 30 giây)", sec: 90, prep: 30, prompts: ["Describe your classroom."], sample: ["My classroom is big. There are forty desks and chairs. There is a board and a clock on the wall. I like my classroom."] }
    ]
  }));
})();

/* ======================= Đề A1 số 4–5 ======================= */
(() => {
  const { M, F, G, ML, W } = window.EX;
  const mk = window.EX.mkA1, T = window.FUSION_EXAM.a1.tests;

  /* ---------- Đề 4: Nhà cửa, gia đình, thú cưng ---------- */
  T.push(mk("a1-4", "Đề luyện số 4", {
    l1: [
      ML("A:Where is your bedroom?|B:It is upstairs, next to the bathroom.", "Where is her bedroom?", "Downstairs|Upstairs|In the garden", 1, "'upstairs' = trên lầu."),
      ML("A:How many people are there in your family?|B:Five. My parents, my sister, my brother and me.", "How many people are in her family?", "Four|Five|Six", 1, "Five."),
      ML("A:Do you have any pets?|B:Yes, I have a dog. Its name is Lucky.", "What pet does she have?", "A cat|A dog|A bird", 1, "'a dog'."),
      ML("N:My grandfather is seventy years old. He lives with us in a small house in the countryside.", "Where does the grandfather live?", "In the city|In the countryside|In a big flat", 1, "'in the countryside'."),
      ML("A:Is there a table in the kitchen?|B:Yes, there is. And there are four chairs.", "How many chairs are there?", "Two|Four|Five", 1, "four chairs.")
    ],
    l2g: "A:Tell me about your house, Mai.|B:My house is small but nice. It has two bedrooms, a living room and a kitchen.|A:Is there a garden?|B:Yes. There is a small garden in front of the house.|A:Who lives with you?|B:My parents and my grandmother.|A:Do you have a pet?|B:Yes. I have a cat. It is white and very lazy.|A:How old is your grandmother?|B:She is sixty-eight.",
    l2i: "Nghe Mai nói về nhà của mình. Điền MỘT TỪ hoặc MỘT SỐ.",
    l2: [F("Number of bedrooms: ____", "2|two", "'two bedrooms'."), F("The garden is in ____ of the house.", "front", "'in front of the house'."), F("Mai lives with her parents and her ____", "grandmother", "'my parents and my grandmother'."), F("Pet: a ____", "cat", "'I have a cat'."), F("Grandmother's age: ____", "68|sixty-eight|sixty eight", "sixty-eight = 68.")],
    r1: [
      M("Sign: \"Beware of the dog.\" What does it mean?", "The dog may bite.|The dog is for sale.|You can feed the dog.", 0, "beware = coi chừng."),
      M("Ad: \"Flat for rent. 2 bedrooms. Near the park.\" What is for rent?", "A flat|A house with a garden|A shop", 0, "flat = căn hộ."),
      M("Note: \"Please turn off the lights when you leave.\" What should you do?", "Switch off the lights|Turn on the lights|Close the door", 0, "turn off = tắt."),
      M("Sign: \"Please take off your shoes.\" Where might you see this?", "At the door of a house|In a shop|On a bus", 0, "take off = cởi ra."),
      M("Message: \"Dad, I'm at Grandma's. Dinner is in the fridge.\" Where is the dinner?", "In the fridge|At Grandma's|On the table", 0, "in the fridge.")
    ],
    r2t: "This is my family. There (6) ___ four people in my family: my father, my mother, my sister and me. We (7) ___ in a flat in Hanoi. My sister (8) ___ twelve years old. She (9) ___ a cat. The cat sleeps (10) ___ her bed.",
    r2: [M("(6) There ___ four people in my family.", "are|is|am", 0, "four people → are.", "U07"), M("(7) We ___ in a flat in Hanoi.", "live|lives|living", 0, "We + live.", "U091"), M("(8) My sister ___ twelve years old.", "is|are|has", 0, "tuổi dùng be: is.", "U01"), M("(9) She ___ a cat.", "has|have|is", 0, "She + has.", "U091"), M("(10) The cat sleeps ___ her bed.", "on|at|to", 0, "on her bed.", "U25")],
    r3t: "Tom lives in a big house with his parents and his two brothers. The house has a large garden with many flowers. Tom has a dog named Max. Every morning Tom walks Max in the park. In the evening, the family has dinner together in the kitchen. After dinner, Tom's father reads the newspaper and his mother watches TV. Tom likes his house because it is warm and quiet.",
    r3: [M("Who does Tom live with?", "His parents and two brothers|His grandparents|His friends", 0, "Dòng 1."), M("What is in the garden?", "Many flowers|A swimming pool|A tree house", 0, "'many flowers'."), M("What is the dog's name?", "Max|Tom|Lucky", 0, "'named Max'."), M("Where does the family have dinner?", "In the kitchen|In the garden|In the living room", 0, "'in the kitchen'."), M("What does Tom's father do after dinner?", "He reads the newspaper.|He watches TV.|He walks the dog.", 0, "Cha đọc báo; mẹ xem TV.")],
    g1: [M("There ___ a sofa in the living room.", "is|are|am", 0, "a sofa → is.", "U07"), M("My parents ___ in the garden now.", "are|is|am", 0, "parents → are.", "U01"), M("The cat is ___ the table. (dưới)", "under|on|in", 0, "under = dưới.", "U25"), M("___ is your father? – He is forty.", "How old|How many|How much", 0, "Hỏi tuổi: How old.", "U04"), M("This is my sister. ___ name is Lan.", "Her|She|Hers", 0, "Tính từ sở hữu: Her.", "U08"), M("I ___ two brothers.", "have|has|am", 0, "I + have.", "U091"), M("Are there ___ chairs in the room?", "any|an|a", 0, "Câu hỏi + số nhiều: any.", "U07"), M("Our house ___ a big garden.", "has|have|is", 0, "Our house = it → has.", "U091"), M("He lives ___ Hue.", "in|on|at", 0, "in + thành phố.", "U25"), M("My grandmother ___ cooking.", "likes|like|liking", 0, "grandmother = she → likes.", "U091")],
    g2: [F("My father (work) ____ in a bank.", "works", "My father = he → works.", "U091"), F("There (be) ____ a lot of books on the shelf.", "are", "a lot of books → are.", "U07"), F("We (not / have) ____ a dog.", "do not have|don't have", "We + don't + V.", "U091"), F("The cat (sleep) ____ on the sofa now.", "is sleeping", "now → hiện tại tiếp diễn.", "U094"), F("I (visit) ____ my grandparents last Sunday.", "visited", "last Sunday → V-ed.", "U092")],
    g3: [M("My mother have a new bag.", "My mother|have|a new|bag", 1, "My mother + has.", "U091"), M("There is two beds in my room.", "There is|two beds|in|my room", 0, "two beds → There are.", "U07"), M("He is live in a small house.", "He|is|live|in a small house", 1, "Không dùng is + live: He lives.", "U091"), M("This is I sister.", "This|is|I|sister", 2, "Tính từ sở hữu: my.", "U08"), M("The dog is in front the house.", "The dog|is|in front|the house", 2, "in front of the house.", "U25")],
    rw: [F("There is a cat in the room. (hỏi)\n____ a cat in the room?", "Is there", "Is there + N?", "U07"), F("I have a big family. (phủ định)\nI ____ a big family.", "do not have|don't have", "don't + have.", "U091"), F("My father is forty. (hỏi tuổi)\nHow ____ is your father?", "old", "How old.", "U04"), F("This is my house. (số nhiều)\nThese ____ my houses.", "are", "These are.", "U06"), F("She has two dogs. (phủ định)\nShe ____ two dogs.", "does not have|doesn't have", "doesn't + have.", "U091"), F("The book is on the desk. (hỏi nơi chốn)\nWhere ____ the book?", "is", "Where is.", "U04"), F("We live in a flat. (quá khứ)\nWe ____ in a flat last year.", "lived", "last year → V-ed.", "U092"), F("The cat sleeps. (đang)\nThe cat ____ now.", "is sleeping", "now → hiện tại tiếp diễn.", "U094")],
    w1: [W("there / be / two bedrooms / in / my house", "There are two bedrooms in my house."), W("my father / work / in / a hospital", "My father works in a hospital."), W("I / have / a dog / and / a cat", "I have a dog and a cat."), W("how many / people / be / there / in your family", "How many people are there in your family?"), W("my grandmother / live / with / us", "My grandmother lives with us.")],
    w2p: "Write about your family or your house. Say who is in your family, where you live and what you like about your home.",
    w2s: "There are four people in my family: my parents, my brother and me. We live in a small house in Da Nang. It has three rooms and a little garden. I like my house because it is clean and my family is always there.",
    sp: [
      { title: "Phần 1 · Hỏi đáp ngắn", sec: 60, prompts: ["How many people are there in your family?", "Where do you live?", "Do you have any pets?"], sample: ["There are four people in my family. I live in Hanoi. Yes, I have a cat."] },
      { title: "Phần 2 · Nhà của bạn", sec: 90, prompts: ["Is your house big or small?", "How many rooms are there?", "What is your favourite room?"], sample: ["My house is small. There are four rooms. My favourite room is my bedroom because it is quiet."] },
      { title: "Phần 3 · Tả một thành viên gia đình (chuẩn bị 30 giây)", sec: 90, prep: 30, prompts: ["Describe a member of your family."], sample: ["My mother is forty years old. She is a teacher. She has long black hair. She is kind and funny. I love her very much."] }
    ]
  }));

  /* ---------- Đề 5: Sở thích, thời tiết, cơ thể ---------- */
  T.push(mk("a1-5", "Đề luyện số 5", {
    l1: [
      ML("A:What do you do in your free time?|B:I like swimming.", "What does she like doing?", "Swimming|Reading|Cooking", 0, "'I like swimming'."),
      ML("A:What is the weather like today?|B:It's rainy and cold.", "What is the weather like?", "Sunny and hot|Rainy and cold|Windy and warm", 1, "rainy and cold."),
      ML("A:What's the matter?|B:I have a headache.", "What is the matter with him?", "A headache|A toothache|A cold", 0, "headache = đau đầu."),
      ML("N:Every Saturday, Peter plays football with his friends at four o'clock.", "When does Peter play football?", "On Saturdays|On Sundays|Every day", 0, "Every Saturday."),
      ML("A:Can you play the guitar?|B:No, I can't. But I can sing.", "What can she do?", "Play the guitar|Sing|Dance", 1, "'I can sing'.")
    ],
    l2g: "A:Hi, Ben. What do you like doing at the weekend?|B:I like playing badminton and listening to music.|A:Where do you play badminton?|B:In the park near my house.|A:How is the weather there in summer?|B:It is hot and sunny.|A:What about winter?|B:It is cold, but it does not snow.|A:Can you swim?|B:Yes, I can. I swim every Sunday.",
    l2i: "Nghe cuộc trò chuyện giữa hai bạn. Điền MỘT TỪ.",
    l2: [F("Ben likes playing ____ and listening to music.", "badminton", "'playing badminton'."), F("He plays in the ____ near his house.", "park", "'in the park'."), F("Summer weather: hot and ____", "sunny", "'hot and sunny'."), F("Winter: ____ but it does not snow.", "cold", "'It is cold'."), F("He swims every ____", "sunday|sundays", "'every Sunday'.")],
    r1: [
      M("Sign: \"No swimming.\" What does it mean?", "You must not swim here.|You can swim here.|The pool is open.", 0, "No swimming = cấm bơi."),
      M("Weather report: \"Tomorrow: sunny, 32°C.\" What will the weather be like?", "Hot and sunny|Cold and rainy|Cool and windy", 0, "32°C là nóng."),
      M("Poster: \"Football match, Saturday, 3 p.m., School yard.\" When is the match?", "Saturday afternoon|Sunday morning|Saturday night", 0, "3 p.m. = chiều."),
      M("Note: \"Take medicine twice a day.\" How often?", "Two times a day|Once a day|Three times a day", 0, "twice = hai lần."),
      M("Sign: \"Please be quiet.\" What should you do?", "Not make noise|Sing loudly|Run fast", 0, "quiet = yên lặng.")
    ],
    r2t: "My name is Hung. I (6) ___ playing football very much. I play (7) ___ my friends every Sunday morning. When it (8) ___ rainy, we stay at home and (9) ___ video games. My mother says I (10) ___ play outside every day because it is good for my health.",
    r2: [M("(6) I ___ playing football very much.", "like|likes|liking", 0, "I + like.", "U091"), M("(7) I play ___ my friends.", "with|at|in", 0, "play with.", "U25"), M("(8) When it ___ rainy, we stay at home.", "is|are|am", 0, "it → is.", "U01"), M("(9) We ___ video games.", "play|plays|playing", 0, "We + play.", "U091"), M("(10) I ___ play outside every day.", "should|shoulds|am", 0, "should + V.", "U12")],
    r3t: "Linda loves sports. She plays tennis on Tuesdays and Thursdays and goes swimming on Saturdays. In winter, she cannot swim outside because it is too cold, so she swims in an indoor pool. Last week she had a bad cold and stayed in bed for three days. Her doctor told her to drink warm water and rest. Now she feels much better and wants to play tennis again.",
    r3: [M("When does Linda play tennis?", "On Tuesdays and Thursdays|On Saturdays|Every day", 0, "Câu 2."), M("Why does she swim in an indoor pool in winter?", "It is too cold outside.|She likes it.|The outdoor pool is closed.", 0, "'too cold'."), M("What was wrong with Linda last week?", "She had a bad cold.|She broke her leg.|She had a toothache.", 0, "'a bad cold'."), M("What did the doctor tell her to do?", "Drink warm water and rest|Play tennis|Go swimming", 0, "Lời dặn bác sĩ."), M("How does she feel now?", "Much better|Very ill|Tired", 0, "'much better'.")],
    g1: [M("I can ___ the guitar.", "play|plays|playing", 0, "can + V.", "U12"), M("It ___ sunny today.", "is|are|am", 0, "It + is.", "U01"), M("She is good ___ swimming.", "at|in|on", 0, "good at.", "U25"), M("What ___ you like doing?", "do|does|are", 0, "What do you...", "U091"), M("He ___ a headache.", "has|have|is", 0, "He + has.", "U091"), M("It is cold. You ___ wear a coat.", "should|shouldn't|can't", 0, "should = nên.", "U12"), M("She likes ___ to music.", "listening|listen|listens", 0, "like + V-ing.", "U094"), M("We ___ play football when it rains.", "don't|doesn't|aren't", 0, "We + don't.", "U091"), M("How is the weather? – It ___ windy.", "is|are|has", 0, "It is windy.", "U01"), M("Can he swim? – Yes, he ___.", "can|does|is", 0, "Yes, he can.", "U12")],
    g2: [F("She (like) ____ reading books.", "likes", "She + V-s.", "U091"), F("They (play) ____ football on Sundays.", "play", "They + play.", "U091"), F("He can (swim) ____ very well.", "swim", "can + V nguyên mẫu.", "U12"), F("Look! It (rain) ____ now.", "is raining", "Look! → đang xảy ra.", "U094"), F("I (have) ____ a bad cold last week.", "had", "last week → quá khứ; have – had.", "U092")],
    g3: [M("She can swims very well.", "She|can|swims|very well", 2, "can + V nguyên mẫu: swim.", "U12"), M("It are cold today.", "It|are|cold|today", 1, "It + is.", "U01"), M("I am like playing football.", "I|am|like|playing football", 1, "Không dùng am + like.", "U091"), M("He don't play tennis.", "He|don't|play|tennis", 1, "He + doesn't.", "U091"), M("We goed swimming yesterday.", "We|goed|swimming|yesterday", 1, "go – went.", "U092")],
    rw: [F("He plays tennis well. (She)\nShe ____ tennis well.", "plays", "She + V-s.", "U091"), F("I can swim. (phủ định)\nI ____ swim.", "cannot|can't|can not", "can + not.", "U12"), F("It is hot. (câu hỏi)\n____ hot?", "Is it", "Is it + adj?", "U01"), F("They like football. (He)\nHe ____ football.", "likes", "He + V-s.", "U091"), F("She plays tennis. (hỏi)\n____ she play tennis?", "Does", "Does + S + V.", "U091"), F("I swim every day. (đang)\nI ____ now.", "am swimming", "now → hiện tại tiếp diễn.", "U094"), F("It is sunny. (quá khứ)\nIt ____ sunny yesterday.", "was", "was.", "U092"), F("You have a cold. Stay in bed. (should)\nYou ____ in bed.", "should stay", "should + V.", "U12")],
    w1: [W("I / like / play / badminton / with my friends", "I like playing badminton with my friends."), W("what / the weather / be / like / today", "What is the weather like today?"), W("she / can / swim / very well", "She can swim very well."), W("he / have / a headache / yesterday", "He had a headache yesterday."), W("we / not / play / football / when / it / rain", "We do not play football when it rains.|We don't play football when it rains.")],
    w2p: "Write about your hobbies. Say what you like doing, when you do it and who you do it with.",
    w2s: "I like playing football and listening to music. I play football with my friends on Sunday mornings in the park. When the weather is bad, I stay at home and listen to music. These hobbies make me happy and healthy.",
    sp: [
      { title: "Phần 1 · Hỏi đáp ngắn", sec: 60, prompts: ["What do you like doing in your free time?", "Can you swim?", "What is the weather like today?"], sample: ["I like listening to music. Yes, I can swim. Today it is sunny and hot."] },
      { title: "Phần 2 · Sở thích", sec: 90, prompts: ["Who do you play with?", "How often do you do it?", "Why do you like it?"], sample: ["I play with my friends. We play every Sunday. I like it because it is fun and healthy."] },
      { title: "Phần 3 · Thời tiết và mùa (chuẩn bị 30 giây)", sec: 90, prep: 30, prompts: ["Talk about your favourite season."], sample: ["My favourite season is spring. The weather is warm and there are many flowers. I often go to the park with my family. I like spring very much."] }
    ]
  }));
})();
