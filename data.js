window.DATA = {
  asOf: '2026년 12월',
  intro: {
    title: '시합 날짜에서 거꾸로 계획한다',
    body: '월드투어 선수의 한 해는 목표 대회에서 역산해 짜입니다. 겨울에 긴 저강도로 엔진을 키우고, 봄에 역치를 끌어올리고, 대회 5–8주 전 고지대 캠프로 마무리한 뒤, 마지막 1–2주는 양을 줄여 신선한 몸으로 출발선에 섭니다.',
    note: '주간 시간·거리·부하는 공개된 스트라바 기록과 코치 인터뷰에서 흔히 보이는 범위를 정리한 것으로, 그랜드 투어를 노리는 선수를 기준으로 한 일반적인 모습입니다. 선수와 팀마다 다릅니다.'
  },

  phases: [
    {
      name: '전환기', short: '전환', weeks: '2–4주', when: '10월 말–11월', goal: '몸과 머리를 완전히 쉬게 하기',
      hours: [0, 8], km: '0–200', tss: '0–300', dist: [100, 0, 0],
      points: [
        '시즌 마지막 레이스 뒤 2–3주는 자전거를 거의 타지 않습니다.',
        '러닝·하이킹·수영처럼 다른 운동으로 가볍게 움직입니다.',
        '이 시기에 체중이 1–3kg 느는 것은 계획된 일입니다.',
        '후반부에 근력 운동(스쿼트, 데드리프트)을 다시 시작합니다.'
      ],
      week: [
        ['월', '휴식', '–'], ['화', '헬스장 근력 운동', '1h'], ['수', '가벼운 라이딩 또는 러닝', '1h'],
        ['목', '휴식', '–'], ['금', '근력 운동', '1h'], ['토', '카페 라이딩 Z1', '2h'], ['일', '하이킹·휴식', '–']
      ]
    },
    {
      name: '베이스', short: '베이스', weeks: '8–12주', when: '11월 중순–1월', goal: '유산소 엔진과 지방 대사 키우기',
      hours: [18, 25], km: '500–750', tss: '700–1000', dist: [88, 10, 2],
      points: [
        '4–6시간 Z2 장거리가 중심입니다. 강도보다 시간이 중요합니다.',
        '12월·1월 팀 캠프(스페인 칼페, 마요르카 등)에서 주 25시간 이상을 쌓습니다.',
        '주 2회 근력 운동과 저케이던스 토크 훈련(50–60rpm)을 병행합니다.',
        '3주 부하 → 1주 회복의 블록 구조로 양을 조금씩 늘립니다.',
        '캠프 후반부터 템포·스윗스팟을 조금씩 섞기 시작합니다.'
      ],
      week: [
        ['월', '휴식 또는 회복 라이딩', '1h'], ['화', 'Z2 + 저케이던스 토크 4×8분', '4h'], ['수', 'Z2 장거리', '5h'],
        ['목', 'Z2 + 스프린트 6×10초', '3h'], ['금', '회복 라이딩 + 근력', '1.5h'], ['토', 'Z2 장거리, 긴 오르막 템포', '5.5h'], ['일', 'Z2 그룹 라이딩', '4h']
      ]
    },
    {
      name: '빌드', short: '빌드', weeks: '6–10주', when: '1월 말–3월', goal: '역치 파워와 반복 능력 끌어올리기',
      hours: [20, 28], km: '600–850', tss: '900–1200', dist: [80, 15, 5],
      points: [
        '주 2–3회 핵심 세션: 스윗스팟 3×20분, 역치 4×10분, 오버언더.',
        '나머지 날은 여전히 Z2입니다. 강한 날은 강하게, 쉬운 날은 쉽게.',
        '시즌 초 레이스(UAE 투어, 파리–니스 등)를 훈련의 일부로 씁니다.',
        '장거리 후반에 인터벌을 넣어 피로 상태의 파워(내구성)를 훈련합니다.',
        '레이스 블록 사이에는 회복 주간을 둡니다.'
      ],
      week: [
        ['월', '휴식', '–'], ['화', '역치 4×10분 (FTP 95–102%)', '4h'], ['수', 'Z2 장거리', '5h'],
        ['목', '스윗스팟 3×20분 + 스프린트', '4h'], ['금', '회복 라이딩', '1.5h'], ['토', '레이스 시뮬레이션: 4시간 후 역치 2×15분', '5.5h'], ['일', 'Z2 지구력', '4h']
      ]
    },
    {
      name: '고지대 캠프', short: '고지대', weeks: '2–3주', when: '대회 5–8주 전', goal: '적혈구량 증가와 긴 오르막 적응',
      hours: [22, 30], km: '600–900', tss: '1000–1400', dist: [85, 12, 3],
      points: [
        '테이데(테네리페), 시에라네바다, 리비뇨, 이졸라 2000, 안도라 등 해발 1,800–2,400m에서 숙박합니다.',
        '첫 3–5일은 적응 기간으로 Z2만 탑니다.',
        '이후 하루 4–6시간, 획득고도 3,000–5,000m의 산악 라이딩을 반복합니다.',
        '강한 인터벌은 산 아래로 내려가서 합니다(Live High, Train Low).',
        '그랜드 투어 주자는 시즌 중 2–3번 캠프를 갑니다.'
      ],
      week: [
        ['월', 'Z2 적응 라이딩', '3h'], ['화', '산악 Z2, 획득 3,000m', '5h'], ['수', '역치 클라임 3×20분 (저지대)', '5h'],
        ['목', '회복 라이딩', '1.5h'], ['금', '산악 Z2 + 템포 클라임', '6h'], ['토', '역치·VO2 혼합, 획득 4,500m', '6h'], ['일', 'Z2 지구력', '4h']
      ]
    },
    {
      name: '레이스 특화', short: '특화', weeks: '2–4주', when: '대회 2–5주 전', goal: '대회와 똑같은 강도에 몸 맞추기',
      hours: [18, 25], km: '550–750', tss: '900–1200', dist: [78, 12, 10],
      points: [
        'VO2max 5×5분, 30/30 인터벌, 어택 후 역치 유지 같은 대회형 세션.',
        '준비 대회(도피네, 투르 드 스위스 등)로 레이스 리듬을 찾습니다.',
        '모터 페이싱으로 레이스 속도와 케이던스를 재현합니다.',
        '타임트라이얼 바이크 세션을 주 1–2회 넣습니다.',
        '전체 양은 조금 줄이고 강도의 질을 높입니다.'
      ],
      week: [
        ['월', '휴식', '–'], ['화', 'VO2max 5×5분 (FTP 110–120%)', '3.5h'], ['수', 'Z2 장거리', '5h'],
        ['목', 'TT 바이크 역치 3×12분', '3h'], ['금', '회복 라이딩', '1.5h'], ['토', '모터 페이싱 + 레이스 시뮬레이션', '5h'], ['일', 'Z2 지구력', '4h']
      ]
    },
    {
      name: '테이퍼', short: '테이퍼', weeks: '1–2주', when: '대회 직전', goal: '피로는 빼고 날카로움은 유지',
      hours: [10, 15], km: '300–450', tss: '400–600', dist: [82, 8, 10],
      points: [
        '훈련량을 40–60% 줄이되 강도와 빈도는 유지합니다.',
        '인터벌은 짧고 날카롭게: 평소 세트 수의 절반 정도.',
        '대회 2일 전은 가볍게, 전날은 오프너(짧은 고강도)로 몸을 깨웁니다.',
        '탄수화물 섭취를 늘려 글리코겐을 채웁니다.',
        '이동·코스 답사·미디어 일정도 피로로 계산합니다.'
      ],
      week: [
        ['월', '휴식', '–'], ['화', '역치 2×8분 + VO2 2×3분', '2.5h'], ['수', 'Z2', '3h'],
        ['목', '회복 라이딩', '1h'], ['금', '코스 답사 Z2, 짧은 가속', '2h'], ['토', '오프너: 3×3분 + 3×30초', '1.5h'], ['일', '레이스', '🏁']
      ]
    },
    {
      name: '레이스', short: '레이스', weeks: '3주', when: '그랜드 투어 기준', goal: '21일 동안 회복하며 버티기',
      hours: [25, 30], km: '1,100–1,200', tss: '1500+', dist: [70, 20, 10],
      points: [
        '3주간 약 3,300–3,500km, 총 80–90시간을 탑니다.',
        '스테이지마다 3,500–6,000kJ를 쓰고, 시간당 탄수화물 90–120g을 먹습니다.',
        '휴식일에도 1–2시간을 타서 몸이 꺼지지 않게 합니다.',
        '대회가 끝나면 1주 회복 후 다음 목표를 위해 작은 주기를 다시 시작합니다.'
      ],
      week: [
        ['월', '휴식일 라이딩', '1.5h'], ['화', '평지 스테이지', '4.5h'], ['수', '중산간 스테이지', '4.5h'],
        ['목', '개인 타임트라이얼', '1h'], ['금', '산악 스테이지', '5h'], ['토', '산악 스테이지(정상 피니시)', '5.5h'], ['일', '구릉 스테이지', '4.5h']
      ]
    }
  ],

  principles: [
    ['쉬운 날은 정말 쉽게', '프로 훈련 시간의 80–90%는 대화가 가능한 Z1–2입니다. 고강도는 주 2–3회로 제한하고, 그날은 확실하게 강하게 탑니다. 중간 강도로 매일 애매하게 타는 것이 가장 흔한 아마추어의 실수입니다.'],
    ['3주 쌓고 1주 쉰다', '부하를 3주 동안 조금씩 올리고 4주째에 30–50% 줄여 몸이 적응할 시간을 줍니다. 체력은 훈련할 때가 아니라 회복할 때 올라갑니다.'],
    ['대회가 가까울수록 대회처럼', '멀리 있을 때는 일반적인 유산소 능력을, 가까워질수록 목표 대회의 오르막 길이·강도·자세(TT)에 맞춘 훈련을 합니다.'],
    ['피로한 상태의 파워가 진짜 실력', '요즘 팀들은 신선할 때의 20분 파워보다 2,000–3,000kJ를 쓴 뒤의 파워(내구성)를 봅니다. 그래서 긴 라이딩 후반에 인터벌을 넣습니다.'],
    ['먹는 것도 훈련', '훈련 중 시간당 탄수화물 90–120g 섭취가 표준이 되었습니다. 연료가 충분해야 다음 날도 질 높은 훈련을 할 수 있습니다.'],
    ['테이퍼는 양만 줄인다', '대회 전 2주 동안 훈련량을 40–60% 줄이되 강도와 빈도는 그대로 두는 방식이 연구와 현장 모두에서 가장 효과가 좋았습니다.']
  ],

  mySessions: [
    { name: '지구력 라이딩', phase: '베이스', desc: '대화 가능한 강도로 길게. 프로는 5–6시간, 직장인은 2–4시간으로.', pct: [60, 72], struct: '2–5시간' },
    { name: '스윗스팟', phase: '빌드', desc: '역치 바로 아래에서 길게 버티기.', pct: [88, 94], struct: '3×20분' },
    { name: '역치 클라임', phase: '빌드 · 고지대', desc: '긴 오르막에서 일정한 파워로. 휴식 5분.', pct: [95, 102], struct: '4×10분' },
    { name: '오버언더', phase: '빌드', desc: '2분 95% → 1분 110%를 반복. 어택에 반응하고 회복하는 능력.', pct: [95, 110], struct: '3×12분' },
    { name: 'VO2max', phase: '레이스 특화', desc: '숨이 턱에 차는 강도. 휴식은 인터벌과 같은 길이.', pct: [110, 120], struct: '5×5분' },
    { name: '피로 후 역치', phase: '빌드 · 특화', desc: 'Z2로 3시간을 탄 뒤 마지막에 실시. 내구성 훈련.', pct: [92, 100], struct: '2×15분' },
    { name: '오프너', phase: '테이퍼', desc: '대회 전날 몸을 깨우는 짧은 자극.', pct: [105, 130], struct: '3×3분 + 3×30초' }
  ],

  ridersNote: '스트라바에서 파워(와트)가 실제로 보이는 것을 확인한 월드투어 선수 8명입니다. 주간 수치는 해당 주의 공개 업로드를 합산한 표본이며, 선수가 모든 라이딩을 올렸다는 보장은 없습니다. 팀명은 해당 대회 당시 기준입니다.',

  taper: [
    { name: '데릭 지', race: '2024 도피네', peak: 31.6, last: 10.9 },
    { name: '파벨 시바코프', race: '2024 도피네', peak: 27.1, last: 11.8 },
    { name: '퓍 피터서', race: '2026 투르 팜므', peak: 25.5, last: 11.6 }
  ],

  riders: [
    {
      name: '데릭 지 (Derek Gee-West)', initials: 'DG', team: '이스라엘–프리미어 테크', type: 'GC 라이더', power: 'yes',
      target: '2024 크리테리움 뒤 도피네',
      strava: 'https://www.strava.com/pros/5571896',
      summary: '생애 첫 고지대 캠프(프랑스 이졸라 2000)에서 20일간 85시간을 타고, 일주일 뒤 도피네 종합 3위에 올랐습니다. 고지대 캠프가 어떻게 구성되는지 가장 자세히 볼 수 있는 사례입니다.',
      sessions: [
        { title: '캠프 정점 주간: 31시간 38분 / 908.6km', body: '이졸라 캠프 마지막 블록의 한 주 합계입니다.', src: 'v', url: 'https://www.strava.com/pros/5571896' },
        { title: '캠프 18일차: 5시간 40분, 162.9km', body: '평균 237W / 가중평균 295W. 20분 클라이밍 블록 3개(1분 500W → 2분 370W 오버언더), 마지막 블록은 20분 441W(6.1W/kg).', src: 'v', url: 'https://www.strava.com/activities/11493942138' },
        { title: '캠프 9일차: VO2max → 스윗스팟 4×15분', body: '400W, 402W, 405W로 세 번 한 뒤 마지막은 3분 545W에 이어 12분 430W, 15분 평균 453W(6.3W/kg).', src: 'a', url: 'https://velo.outsideonline.com/road/road-training/power-analysis-what-actually-happens-at-high-altitude-pro-training-camps' },
        { title: '캠프 19일차: 무산소 인터벌', body: '10분 블록으로 20/40초(720W/270W), 30/30초(570W/270W), 40/20초(500W/270W). 3일 훈련 + 1일 회복 리듬.', src: 'a', url: 'https://velo.outsideonline.com/road/road-training/power-analysis-what-actually-happens-at-high-altitude-pro-training-camps' }
      ],
      taper: '대회 주간은 출발 전까지 약 10시간 56분 / 334km로, 정점 주간의 3분의 1 수준까지 줄였습니다. 강한 훈련은 캠프 마지막 블록까지 유지한 뒤 양을 뺐습니다.'
    },
    {
      name: '파벨 시바코프 (Pavel Sivakov)', initials: 'PS', team: 'UAE 팀 에미레이츠', type: '클라이머', power: 'partial',
      target: '2024 크리테리움 뒤 도피네',
      strava: 'https://www.strava.com/pros/1808024',
      summary: '안도라에서 시에라네바다로 이어지는 고지대 블록을 "Sierra Nevada #18"처럼 번호를 붙여 매일 올렸습니다. 일부 라이딩은 와트를 숨깁니다.',
      sessions: [
        { title: '빌드 3주: 22시간 16분 → 22시간 54분 → 27시간 5분', body: '거리로는 753km → 683km → 878km. 3주에 걸쳐 부하를 올리는 전형적인 구조입니다.', src: 'v', url: 'https://www.strava.com/pros/1808024' },
        { title: '안도라 지구력: 4시간 10분, 147km, 획득 2,040m', body: '평균 274W / 가중평균 275W. 평균과 가중평균이 거의 같은, 아주 일정한 Z2 라이딩입니다.', src: 'v', url: 'https://www.strava.com/activities/11377324197' },
        { title: '시에라네바다 장거리: 6시간 2분, 186km, 획득 4,469m', body: '이 라이딩은 와트가 비공개입니다.', src: 'v', url: 'https://www.strava.com/activities/11503153336' }
      ],
      taper: '마지막 주는 대회 전까지 약 11시간 47분 / 343km. 대회 전날은 1시간 48분, 48.7km, 획득 1,011m로 짧게 탔습니다.'
    },
    {
      name: '퓍 피터서 (Puck Pieterse)', initials: 'PP', team: '페닉스–프리미어 테크', type: '로드 · MTB · 사이클로크로스', power: 'yes',
      target: '2026 투르 드 프랑스 팜므',
      strava: 'https://www.strava.com/pros/13755668',
      summary: 'MTB 레이스를 마친 뒤 라 플라뉴 고지대 캠프로 가서 투르 팜므를 준비했습니다. 4주간의 주간 합계가 교과서적인 빌드와 테이퍼를 보여 줍니다.',
      sessions: [
        { title: '대회 전 4주: 20시간 46분 → 25시간 31분 → 17시간 31분 → 11시간 35분', body: '거리로는 475km → 665km → 504km → 338km(스테이지 제외). 겨울 베이스 주간은 21시간 안팎(497–580km)이었습니다.', src: 'v', url: 'https://www.strava.com/pros/13755668' },
        { title: '라 플라뉴 캠프: 6시간, 150km', body: '가중평균 173W의 긴 산악 지구력 라이딩.', src: 'v', url: 'https://www.strava.com/activities/19388793585' },
        { title: '대회 6일 전: 3시간 57분, 122.6km', body: '평균 185W / 가중평균 220W. 양은 줄었지만 강도는 오히려 높습니다.', src: 'v', url: 'https://www.strava.com/activities/19485001081' },
        { title: '대회 전날 오프너: 1시간 25분, 35.7km', body: '평균 133W / 가중평균 155W, 순간 최대 900W. 전체는 가볍지만 짧고 강한 자극을 넣었습니다.', src: 'v', url: 'https://www.strava.com/activities/19539862243' }
      ],
      taper: '정점 주간 25시간 31분에서 2주에 걸쳐 11시간 35분으로, 약 55%를 줄였습니다.'
    },
    {
      name: '브랜든 맥널티 (Brandon McNulty)', initials: 'BM', team: 'UAE 팀 에미레이츠', type: '타임트라이얼 · GC', power: 'yes',
      target: '2022 트로페오 칼비아 (시즌 첫 레이스)',
      strava: 'https://www.strava.com/pros/1126469',
      summary: '겨울 베이스에서 시즌 첫 레이스까지의 흐름이 잘 보이는 사례입니다. 12월 주 15시간대에서 1월 마요르카 캠프 주 24시간까지 올린 뒤 레이스 우승으로 이어졌습니다.',
      sessions: [
        { title: '12월 베이스: 주 15시간 22분 / 531km', body: '다음 주도 15시간 45분 / 529km. 1월 정점은 24시간 26분 / 764km, 그 다음 주 18시간 52분 / 578km.', src: 'v', url: 'https://www.strava.com/pros/1126469' },
        { title: '오버언더: 4시간 37분, 148km, 획득 2,528m', body: '평균 224W / 가중평균 297W.', src: 'v', url: 'https://www.strava.com/activities/6512528341' },
        { title: '롱 템포: 5시간 5분, 149.5km, 획득 3,310m', body: '평균 292W / 가중평균 322W. 기사에 따르면 3×1시간을 360W 안팎으로 탔습니다.', src: 'v', url: 'https://www.strava.com/activities/6548633732' },
        { title: '마지막 강한 세션: 1시간 56분, 가중평균 347W', body: '10분 497W 뒤에 짧은 가속을 반복. 다른 날에는 3×20분을 420W 안팎으로.', src: 'a', url: 'https://velo.outsideonline.com/road/road-training/power-analysis-how-hard-does-brandon-mcnulty-train-in-the-winter' }
      ],
      taper: '레이스 직전 이틀은 합쳐서 약 4시간 24분 / 141km. 양은 줄이고, 정해진 날에만 강도를 유지했습니다.'
    },
    {
      name: '벤 힐리 (Ben Healy)', initials: 'BH', team: 'EF 에듀케이션–이지포스트', type: '브레이크어웨이 스페셜리스트', power: 'yes',
      target: '2025 투르 드 프랑스',
      strava: 'https://www.strava.com/pros/1754389',
      summary: '레이스 파워까지 그대로 공개하는 드문 선수입니다. 고지대 캠프에 더해 더위 적응 훈련에 집중했고, 2025 투르 6스테이지에서 독주로 우승했습니다.',
      sessions: [
        { title: '대회 전 주: 20시간 26분 / 641.5km', body: '대회 주간에는 출발 전까지 약 112km만 탔습니다.', src: 'v', url: 'https://www.strava.com/pros/1754389' },
        { title: '대회 전날 오프너: 1시간 55분, 63.9km', body: '평균 240W / 가중평균 270W.', src: 'v', url: 'https://www.strava.com/activities/15002946446' },
        { title: '참고 – 스테이지 우승 파일: 4시간 36분, 205.7km', body: '평균 266W / 가중평균 317W. 훈련이 아니라 레이스 기록입니다.', src: 'v', url: 'https://www.strava.com/activities/15070159524' },
        { title: '더위 적응 훈련', body: '더위에 약한 편이라 투르를 앞두고 열 적응에 큰 비중을 두었다고 밝혔습니다.', src: 'a', url: 'https://velo.outsideonline.com/road/road-racing/tour-de-france/training-in-painters-overalls-chasing-stages-ben-healy-poised-to-let-fly-in-first-tour-de-france' }
      ],
      taper: '주 20시간대에서 대회 주간 약 112km로 급격히 줄였습니다. 다만 공개된 기록이 테이퍼 전체를 담고 있는지는 확인하지 못했습니다.'
    },
    {
      name: '닐슨 파울리스 (Neilson Powless)', initials: 'NP', team: 'EF 에듀케이션–이지포스트', type: '클래식 라이더', power: 'yes',
      target: '2025 드바르스 도르 플란데런',
      strava: 'https://www.strava.com/pros/1557033',
      summary: '원데이 클래식을 준비하는 방식의 사례입니다. 1월에 젖산 테스트로 역치를 측정하고, 대회가 이어지는 봄에는 레이스 사이를 짧은 라이딩으로 채웁니다.',
      sessions: [
        { title: '대회 전 2주: 15시간 13분 → 20시간 27분', body: '거리로는 520km → 649km.', src: 'v', url: 'https://www.strava.com/pros/1557033' },
        { title: '대회 전날: 2시간, 64km', body: '평균 180W / 가중평균 204W. 대회 다음 날도 1시간 39분, 174W로 회복 라이딩.', src: 'v', url: 'https://www.strava.com/activities/14047313127' },
        { title: '1월 젖산 테스트 (모나코)', body: '같은 오르막에서 8단계: 6분 15초 255W로 시작해 마지막은 2분 58초 577W(8.7W/kg). 단계마다 1–2분 멈춰 젖산을 측정.', src: 'a', url: 'https://velo.outsideonline.com/road/surprising-new-training-techniques-pro-cyclists-are-using-2025/' }
      ],
      taper: '대회 주간에 드바르스와 플란데런이 함께 있어 훈련 테이퍼로 보기는 어렵습니다. 클래식 시즌에는 레이스 자체가 고강도 훈련 역할을 합니다.'
    },
    {
      name: '클로이 다이거트 (Chloé Dygert)', initials: 'CD', team: '캐니언–스램', type: '타임트라이얼', power: 'yes',
      target: '2023 세계선수권 개인 타임트라이얼',
      strava: 'https://www.strava.com/pros/8423781',
      summary: '타임트라이얼 대회 주간의 모습입니다. 훈련 업로드에는 파워가 보이지만 레이스 파일 자체는 확인되지 않았습니다. 대회 주간에는 코스 답사와 짧은 트레이너 세션만 탔습니다.',
      sessions: [
        { title: '코스 답사(스털링): 1시간 30분, 44.2km', body: '평균 193W.', src: 'v', url: 'https://www.strava.com/activities/9598758031' },
        { title: '대회 전날 트레이너: 32분', body: '평균 147W.', src: 'v', url: 'https://www.strava.com/activities/9612645842' },
        { title: '대회 당일 아침 트레이너: 30분', body: '평균 161W. 기사에 따르면 이 안에 6×30초를 약 260W로 넣었습니다.', src: 'v', url: 'https://www.strava.com/activities/9618380415' }
      ],
      taper: '대회 주간 공개 기록은 2시간 54분 / 44.1km뿐입니다. 베이스·빌드 기간의 주간 수치는 확인하지 못했습니다.'
    },
    {
      name: '로터 클라스 (Lotte Claes)', initials: 'LC', team: '페닉스–프리미어 테크', type: '로드 레이서', power: 'yes',
      target: '2026 투르 드 프랑스 팜므',
      strava: 'https://www.strava.com/pros/7974325',
      summary: '피터서와 같은 라 플라뉴 캠프에서 함께 탄 기록이 있습니다. 확인한 라이딩은 한 건입니다.',
      sessions: [
        { title: '라 플라뉴 캠프: 6시간 7분, 155km', body: '평균 177W / 가중평균 187W.', src: 'v', url: 'https://www.strava.com/activities/19389011390' }
      ],
      taper: ''
    }
  ],

  about: '월드투어 선수들이 스트라바에 공개한 훈련 기록과 코치·선수 인터뷰 기사를 바탕으로, 시합까지의 주기화 훈련을 정리한 학습용 앱입니다. 선수 탭의 수치는 2026년 12월에 Aside 브라우저로 스트라바에 로그인해 조사한 것이며, "스트라바에서 확인"과 "기사 인용"을 구분해 표시했습니다. 주기화 탭의 단계별 범위는 여러 선수의 기록과 훈련 과학 문헌을 종합한 일반적인 모습입니다. 데미 폴러링은 확인한 라이딩에서 와트가 보이지 않아 제외했습니다.',
  sources: [
    { title: 'Velo – 고지대 캠프 파워 분석 (데릭 지)', note: '이졸라 2000 캠프 20일의 일자별 세션과 파워.', url: 'https://velo.outsideonline.com/road/road-training/power-analysis-what-actually-happens-at-high-altitude-pro-training-camps' },
    { title: 'Velo – 맥널티의 겨울 훈련 파워 분석', note: '마요르카 캠프의 3×20분, 3×1시간 세션.', url: 'https://velo.outsideonline.com/road/road-training/power-analysis-how-hard-does-brandon-mcnulty-train-in-the-winter' },
    { title: 'Velo – 프로들의 새로운 훈련 기법 (2025)', note: '파울리스의 젖산 테스트 등.', url: 'https://velo.outsideonline.com/road/surprising-new-training-techniques-pro-cyclists-are-using-2025/' },
    { title: 'Velo – 다이거트 세계선수권 TT 파워 분석', note: '대회 당일 아침 워밍업 내용.', url: 'https://velo.outsideonline.com/road/road-racing/power-analysis-how-chloe-dygert-won-the-worlds-time-trial' },
    { title: 'BikeRadar – 벤 힐리 투르 스테이지 우승 파워', note: '205km 평균 266W.', url: 'https://www.bikeradar.com/news/ben-healy-shares-tour-de-france-stage-win-power-data' },
    { title: 'Puncheur – 시바코프 2024 레이스·훈련 파워 분석', note: '안도라 Z2 라이딩과 고지대 블록.', url: 'https://puncheur.blog/2025/01/13/pavel-sivakov-racing-and-training-power-analysis-2024' },
    { title: '페닉스–프리미어 테크 – 투르 팜므 2026 프리뷰', note: '피터서의 MTB → 고지대 캠프 일정.', url: 'https://www.fenix-premiertech.com/news/TDFF-2026-preview-pieterse' },
    { title: 'Bosquet 외 (2007), 테이퍼 메타분석', note: 'Medicine & Science in Sports & Exercise. 2주간 훈련량을 41–60% 줄이고 강도·빈도는 유지할 때 효과가 가장 컸다는 연구.', url: '' },
    { title: 'Seiler (2010), 지구력 선수의 강도 분포', note: 'International Journal of Sports Physiology and Performance. 엘리트 선수 훈련의 약 80%가 저강도라는 "양극화" 모델.', url: '' },
    { title: 'Allen & Coggan, Training and Racing with a Power Meter', note: '내 파워 탭의 FTP 기반 파워 존 구분.', url: '' }
  ]
};
