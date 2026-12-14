/* Mindset for IELTS Foundation · Unit 4: Travel and Holidays — tài liệu học do Fusion English biên soạn (nội dung tự viết, bám chủ đề/kỹ năng của unit) */
(() => {
  const V = (w, ipa, pos, vi, def, ex, exvi) => ({ w, ipa, pos, vi, def, ex, exvi });
  const U = {
    id: 'u4', title: 'Unit 4 · Travel and Holidays', vi: 'Du lịch và kỳ nghỉ', pages: 'trang 47–57',
    goals: ['Nhận biết các loại kỳ nghỉ và hoạt động khi đi nghỉ', 'Đọc tìm thông tin cụ thể và hiểu nghĩa chi tiết (matching)', 'Nghe phỏng vấn và chọn đáp án đúng', 'Thêm chi tiết và nêu lý do khi nói (because / so / as)', 'Ôn thì quá khứ đơn và hiện tại đơn', 'Viết email kể về kỳ nghỉ; nói về trải nghiệm của mình'],
    vocab: [
      { id: 'types', title: '1. Các loại kỳ nghỉ (Types of holidays)', items: [
        V('holiday', '/ˈhɒlədeɪ/', 'n', 'kỳ nghỉ, chuyến nghỉ mát', 'a period of time when you do not work or study and you travel or rest', 'We are going on holiday in July.', 'Chúng tôi sẽ đi nghỉ vào tháng Bảy.'),
        V('adventure holiday', '/ədˈventʃə ˈhɒlədeɪ/', 'n phr', 'kỳ nghỉ phiêu lưu, mạo hiểm', 'a holiday with exciting outdoor activities such as climbing or cycling', 'An adventure holiday is perfect if you love sport.', 'Kỳ nghỉ mạo hiểm rất hợp nếu bạn thích thể thao.'),
        V('city break', '/ˈsɪti breɪk/', 'n phr', 'chuyến nghỉ ngắn ở thành phố', 'a short holiday in a city, usually to see famous places', 'We had a city break in Hanoi last weekend.', 'Cuối tuần trước chúng tôi có chuyến nghỉ ngắn ở Hà Nội.'),
        V('beach holiday', '/biːtʃ ˈhɒlədeɪ/', 'n phr', 'kỳ nghỉ ở biển', 'a holiday where you relax near the sea', 'A beach holiday is great for resting.', 'Nghỉ ở biển rất tuyệt để thư giãn.'),
        V('family holiday', '/ˈfæməli ˈhɒlədeɪ/', 'n phr', 'kỳ nghỉ gia đình', 'a holiday you take with your parents, children or other relatives', 'Our family holiday was by a lake.', 'Kỳ nghỉ gia đình của chúng tôi ở cạnh một hồ nước.'),
        V('language exchange', '/ˈlæŋɡwɪdʒ ɪksˈtʃeɪndʒ/', 'n phr', 'chương trình trao đổi ngôn ngữ', 'a trip where you live in another country to learn its language', 'She joined a language exchange in Spain.', 'Cô ấy tham gia chương trình trao đổi ngôn ngữ ở Tây Ban Nha.'),
        V('wildlife', '/ˈwaɪldlaɪf/', 'n [U]', 'động vật hoang dã', 'animals and plants that live in nature', 'We watched wildlife in the national park.', 'Chúng tôi ngắm động vật hoang dã trong vườn quốc gia.'),
        V('sailing', '/ˈseɪlɪŋ/', 'n [U]', 'môn chèo thuyền buồm', 'the activity of travelling on water in a boat with sails', 'Sailing lessons start at nine.', 'Buổi học chèo thuyền buồm bắt đầu lúc chín giờ.')
      ] },
      { id: 'acts', title: '2. Hoạt động khi đi nghỉ (Holiday activities)', items: [
        V('visit water parks', '/ˈvɪzɪt ˈwɔːtə pɑːks/', 'v phr', 'đi công viên nước', 'to go to a park with pools and water slides', 'Children love to visit water parks in summer.', 'Trẻ em thích đi công viên nước vào mùa hè.'),
        V('go on day trips', '/ɡəʊ ɒn deɪ trɪps/', 'v phr', 'đi chơi trong ngày', 'to travel somewhere and come back on the same day', 'We went on a day trip to the countryside.', 'Chúng tôi đi chơi trong ngày ở vùng quê.'),
        V('go on cultural visits', '/ɡəʊ ɒn ˈkʌltʃərəl ˈvɪzɪts/', 'v phr', 'đi tham quan văn hóa', 'to visit museums, temples or old towns to learn about a culture', 'On cultural visits you learn a lot about history.', 'Đi tham quan văn hóa bạn học được nhiều về lịch sử.'),
        V('go horse riding', '/ɡəʊ ˈhɔːs ˌraɪdɪŋ/', 'v phr', 'đi cưỡi ngựa', 'to ride a horse for fun', 'They went horse riding on the beach.', 'Họ đi cưỡi ngựa trên bãi biển.'),
        V('try traditional food', '/traɪ trəˈdɪʃənl fuːd/', 'v phr', 'thử món ăn truyền thống', 'to eat dishes that people in a place have cooked for many years', 'I always try traditional food when I travel.', 'Tôi luôn thử món ăn truyền thống khi đi du lịch.'),
        V('visit beach resorts', '/ˈvɪzɪt biːtʃ rɪˈzɔːts/', 'v phr', 'đến các khu nghỉ dưỡng ven biển', 'to go to places by the sea with hotels and activities for tourists', 'Many people visit beach resorts in August.', 'Nhiều người đến các khu nghỉ dưỡng ven biển vào tháng Tám.'),
        V('see local attractions', '/siː ˈləʊkl əˈtrækʃnz/', 'v phr', 'tham quan điểm hấp dẫn địa phương', 'to visit interesting places near where you are staying', 'We saw local attractions on our first day.', 'Chúng tôi tham quan các điểm hấp dẫn địa phương vào ngày đầu tiên.'),
        V('stay with host families', '/steɪ wɪð həʊst ˈfæməliz/', 'v phr', 'ở cùng gia đình bản xứ', 'to live in the home of a family in another place or country', 'Students stay with host families for a month.', 'Học sinh ở cùng gia đình bản xứ trong một tháng.'),
        V('go mountain climbing', '/ɡəʊ ˈmaʊntən ˈklaɪmɪŋ/', 'v phr', 'đi leo núi', 'to climb mountains as a sport or adventure', 'He goes mountain climbing every summer.', 'Anh ấy đi leo núi mỗi mùa hè.'),
        V('go on cycling tours', '/ɡəʊ ɒn ˈsaɪklɪŋ tʊəz/', 'v phr', 'đi tour bằng xe đạp', 'to travel around an area by bicycle with a plan or a guide', 'We go on cycling tours near the river.', 'Chúng tôi đi tour xe đạp gần con sông.'),
        V('go shopping', '/ɡəʊ ˈʃɒpɪŋ/', 'v phr', 'đi mua sắm', 'to go to shops to buy things', 'My mum likes to go shopping on holiday.', 'Mẹ tôi thích đi mua sắm khi đi nghỉ.'),
        V('see famous buildings', '/siː ˈfeɪməs ˈbɪldɪŋz/', 'v phr', 'ngắm các công trình nổi tiếng', 'to look at buildings that many people know', 'In Paris you can see famous buildings.', 'Ở Paris bạn có thể ngắm các công trình nổi tiếng.')
      ] },
      { id: 'adj', title: '3. Tính từ miêu tả (Describing holidays)', items: [
        V('boring', '/ˈbɔːrɪŋ/', 'adj', 'chán, tẻ nhạt', 'not interesting; making you feel tired of it', 'The long bus ride was boring.', 'Chuyến xe buýt dài thật chán.'),
        V('local', '/ˈləʊkl/', 'adj', 'thuộc địa phương', 'belonging to the place you are talking about', 'We ate at a local restaurant.', 'Chúng tôi ăn ở một nhà hàng địa phương.'),
        V('natural', '/ˈnætʃrəl/', 'adj', 'tự nhiên', 'existing in nature, not made by people', 'I prefer to see animals in a natural place.', 'Tôi thích xem động vật trong môi trường tự nhiên.'),
        V('traditional', '/trəˈdɪʃənl/', 'adj', 'truyền thống', 'following old customs or ways of doing things', 'We wore traditional clothes at the festival.', 'Chúng tôi mặc trang phục truyền thống ở lễ hội.'),
        V('famous', '/ˈfeɪməs/', 'adj', 'nổi tiếng', 'known by many people', 'It is a famous bridge.', 'Đó là một cây cầu nổi tiếng.'),
        V('cultural', '/ˈkʌltʃərəl/', 'adj', '(thuộc) văn hóa', 'connected with the customs, art and ideas of a group of people', 'The city has many cultural events.', 'Thành phố có nhiều sự kiện văn hóa.'),
        V('fun', '/fʌn/', 'adj / n', 'vui, thú vị; niềm vui', 'enjoyable', 'The water park was really fun.', 'Công viên nước thật sự rất vui.'),
        V('popular', '/ˈpɒpjələ/', 'adj', 'phổ biến, được ưa chuộng', 'liked by many people', 'Beaches are popular in summer.', 'Các bãi biển được ưa chuộng vào mùa hè.'),
        V('delicious', '/dɪˈlɪʃəs/', 'adj', 'ngon', 'having a very good taste', 'The soup was delicious.', 'Món súp rất ngon.'),
        V('interesting', '/ˈɪntrəstɪŋ/', 'adj', 'thú vị, hấp dẫn', 'making you want to know or learn more', 'The museum was very interesting.', 'Bảo tàng rất hấp dẫn.')
      ] },
      { id: 'read', title: '4. Từ trong bài đọc và bài nghe', items: [
        V('accommodation', '/əˌkɒməˈdeɪʃn/', 'n [U]', 'chỗ ở', 'a place where you stay, such as a hotel', 'The price includes accommodation and meals.', 'Giá đã gồm chỗ ở và bữa ăn.'),
        V('resort', '/rɪˈzɔːt/', 'n', 'khu nghỉ dưỡng', 'a place where people go on holiday', 'The resort has three swimming pools.', 'Khu nghỉ dưỡng có ba hồ bơi.'),
        V('luxury', '/ˈlʌkʃəri/', 'n / adj', 'sự sang trọng; sang trọng', 'very expensive and comfortable', 'They stayed in a luxury hotel.', 'Họ ở trong một khách sạn sang trọng.'),
        V('souvenir', '/ˌsuːvəˈnɪə/', 'n', 'quà lưu niệm', 'something you buy to remember a place', 'I bought a small souvenir for my sister.', 'Tôi mua một món quà lưu niệm nhỏ cho chị gái.'),
        V('experience', '/ɪkˈspɪəriəns/', 'n', 'trải nghiệm, kinh nghiệm', 'something that happens to you; knowledge from doing something', 'Living with a host family was a great experience.', 'Sống cùng gia đình bản xứ là một trải nghiệm tuyệt vời.'),
        V('relax', '/rɪˈlæks/', 'v', 'thư giãn', 'to rest and feel calm', 'I want to relax by the sea.', 'Tôi muốn thư giãn bên bờ biển.'),
        V('instructor', '/ɪnˈstrʌktə/', 'n', 'huấn luyện viên, người hướng dẫn', 'a person who teaches a sport or skill', 'The sailing instructor was very kind.', 'Huấn luyện viên chèo thuyền rất tốt bụng.'),
        V('qualified', '/ˈkwɒlɪfaɪd/', 'adj', 'có chứng chỉ, đủ trình độ', 'having the training needed for a job', 'All our guides are qualified.', 'Mọi hướng dẫn viên của chúng tôi đều có chứng chỉ.'),
        V('guide', '/ɡaɪd/', 'n', 'hướng dẫn viên', 'a person who shows tourists around a place', 'Our guide told us stories about the old town.', 'Hướng dẫn viên kể cho chúng tôi những câu chuyện về khu phố cổ.'),
        V('entertain', '/ˌentəˈteɪn/', 'v', 'giải trí, làm vui', 'to give people something enjoyable to watch or do', 'The show entertained the children.', 'Buổi biểu diễn làm bọn trẻ thích thú.'),
        V('snorkelling', '/ˈsnɔːkəlɪŋ/', 'n [U]', 'lặn ống thở ngắm cá', 'swimming near the surface to look at fish with a tube for breathing', 'Snorkelling is popular at this beach.', 'Lặn ống thở rất phổ biến ở bãi biển này.'),
        V('programme', '/ˈprəʊɡræm/', 'n', 'chương trình', 'a planned set of activities', 'She joined a summer exchange programme.', 'Cô ấy tham gia một chương trình trao đổi mùa hè.'),
        V('improve', '/ɪmˈpruːv/', 'v', 'cải thiện, tiến bộ', 'to become better or make something better', 'I want to improve my English.', 'Tôi muốn cải thiện tiếng Anh của mình.'),
        V('allow', '/əˈlaʊ/', 'v', 'cho phép', 'to let someone do something', 'My parents allow me to travel with friends.', 'Bố mẹ cho phép tôi đi du lịch cùng bạn.'),
        V('trip', '/trɪp/', 'n', 'chuyến đi (đi rồi về)', 'a visit to a place and back again, for holiday, work or study', 'Our trip to Hue was short but fun.', 'Chuyến đi Huế của chúng tôi ngắn nhưng vui.'),
        V('journey', '/ˈdʒɜːni/', 'n', 'hành trình, quãng đường di chuyển', 'the act of travelling from one place to another', 'The journey took six hours.', 'Hành trình mất sáu tiếng.'),
        V('travel', '/ˈtrævl/', 'v / n [U]', 'đi du lịch, di chuyển; việc đi lại', 'to go from one place to another', 'I love to travel by train.', 'Tôi thích đi lại bằng tàu hỏa.'),
        V('host family', '/həʊst ˈfæməli/', 'n phr', 'gia đình bản xứ đón tiếp', 'a family that lets a visitor live in their home', 'My host family cooked dinner every night.', 'Gia đình bản xứ nấu bữa tối mỗi ngày.')
      ] },
      { id: 'trk', title: '6. Từ trong bài nghe của sách (Track 06 và 07)', items: [
        V('exchange programme', '/ɪksˈtʃeɪndʒ ˈprəʊɡræm/', 'n phr', 'chương trình trao đổi', 'a planned trip where students stay in another place to learn or share culture', 'She applied for a summer exchange programme.', 'Cô ấy đăng ký chương trình trao đổi mùa hè.'),
        V('option', '/ˈɒpʃn/', 'n', 'lựa chọn', 'one of the things you can choose', 'I had two options, so I chose the cheaper one.', 'Tôi có hai lựa chọn nên tôi chọn cái rẻ hơn.'),
        V('requirement', '/rɪˈkwaɪəmənt/', 'n', 'yêu cầu, điều kiện', 'something that you must have or do', 'The age requirement for this trip is sixteen.', 'Điều kiện về tuổi cho chuyến này là mười sáu.'),
        V('take part in', '/teɪk pɑːt ɪn/', 'v phr', 'tham gia', 'to join an activity with other people', 'Many students take part in the school trip.', 'Nhiều học sinh tham gia chuyến đi của trường.'),
        V('orchestra', '/ˈɔːkɪstrə/', 'n', 'dàn nhạc', 'a large group of musicians who play together', 'He plays the violin in the school orchestra.', 'Cậu ấy chơi vi-ô-lông trong dàn nhạc của trường.'),
        V('village', '/ˈvɪlɪdʒ/', 'n', 'ngôi làng', 'a very small town in the countryside', 'Their house is in a quiet village.', 'Nhà họ ở một ngôi làng yên tĩnh.'),
        V('countryside', '/ˈkʌntrisaɪd/', 'n [U]', 'vùng quê', 'land outside towns and cities, with fields and farms', 'We cycled around the countryside.', 'Chúng tôi đạp xe quanh vùng quê.'),
        V('farm', '/fɑːm/', 'n', 'nông trại', 'land and buildings where people grow food or keep animals', 'My uncle has a farm with cows and chickens.', 'Chú tôi có một nông trại nuôi bò và gà.'),
        V('apartment', '/əˈpɑːtmənt/', 'n', 'căn hộ', 'a set of rooms for living in, in a larger building', 'Most people in big cities live in apartments.', 'Hầu hết người dân ở thành phố lớn sống trong căn hộ.'),
        V('homesick', '/ˈhəʊmsɪk/', 'adj', 'nhớ nhà', 'sad because you are away from home', 'I felt homesick on my first night abroad.', 'Tôi thấy nhớ nhà vào đêm đầu ở nước ngoài.'),
        V('welcoming', '/ˈwelkəmɪŋ/', 'adj', 'thân thiện, niềm nở', 'friendly to people who arrive', 'The family was very welcoming.', 'Gia đình ấy rất niềm nở.'),
        V('unfortunately', '/ʌnˈfɔːtʃnətli/', 'adv', 'không may là, tiếc là', 'used to say something bad or sad', 'Unfortunately, we could only stay for two days.', 'Tiếc là chúng tôi chỉ ở được hai ngày.'),
        V('practise', '/ˈpræktɪs/', 'v (Anh-Anh)', 'luyện tập', 'to do something again and again to get better', 'I practise English every evening.', 'Tối nào tôi cũng luyện tiếng Anh.'),
        V('recommend', '/ˌrekəˈmend/', 'v', 'giới thiệu, khuyên dùng', 'to say that something is good and others should try it', 'I recommend this programme to everyone.', 'Tôi giới thiệu chương trình này cho mọi người.'),
        V('definitely', '/ˈdefɪnətli/', 'adv', 'chắc chắn', 'without any doubt', 'I would definitely go again.', 'Tôi chắc chắn sẽ đi lại.')
      ] },
      { id: 'link', title: '5. Từ nối chỉ lý do – kết quả', items: [
        V('because', '/bɪˈkɒz/', 'conj', 'bởi vì (đứng trước LÝ DO)', 'used to give the reason for something', 'I stayed home because it was raining.', 'Tôi ở nhà vì trời mưa.'),
        V('as', '/əz/ (yếu), /æz/ (mạnh)', 'conj', 'vì, do (đứng trước LÝ DO, thường ở đầu câu)', 'because; used to give a reason', 'As I love food, I joined a food tour.', 'Vì tôi mê ẩm thực, tôi tham gia một tour ẩm thực.'),
        V('so', '/səʊ/', 'conj', 'vì vậy, nên (đứng trước KẾT QUẢ)', 'used to give the result of something', 'It was cold, so we wore coats.', 'Trời lạnh nên chúng tôi mặc áo khoác.')
      ] }
    ],
    gloss: 'Mẹo nhớ: <b>trip</b> = đi rồi về (một chuyến đi); <b>journey</b> = quãng đường/hành trình đi từ A đến B; <b>travel</b> = động từ “đi du lịch/di chuyển”. Ví dụ: <i>We had a nice trip. The journey was long. I travel a lot.</i>',
    gaps: [
      { q: 'My sister is going on a ____ to Italy. She will stay with a family and learn Italian.', o: ['language exchange', 'beach holiday', 'city break'], a: 0, e: 'stay with a family + learn Italian → language exchange.' },
      { q: 'On an ____ holiday you can go mountain climbing and horse riding.', o: ['adventure', 'boring', 'traditional'], a: 0, e: 'adventure holiday = kỳ nghỉ mạo hiểm.' },
      { q: 'The hotel price includes ____ and three meals a day.', o: ['accommodation', 'souvenir', 'instructor'], a: 0, e: 'accommodation = chỗ ở.' },
      { q: 'The ____ took ten hours by bus, so we were very tired.', o: ['journey', 'resort', 'wildlife'], a: 0, e: 'journey = quãng đường di chuyển.' },
      { q: 'I bought a small ____ for my best friend at the market.', o: ['souvenir', 'programme', 'guide'], a: 0, e: 'souvenir = quà lưu niệm.' },
      { q: 'Our ____ showed us the best places in the old town.', o: ['guide', 'journey', 'luxury'], a: 0, e: 'guide = hướng dẫn viên.' },
      { q: 'I love ____ food. I always try the local dishes when I travel.', o: ['traditional', 'boring', 'natural'], a: 0, e: 'traditional food = món truyền thống.' },
      { q: 'The Eiffel Tower is a very ____ building. People all over the world know it.', o: ['famous', 'local', 'cultural'], a: 0, e: 'famous = nổi tiếng.' },
      { q: 'We want to ____ on the beach and do nothing for a week.', o: ['relax', 'improve', 'entertain'], a: 0, e: 'relax = thư giãn.' },
      { q: 'Families often visit ____ in summer so the children can swim and play on the slides.', o: ['water parks', 'cycling tours', 'host families'], a: 0, e: 'water parks có hồ bơi và cầu trượt.' },
      { q: 'You have to be fit to ____ because the path is steep.', o: ['go mountain climbing', 'go shopping', 'try traditional food'], a: 0, e: 'steep path → leo núi.' },
      { q: 'My parents don\'t ____ me to travel alone, so I go with my cousin.', o: ['allow', 'improve', 'relax'], a: 0, e: 'allow someone to do = cho phép ai làm gì.' }
    ],
    gram: {
      intro: 'Unit 4 ôn hai thì: <b>hiện tại đơn</b> (present simple) và <b>quá khứ đơn</b> (past simple). Hai thì này xuất hiện dày đặc khi kể chuyện kỳ nghỉ: “Tôi thường đi đâu” (thói quen) và “Năm ngoái tôi đã đi đâu” (việc đã xong).',
      rows: [
        ['Cách dùng', '• Sự thật, trạng thái ở hiện tại: <i>I\'m good at sport.</i><br>• Thói quen, việc làm đều đặn: <i>I go to French lessons twice a week.</i>', '• Hành động đã kết thúc trong quá khứ: <i>We visited Hue last year.</i><br>• Trạng thái trong quá khứ (có thể không còn đúng): <i>The weather was cold.</i>'],
        ['Khẳng định', 'I/you/we/they + <b>V</b><br>he/she/it + <b>V-s / V-es</b>', 'S + <b>V-ed</b> (động từ có quy tắc)<br>S + <b>V2</b> (động từ bất quy tắc: go → went)<br>Với be: I/he/she/it <b>was</b>, you/we/they <b>were</b>'],
        ['Phủ định', 'I/you/we/they <b>don\'t</b> + V<br>he/she/it <b>doesn\'t</b> + V', 'S + <b>didn\'t</b> + V (nguyên mẫu)<br>Với be: <b>wasn\'t / weren\'t</b>'],
        ['Nghi vấn', '<b>Do</b> you + V …?<br><b>Does</b> she + V …?<br>Với be: <b>Are</b> you …?', '<b>Did</b> you + V …?<br>Với be: <b>Was</b> it …? / <b>Were</b> they …?'],
        ['Dấu hiệu', 'always, usually, often, sometimes, never, every day, twice a week, at the moment (với be/trạng thái)', 'yesterday, last week/year/summer, two days ago, in 2023, when I was young']
      ],
      notes: [
        '<b>Quy tắc thêm -s/-es (ngôi he/she/it):</b> thêm <i>-es</i> sau s, sh, ch, x, o (watch → watches, go → goes); phụ âm + y → <i>-ies</i> (study → studies); còn lại thêm <i>-s</i>.',
        '<b>Quy tắc thêm -ed:</b> thêm <i>-d</i> sau e (decide → decided); phụ âm + y → <i>-ied</i> (study → studied); từ 1 âm tiết, phụ âm – nguyên âm – phụ âm gấp đôi phụ âm cuối (stop → stopped); còn lại thêm <i>-ed</i>.',
        '<b>Sai lầm hay gặp:</b> sau <i>didn\'t / did</i> luôn dùng động từ nguyên mẫu (✗ <i>I didn\'t went</i> → ✓ <i>I didn\'t go</i>). Sau <i>doesn\'t / does</i> cũng dùng nguyên mẫu (✗ <i>She doesn\'t likes</i> → ✓ <i>She doesn\'t like</i>).'
      ],
      ed: [['/t/', 'sau âm vô thanh /p, k, f, s, ʃ, tʃ/', 'stopped /stɒpt/, walked /wɔːkt/, watched /wɒtʃt/'], ['/d/', 'sau âm hữu thanh và nguyên âm', 'travelled /ˈtrævld/, enjoyed /ɪnˈdʒɔɪd/, played /pleɪd/'], ['/ɪd/', 'sau /t/ và /d/', 'visited /ˈvɪzɪtɪd/, decided /dɪˈsaɪdɪd/, wanted /ˈwɒntɪd/']],
      irregular: [
        ['be', '/biː/', 'was / were', '/wɒz/ – /wɜː/', 'là, ở'], ['go', '/ɡəʊ/', 'went', '/went/', 'đi'], ['see', '/siː/', 'saw', '/sɔː/', 'thấy, xem'], ['eat', '/iːt/', 'ate', '/et/ hoặc /eɪt/', 'ăn'],
        ['buy', '/baɪ/', 'bought', '/bɔːt/', 'mua'], ['take', '/teɪk/', 'took', '/tʊk/', 'lấy, chụp (ảnh)'], ['have', '/hæv/', 'had', '/hæd/', 'có, ăn, trải qua'], ['think', '/θɪŋk/', 'thought', '/θɔːt/', 'nghĩ'],
        ['feel', '/fiːl/', 'felt', '/felt/', 'cảm thấy'], ['spend', '/spend/', 'spent', '/spent/', 'tiêu, dành (thời gian)'], ['meet', '/miːt/', 'met', '/met/', 'gặp'], ['swim', '/swɪm/', 'swam', '/swæm/', 'bơi'],
        ['ride', '/raɪd/', 'rode', '/rəʊd/', 'cưỡi, đạp (xe)'], ['fly', '/flaɪ/', 'flew', '/fluː/', 'bay'], ['drive', '/draɪv/', 'drove', '/drəʊv/', 'lái xe'], ['sleep', '/sliːp/', 'slept', '/slept/', 'ngủ'],
        ['make', '/meɪk/', 'made', '/meɪd/', 'làm, tạo ra'], ['get', '/ɡet/', 'got', '/ɡɒt/', 'nhận được, đến'], ['come', '/kʌm/', 'came', '/keɪm/', 'đến'], ['give', '/ɡɪv/', 'gave', '/ɡeɪv/', 'cho, tặng'],
        ['learn', '/lɜːn/', 'learned / learnt', '/lɜːnd/ – /lɜːnt/', 'học'], ['decide', '/dɪˈsaɪd/', 'decided', '/dɪˈsaɪdɪd/', 'quyết định (có quy tắc)']
      ],
      link: {
        intro: 'Khi nói hoặc viết, hãy luôn <b>thêm lý do</b> để câu trả lời dài và rõ hơn. Ba từ nối cần nhớ:',
        rows: [
          ['because', 'Lý do', 'I didn\'t go to the USA <b>because</b> I\'m not good at sport.', 'Tôi không đi Mỹ vì tôi không giỏi thể thao.'],
          ['as', 'Lý do (thường đầu câu)', '<b>As</b> I love animals, I chose a wildlife holiday.', 'Vì tôi yêu động vật, tôi chọn kỳ nghỉ khám phá thiên nhiên.'],
          ['so', 'Kết quả', 'I love animals, <b>so</b> I chose a wildlife holiday.', 'Tôi yêu động vật nên tôi chọn kỳ nghỉ thiên nhiên.']
        ],
        tip: 'Nhớ: <b>because / as + LÝ DO</b>, còn <b>so + KẾT QUẢ</b>. Cùng một ý có thể nói theo hai hướng: <i>I was tired, <b>so</b> I went to bed early.</i> = <i>I went to bed early <b>because</b> I was tired.</i>'
      },
      ex1: [
        { q: 'Last summer, we ____ to Hue by train.', o: ['went', 'go', 'goes', 'going'], a: 0, e: 'last summer → quá khứ; go → went.' },
        { q: 'My brother usually ____ a hotel near the beach.', o: ['books', 'booked', 'book', 'booking'], a: 0, e: 'usually + he → hiện tại đơn, thêm -s.' },
        { q: 'She ____ like seafood, so she never orders fish.', o: ['doesn\'t', 'didn\'t', 'don\'t', 'isn\'t'], a: 0, e: 'thói quen hiện tại, ngôi she → doesn\'t.' },
        { q: '____ you enjoy the trip last week?', o: ['Did', 'Do', 'Were', 'Are'], a: 0, e: 'last week → Did you + V.' },
        { q: 'We ____ in a small hotel two nights ago.', o: ['stayed', 'stay', 'stays', 'staying'], a: 0, e: 'two nights ago → V-ed.' },
        { q: 'The museum ____ very interesting when I visited it.', o: ['was', 'is', 'were', 'did'], a: 0, e: 'trạng thái trong quá khứ, chủ ngữ số ít → was.' },
        { q: 'He ____ go on holiday in winter. He prefers summer.', o: ['doesn\'t', 'didn\'t', 'don\'t', 'wasn\'t'], a: 0, e: 'prefers summer → thói quen hiện tại → doesn\'t.' },
        { q: 'What time ____ the train leave yesterday?', o: ['did', 'does', 'do', 'was'], a: 0, e: 'yesterday → did + V.' },
        { q: 'I ____ a lot of photos at the temple.', o: ['took', 'take', 'taken', 'taking'], a: 0, e: 'take → took (bất quy tắc).' },
        { q: 'My parents always ____ their tickets online.', o: ['buy', 'bought', 'buys', 'buying'], a: 0, e: 'always + they → hiện tại, V nguyên mẫu.' }
      ],
      ex2: [
        { q: 'She (visit) ____ her aunt in Dalat last year.', ans: ['visited'], e: 'last year → visited.' },
        { q: 'They (not / like) ____ the food on the trip.', ans: ['did not like', 'didn\'t like', 'didnt like'], e: 'quá khứ phủ định: didn\'t + V.' },
        { q: 'Where (you / go) ____ on holiday last year?', ans: ['did you go'], e: 'quá khứ nghi vấn: Did you go?' },
        { q: 'Tom usually (travel) ____ by train.', ans: ['travels'], e: 'usually + he → travels.' },
        { q: 'I (buy) ____ some souvenirs yesterday.', ans: ['bought'], e: 'buy → bought.' },
        { q: 'The weather (be) ____ cold when we arrived.', ans: ['was'], e: 'quá khứ của be với chủ ngữ số ít: was.' },
        { q: 'My cousin (study) ____ Spanish at school every day.', ans: ['studies'], e: 'study → studies.' },
        { q: 'We (not / have) ____ time to see everything.', ans: ['did not have', 'didn\'t have', 'didnt have'], e: 'didn\'t + have.' }
      ],
      ex3: [
        { q: 'I didn\'t go on the language exchange ____ my level wasn\'t high enough.', o: ['because', 'so', 'as a result'], a: 0, e: 'vế sau là LÝ DO → because.' },
        { q: '____ we enjoy kayaking, we chose an adventure holiday.', o: ['As', 'So', 'But'], a: 0, e: 'vế đầu là lý do, đặt ở đầu câu → As.' },
        { q: 'It was very hot, ____ we went to the water park.', o: ['so', 'because', 'as'], a: 0, e: 'vế sau là KẾT QUẢ → so.' },
        { q: 'We prefer city breaks ____ we enjoy exploring new places.', o: ['because', 'so', 'then'], a: 0, e: 'because + lý do.' },
        { q: 'She loves old buildings, ____ she visited three museums.', o: ['so', 'because', 'as'], a: 0, e: 'so + kết quả.' },
        { q: '____ my parents love trying new food, they booked a food tour.', o: ['As', 'So', 'Because of'], a: 0, e: 'As + lý do ở đầu câu.' }
      ],
      ex4: [
        { q: 'Which sentence is correct?', o: ['I didn\'t go to Hue last year.', 'I didn\'t went to Hue last year.', 'I not went to Hue last year.'], a: 0, e: 'didn\'t + V nguyên mẫu.' },
        { q: 'Which sentence is correct?', o: ['Did she enjoy the food?', 'Did she enjoyed the food?', 'Does she enjoyed the food?'], a: 0, e: 'Did + S + V nguyên mẫu.' },
        { q: 'Which sentence is correct?', o: ['My brother goes cycling every weekend.', 'My brother go cycling every weekend.', 'My brother going cycling every weekend.'], a: 0, e: 'he → goes.' },
        { q: 'Which sentence is correct?', o: ['The hotel was very comfortable.', 'The hotel were very comfortable.', 'The hotel are very comfortable (last night).'], a: 0, e: 'số ít + quá khứ → was.' },
        { q: 'Which sentence is correct?', o: ['We swam in the sea and ate fresh fish.', 'We swimmed in the sea and eated fresh fish.', 'We swam in the sea and eat fresh fish (yesterday).'], a: 0, e: 'swim → swam; eat → ate.' }
      ]
    },
    reading: {
      tip: 'Cách làm bài matching (nối người với kỳ nghỉ): (1) gạch chân từ khóa trong mô tả từng người (tuổi, sở thích, điều KHÔNG muốn); (2) đọc nhanh các đoạn A–H, ghi 2–3 từ khóa bên cạnh mỗi đoạn; (3) nối theo ý nghĩa chứ không chờ từ giống hệt — đề thường dùng từ đồng nghĩa; (4) có đoạn không dùng, nên đừng chọn chỉ vì thấy một từ quen.',
      ads: [
        ['A', 'SAFARI WEEK', 'Spend seven days in a national park with expert guides. See lions, elephants and monkeys, and learn how people protect them. Bring a camera!'],
        ['B', 'SPLASH & PLAY FAMILY WEEK', 'A hotel with all meals included, a big water park, trips to the zoo and plenty of games for children of all ages.'],
        ['C', 'STREET FOOD ADVENTURE', 'Walk through busy markets, join cooking classes with local chefs and taste dishes that families have made for many years.'],
        ['D', 'MOUNTAIN & BIKE CHALLENGE', 'Climb, ride horses and cycle along mountain roads. Our instructors keep you safe. You need to be fit and full of energy!'],
        ['E', 'SUNSHINE BEACH RESORT', 'Luxury rooms next to the sea. Swim, snorkel, and watch the sunset from the restaurant. This week is only about resting.'],
        ['F', 'HOME STAY: SPANISH', 'Live with a host family, have lessons every morning and practise speaking in the afternoon on local day trips. Ages 15 and over.'],
        ['G', 'SAILING FOR BEGINNERS', 'Five days on the water with qualified instructors. Learn to sail a small boat. No experience needed. Ages 14+.'],
        ['H', 'CAPITAL CITY CULTURE BREAK', 'Visit museums, art galleries and famous buildings with a guide. Each day is a different cultural visit in the city centre.']
      ],
      people: [
        { q: 'Nam is 17 and studies Spanish at school. He wants to improve his speaking and live like a local for two weeks. His parents will allow him to travel only if he stays with a family.', a: 'F', e: 'Từ khóa: Spanish, improve speaking, stays with a family → host family (F).' },
        { q: 'The Taylor family has two children aged 6 and 9. They want something fun for the children and they do not want to cook during the holiday.', a: 'B', e: 'Từ khóa: children, fun, do not want to cook → all meals included, water park, zoo.' },
        { q: 'Mai is 28 and works in a busy office. She wants a week of doing almost nothing: lying in the sun, swimming and eating good food by the sea.', a: 'E', e: 'Từ khóa: doing almost nothing, sun, sea → beach resort, resting.' },
        { q: 'Jack is 25 and very fit. He loves cycling and climbing and wants an exciting week in the mountains with sports every day.', a: 'D', e: 'Từ khóa: fit, cycling, climbing, mountains → Mountain & Bike Challenge.' },
        { q: 'Linda is 60 and loves history and art. She would like to visit galleries and old buildings in a big city and learn about them from a guide.', a: 'H', e: 'Từ khóa: history, art, galleries, old buildings, guide → city culture break.' }
      ]
    },
    listening: {
      book: {
        intro: 'Unit 4 trong sách dùng <b>2 track</b> (xem biểu tượng nghe ở trang 50 và 51): <b>Track 06</b> = bài 7 (Part 1) và <b>Track 07</b> = bài 9 (Part 2). Cả hai là cuộc phỏng vấn radio với Anna về chương trình trao đổi văn hóa mùa hè.',
        tracks: [
          { n: '06', title: 'Track 06 · Bài 7 · Part 1', where: 'sách trang 50', summary: 'A presenter talks to Anna, who joined a summer cultural exchange. She explains the choices: a language exchange to France or Spain, or a sports or music exchange to the USA. She did not pick the USA because she is not strong at sports. She studies both French and Spanish, but she had already visited France, so she picked Spain.', summaryVi: 'Người dẫn chương trình phỏng vấn Anna, người vừa tham gia chương trình trao đổi văn hóa mùa hè. Anna kể các lựa chọn: trao đổi ngôn ngữ đến Pháp hoặc Tây Ban Nha, hoặc trao đổi thể thao/âm nhạc đến Mỹ. Cô không chọn Mỹ vì không giỏi thể thao. Cô học cả tiếng Pháp và tiếng Tây Ban Nha, nhưng đã từng đến Pháp rồi nên chọn Tây Ban Nha.', qs: [
            { q: 'Where can students go on the Summer Cultural Exchange Programme?', o: ['To France or Spain for languages, or to the USA for sports or music', 'Only to Spain for languages', 'Only to the USA for music'], a: 0, e: 'Anna kể ba nơi: Pháp, Tây Ban Nha (ngôn ngữ) và Mỹ (thể thao/âm nhạc).' },
            { q: 'Why did Anna not choose the USA?', o: ['She is not good at sports.', 'It was too expensive.', 'She had been there before.'], a: 0, e: 'Từ khóa: “not very good at sports” → vì thế cô không đi Mỹ.' },
            { q: 'Why did Anna choose Spain and not France?', o: ['She had already been to France.', 'She did not study French.', 'Her friends were in Spain.'], a: 0, e: 'Từ khóa: “I’ve been to France before” → chọn Tây Ban Nha.' },
            { q: 'Which two languages does Anna study at school?', o: ['French and Spanish', 'English and French', 'Spanish and Italian'], a: 0, e: 'Cô học tiếng Pháp và tiếng Tây Ban Nha, nên có hai lựa chọn.' }
          ] },
          { n: '07', title: 'Track 07 · Bài 9 · Part 2', where: 'sách trang 51', summary: 'Anna stayed with a host family in a village near Seville. Her host family had a big house, unlike most city people who live in flats. Their daughter Carmen was her age, so they had fun. They also visited Carmen\'s grandparents on a farm, which Anna loved because she likes animals. Her trip lasted two weeks, since she went in July; in August, a three-week stay is possible. There are age and school-subject rules for joining. Anna felt a bit homesick at first, but the family was welcoming. Her Spanish improved only a little because Carmen spoke good English, so Anna suggests staying three weeks to practise more.', summaryVi: 'Anna ở với một gia đình bản xứ trong một ngôi làng gần Seville. Nhà họ là một ngôi nhà lớn, khác với đa số người ở thành phố sống trong căn hộ. Cô con gái Carmen bằng tuổi Anna nên hai bạn chơi rất vui. Họ còn đến thăm ông bà của Carmen ở nông trại, và Anna rất thích vì cô yêu động vật. Chuyến đi của cô kéo dài hai tuần vì cô đi vào tháng Bảy; đi vào tháng Tám thì có thể ở ba tuần. Chương trình có quy định về tuổi và môn học ở trường. Ban đầu Anna hơi nhớ nhà nhưng gia đình rất niềm nở. Tiếng Tây Ban Nha của cô chỉ tiến bộ một chút vì Carmen nói tiếng Anh tốt, nên Anna khuyên nên ở ba tuần để luyện nhiều hơn.', qs: [
            { q: 'What kind of home did Anna\'s host family have?', o: ['A big house in a village', 'A small flat in the city', 'A hotel by the sea'], a: 0, e: 'Cô ở “a big house” trong làng gần Seville, không phải căn hộ.' },
            { q: 'Who was Carmen?', o: ['The daughter of the host family, the same age as Anna', 'A teacher at Anna\'s school', 'Anna\'s cousin in Cambridge'], a: 0, e: 'Carmen là con gái của gia đình bản xứ, bằng tuổi Anna.' },
            { q: 'Why did Anna enjoy visiting Carmen\'s grandparents?', o: ['They lived on a farm and she loves animals.', 'They cooked traditional food.', 'They lived near the sea.'], a: 0, e: 'Từ khóa: farm, animals.' },
            { q: 'Why did Anna stay for only two weeks?', o: ['She went in July, and a longer stay is only possible in August.', 'She felt homesick.', 'She ran out of money.'], a: 0, e: 'Đi vào tháng Bảy thì chỉ ở được hai tuần; tháng Tám (nghỉ hè) mới được ba tuần.' },
            { q: 'Which rule is true for the language exchange programme?', o: ['Students must be over fourteen and study French or Spanish.', 'Students must play in a school sports team.', 'Students must be sixteen or older.'], a: 0, e: 'Trao đổi ngôn ngữ: trên 14 tuổi + học tiếng Pháp hoặc Tây Ban Nha. Trao đổi thể thao/âm nhạc mới cần 16 tuổi và đội thể thao/dàn nhạc.' },
            { q: 'What does Anna say about her Spanish?', o: ['It improved a little, so she suggests three weeks.', 'It improved a lot in two weeks.', 'It did not change at all.'], a: 0, e: 'Từ khóa: “a little bit” và khuyên nên ở ba tuần.' }
          ] }
        ],
        key: [['Bài 7 (Track 06)', 'C'], ['Bài 9 (Track 07)', '1 B · 2 A · 3 B · 4 B · 5 B']],
        keyNote: 'Đáp án chính thức in ở trang 126 của sách (phần Answer Key, Unit 4). Giải thích ngắn: câu 1 B (ở trong một ngôi nhà), câu 2 A (hai tuần), câu 3 B (trên 14 tuổi), câu 4 B (học tiếng Pháp hoặc Tây Ban Nha ở trường), câu 5 B (tiếng Tây Ban Nha chỉ khá hơn một chút). Bài 7: Anna chọn trao đổi ngôn ngữ ở Tây Ban Nha vì “không giỏi thể thao” và đã đến Pháp rồi → đáp án C (muốn đi nơi mới).',
        steps: ['Bước 1: Đọc câu hỏi và 3 lựa chọn trong sách, gạch chân từ khóa (ví dụ: host family, how long, age).', 'Bước 2: Nghe lần 1 (không dừng) để nắm ý chung, chỉ ghi chú từ khóa nghe được.', 'Bước 3: Nghe lần 2, dừng ở từng đoạn, chọn đáp án. Nhớ: từ trong đáp án thường được nói bằng từ khác.', 'Bước 4: Làm 4–6 câu bổ sung bên dưới (do Fusion English soạn), rồi đối chiếu với đáp án của sách.', 'Bước 5: Nghe lại lần 3 theo kiểu “nhại giọng” (shadowing): nghe một câu, dừng, nhắc lại to; dùng nút lùi 5 giây và tốc độ chậm.']
      },
      tip: 'Mẹo nghe phỏng vấn: (1) trước khi nghe, gạch chân từ khóa trong câu hỏi và 3 lựa chọn; (2) bạn có thể nghe đủ từ khóa của cả 3 đáp án nhưng chỉ một đáp án trả lời đúng câu hỏi; (3) từ trong đề thường được diễn đạt lại bằng từ khác (paraphrase), ví dụ <i>outdoors</i> ↔ <i>outside</i>; (4) nghe đến hết ý rồi mới chọn, vì người nói hay đổi ý (“…but…”, “…however…”).',
      segs: [
        { s: 'A', t: 'Welcome, Emma. You have just come back from a holiday in Scotland, haven\'t you?', vi: 'Chào mừng Emma. Bạn vừa đi nghỉ ở Scotland về đúng không?' },
        { s: 'B', t: 'Yes, I have. I went there with two friends for ten days.', vi: 'Vâng. Tôi đã đến đó với hai người bạn trong mười ngày.' },
        { s: 'A', t: 'Was it a beach holiday?', vi: 'Đó là kỳ nghỉ ở biển phải không?' },
        { s: 'B', t: 'No, it wasn\'t. We chose an adventure holiday because we all love being outdoors.', vi: 'Không. Chúng tôi chọn kỳ nghỉ mạo hiểm vì ai cũng thích ở ngoài trời.' },
        { s: 'A', t: 'What did you do there?', vi: 'Các bạn đã làm gì ở đó?' },
        { s: 'B', t: 'We went mountain climbing twice, and we went on a cycling tour around a lake. The weather was cold, but the views were wonderful.', vi: 'Chúng tôi đi leo núi hai lần và đi tour xe đạp quanh một cái hồ. Thời tiết lạnh nhưng phong cảnh tuyệt đẹp.' },
        { s: 'A', t: 'Where did you stay?', vi: 'Các bạn ở đâu?' },
        { s: 'B', t: 'We stayed in small guesthouses with local families. It was cheaper than a hotel, and the families gave us delicious traditional breakfasts.', vi: 'Chúng tôi ở các nhà nghỉ nhỏ cùng các gia đình địa phương. Rẻ hơn khách sạn, và các gia đình cho chúng tôi những bữa sáng truyền thống rất ngon.' },
        { s: 'A', t: 'Would you go again?', vi: 'Bạn có đi lại không?' },
        { s: 'B', t: 'Definitely. I am saving money now, so next summer I can visit again.', vi: 'Chắc chắn rồi. Bây giờ tôi đang tiết kiệm tiền, nên mùa hè tới tôi có thể quay lại.' }
      ],
      qs: [
        { q: 'How long was Emma\'s holiday?', o: ['Ten days', 'Two weeks', 'A weekend'], a: 0, e: '“for ten days”.' },
        { q: 'Why did Emma and her friends choose an adventure holiday?', o: ['They enjoy being outside.', 'They wanted to relax by the sea.', 'They wanted to learn a language.'], a: 0, e: '“we all love being outdoors” = they enjoy being outside.' },
        { q: 'What did they do near the lake?', o: ['They went on a cycling tour.', 'They went horse riding.', 'They went sailing.'], a: 0, e: '“a cycling tour around a lake”.' },
        { q: 'Where did they stay?', o: ['With local families in guesthouses', 'In a luxury hotel', 'In tents'], a: 0, e: '“small guesthouses with local families”.' },
        { q: 'Why is Emma saving money?', o: ['So she can go back next summer.', 'Because hotels are expensive.', 'Because she wants to buy a bike.'], a: 0, e: '“saving money now, so next summer I can visit again”.' }
      ]
    },
    writing: {
      guide: [
        ['Mở đầu', 'Hi + tên, (Thanks for your message!). Nói lý do viết thư.'],
        ['Thân bài 1', 'Nói <b>đã đi đâu</b>, đi với ai, đi bằng gì, ở bao lâu (quá khứ đơn).'],
        ['Thân bài 2', 'Nói <b>đã làm gì</b> ở đó (2–3 hoạt động), có lý do với <i>because / so</i>.'],
        ['So sánh', 'Thêm một câu thói quen với hiện tại đơn: <i>Usually I … but this time …</i>'],
        ['Hỏi bạn', 'Ít nhất 1 câu hỏi cho bạn về kỳ nghỉ gần nhất của bạn ấy.'],
        ['Kết thư', 'Write back soon, / Best wishes, + tên bạn.']
      ],
      phrases: [['Thanks for your email.', 'Cảm ơn email của bạn.'], ['I\'m writing to tell you about …', 'Mình viết để kể bạn nghe về …'], ['Last (August) I went to …', 'Tháng Tám vừa rồi mình đã đến …'], ['We stayed (in a small hotel) for (five) days.', 'Chúng mình ở (khách sạn nhỏ) năm ngày.'], ['The best part was …', 'Phần tuyệt nhất là …'], ['I really enjoyed … because …', 'Mình rất thích … vì …'], ['What about you?', 'Còn bạn thì sao?'], ['Where did you go on your last holiday?', 'Kỳ nghỉ gần nhất bạn đã đi đâu?'], ['Write back soon!', 'Hãy sớm viết lại cho mình nhé!']],
      task: 'Bạn của bạn tên Hannah muốn biết về kỳ nghỉ gần nhất của bạn. Viết email cho Hannah: (1) nói bạn đã đi đâu, (2) nói bạn đã làm gì ở đó, (3) hỏi Hannah về kỳ nghỉ gần nhất của bạn ấy. Viết 150–175 từ.',
      prompt: 'Write an email to your friend Hannah about your last holiday. Say where you went, say what you did there, and ask about her last holiday. Write 150–175 words.',
      min: 150, max: 175,
      sample: 'Hi Hannah,\n\nThanks for your message! You asked about my last holiday, so here is my news.\n\nLast August I went to Da Nang with my family. We travelled by plane because the journey by bus was too long. We stayed in a small hotel near the beach for five days.\n\nOn the first day we relaxed on the beach and swam in the sea. On the second day we visited the Marble Mountains, and the view from the top was amazing. We also tried some traditional food, such as mi Quang, and I loved it because it was delicious and cheap. In the evenings we walked along the river and bought a few souvenirs for our friends.\n\nUsually I prefer city breaks, but this holiday was different and very relaxing. I took lots of photos, so I will send you some soon.\n\nWhat about you? Where did you go on your last holiday, and what did you do there?\n\nWrite back soon,\nLinh',
      sampleVi: 'Chào Hannah, cảm ơn tin nhắn của bạn! Bạn hỏi về kỳ nghỉ gần nhất của mình, nên đây là tin của mình. Tháng Tám vừa rồi mình đi Đà Nẵng cùng gia đình. Bọn mình đi máy bay vì đi xe buýt quá lâu. Bọn mình ở một khách sạn nhỏ gần biển trong năm ngày. Ngày đầu bọn mình thư giãn trên bãi biển và bơi. Ngày thứ hai bọn mình thăm Ngũ Hành Sơn, cảnh nhìn từ trên đỉnh thật tuyệt. Bọn mình cũng thử món truyền thống như mì Quảng, mình rất thích vì ngon và rẻ. Buổi tối bọn mình đi dạo dọc sông và mua vài món quà lưu niệm cho bạn bè. Thường mình thích nghỉ ngắn ở thành phố hơn, nhưng kỳ nghỉ này khác và rất thư giãn. Mình chụp nhiều ảnh nên sẽ gửi bạn sớm. Còn bạn thì sao? Kỳ nghỉ gần nhất bạn đã đi đâu và làm gì ở đó? Hãy sớm viết lại cho mình nhé, Linh.',
      checks: ['Có lời chào ở đầu và tên bạn ở cuối thư', 'Nói rõ đã đi đâu', 'Nói rõ đã làm gì (ít nhất 2–3 hoạt động)', 'Có ít nhất 1 câu hỏi cho bạn về kỳ nghỉ của bạn ấy', 'Dùng quá khứ đơn đúng (went, stayed, visited, took…)', 'Có ít nhất 1 lý do với because / so / as', 'Chỉ viết đúng thông tin đề yêu cầu, không lan man', 'Số từ trong khoảng 150–175']
    },
    speaking: {
      tip: 'Bài nói cá nhân (1–2 phút): có <b>1 phút chuẩn bị</b>; ghi chú vào giấy (không viết lên thẻ đề); bám 4 gợi ý trên thẻ; nói dài và có <b>lý do, ví dụ</b>; giữ nói gần đủ 2 phút; chuẩn bị sẵn để trả lời thêm câu hỏi cùng chủ đề. Phân biệt: <i>trip</i> (chuyến đi), <i>journey</i> (hành trình), <i>travel</i> (đi du lịch – động từ).',
      card: ['Describe a trip you really liked.', 'where you went', 'what you did on the trip', 'why you went', 'why you liked it so much'],
      sample: 'I\'d like to talk about a trip to Hoi An that I really liked. I went there two years ago with my cousins. We went because we wanted to see the old town, and we also needed a short break after our exams. We travelled by bus, so the journey took about four hours. In Hoi An we stayed in a small guesthouse, and the owner was very kind. During the day we rented bicycles and went on a cycling tour around the countryside. In the evening we walked around the old town and tried traditional food like cao lau. I liked the trip so much because the town was beautiful, the food was delicious and I spent a lot of time with my cousins. As I love taking photos, I took hundreds of pictures of the lanterns. I would like to go back one day because there are still many places that I didn\'t see.',
      sampleVi: 'Mình muốn kể về chuyến đi Hội An mà mình rất thích. Mình đến đó hai năm trước với các anh chị em họ. Bọn mình đi vì muốn xem phố cổ và cũng cần nghỉ ngơi sau kỳ thi. Bọn mình đi xe buýt nên hành trình mất khoảng bốn tiếng. Ở Hội An bọn mình ở một nhà nghỉ nhỏ, chủ nhà rất tốt bụng. Ban ngày bọn mình thuê xe đạp và đi tour quanh vùng quê. Buổi tối bọn mình đi dạo phố cổ và thử món truyền thống như cao lầu. Mình thích chuyến đi vì thị trấn đẹp, đồ ăn ngon và mình có nhiều thời gian bên anh chị em. Vì mình thích chụp ảnh nên mình chụp hàng trăm tấm ảnh đèn lồng. Mình muốn quay lại vì vẫn còn nhiều nơi chưa đi.',
      qa: [
        ['Would you like to stay with a host family or in a hotel? Why?', 'I would prefer a host family because I could practise English every day, and I could try home-cooked food too.'],
        ['Where do you usually go on holiday? Why?', 'We usually go to the beach because my parents love the sea, so it is relaxing for everyone.'],
        ['What do you like more: holidays with friends or with family? Why?', 'I like holidays with friends more because we have the same interests, so we can do exciting things together.'],
        ['What\'s better: a beach holiday or a city break? Why?', 'For me a city break is better, as I enjoy museums and old buildings. A beach holiday is a bit boring after two days.'],
        ['What\'s better: an adventure holiday or a language exchange? Why?', 'I think a language exchange is better because I improve my English and I learn about another culture at the same time.']
      ]
    },
    tips: [
      'Học theo cụm (go on day trips, try traditional food) thay vì từng từ lẻ; đọc to cả cụm 3 lần.',
      'Mỗi ngày kể 3 câu về kỳ nghỉ gần nhất của bạn bằng quá khứ đơn (went, saw, ate…), sau đó thêm 1 câu có because/so/as.',
      'Luyện 12 động từ bất quy tắc ở bảng ngữ pháp bằng cách chép mỗi động từ trong một câu ngắn.',
      'Lưu các từ chưa chắc vào Kho từ (nút “Lưu vào Kho từ”) để hệ thống nhắc ôn theo lịch.'
    ]
  };
  window.MINDSET = window.MINDSET || {}; window.MINDSET.u4 = U;
})();
