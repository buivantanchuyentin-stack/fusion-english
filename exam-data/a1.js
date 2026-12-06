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
