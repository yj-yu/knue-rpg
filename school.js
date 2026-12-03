/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start 는 청람대로 정문을 막 들어선 자리, yaw 는 캠퍼스 안쪽(동북동)을 본다. */
window.SCHOOL = {
 "id": "knue",
 "short": [
  "교원대",
  "KNUE"
 ],
 "full": [
  "한국교원대학교",
  "Korea National University of Education"
 ],
 "campus": [
  "청주캠퍼스",
  "Cheongju campus"
 ],
 "start": [
  -330,
  322
 ],
 "yaw": 2.03,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "청람 잔디밭 단골",
   "Cheongnam Lawn Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "교육 실습 완주자",
   "Teaching Practicum Finisher"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "교원대 전설",
   "KNUE Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lab",
   "t": [
    "연구동 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "복지관과 학생회관에서 밥 먹기",
    "Eat at Bokji Hall and the Student Center"
   ],
   "rx": "^(복지관|학생회관)$",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "teach",
   "t": [
    "교육박물관과 유아교육원 둘러보기",
    "Visit the Education Museum and the early childhood institute"
   ],
   "rx": "^(교육박물관|유아교육원)$",
   "goal": 2,
   "xp": 90
  },
  {
   "id": "club",
   "t": [
    "학생회관이나 체육관 들르기",
    "Drop by the student center or gym"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 3곳",
    "3 admin buildings"
   ],
   "kind": "admin",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "qsci",
   "t": [
    "자연과학 건물 4곳",
    "4 natural science buildings"
   ],
   "rx": "자연과학|과학관|생명|화학|물리",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "qarts",
   "t": [
    "예술, 체육 건물 4곳",
    "4 arts and sports buildings"
   ],
   "rx": "예술|음악|미술|디자인|체육관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "qedu",
   "t": [
    "사범, 교육 건물 5곳",
    "5 education buildings"
   ],
   "rx": "사범|교육",
   "goal": 5,
   "xp": 125
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#005baa");
document.documentElement.style.setProperty("--c2", "#8dc63f");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#0071b9",
  "accent": "#ffd166"
 },
 "mascot": {
  "kind": "blob",
  "hat": "candle",
  "body": "#0071b9",
  "scarf": "#ffffff",
  "accent": "#ffd166",
  "name": [
   "청라미",
   "Cheongrami"
  ],
  "about": [
   "청라미는 촛불 모자를 쓰고 ㄱ, ㅇ 모양 뿔을 단 교원대의 파란 마스코트예요. 개교 40주년에 태어났어요.",
   "Cheongrami is KNUE's blue mascot with a candle hat and horns shaped like ㄱ and ㅇ, born for the 40th anniversary."
  ],
  "source": "https://www.knue.ac.kr/pr/selectBbsNttView.do?key=1416&bbsNo=43&nttNo=72654",
  "emoji": "🕯️"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "arch", "at": [-348.6, 335.3], "name": ["한국교원대학교 정문", "KNUE Main Gate"], "plate": ["한국교원대학교", "KOREA NATIONAL UNIVERSITY OF EDUCATION"], "about": ["한국교원대학교 정문. 학교 이름판 아래로 오늘도 많은 사람이 드나들어요.", "KNUE Main Gate. Plenty of people pass under the school sign every day."]},
 {"id": "back", "kind": "gate", "style": "frame", "at": [-128, -607.7], "name": ["한국교원대학교 후문", "KNUE Back Gate"], "plate": ["한국교원대학교", "KNUE"], "about": ["기숙사 쪽 후문. 밤에 간식 사러 나가는 길이에요.", "The back gate by the dorms, the route for late-night snack runs."]},
 {"id": "mascot", "kind": "animal", "at": [-300, 300]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["hq", "대학본부", "Administration Building", "대학본부", null, 3.5],
    ["lib", "도서관", "Library", "도서관(미래관)", null, 3.5],
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["arts", "교양학관", "Liberal Arts Building", "교양학관", null, 3.5],
    ["edu", "종합교육관", "General Education Building", "종합교육관", null, 3.5],
    ["grad", "대학원관", "Graduate Schools", "대학원관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["올갱이국", "River snail soup", "🍲", 1.13, 180], ["청주식 삼겹살 덮밥", "Cheongju pork belly bowl", "🥓", 1.15, 140]];
