export const categories = [
  { id: 'clothing', name: '의류' },
  { id: 'accessories', name: '액세서리' },
  { id: 'bags', name: '가방' },
  { id: 'beauty', name: '화장품' },
  { id: 'device', name: '디바이스' },
];

export const celebrities = [
  { id: 'all', name: '전체보기' },
  { id: 'c1', name: '장원영' },
  { id: 'c2', name: '차은우' },
  { id: 'c3', name: '한소희' },
  { id: 'c4', name: '제니' },
  { id: 'c5', name: '카리나' },
];

export const products = [
  {
    id: 'p1',
    name: '장원영 공항패션 핑크 가디건',
    categoryId: 'clothing',
    celebrityId: 'c1',
    brand: 'Miu Miu',
    price: '1,200,000원',
    image: 'https://i.pinimg.com/736x/84/8f/30/848f303273e936c5356976ce24205562.jpg',
    additionalInfo: '2023년 10월 파리 출국 공항 패션 착용',
    hashtags: ['#장원영', '#가디건', '#미우미우', '#공항패션'],
    links: [{ name: '공식 홈페이지', url: '#' }, { name: '무신사', url: '#' }],
    otherInfo: '현재 공식 홈페이지 품절, 일부 편집샵 구매 가능',
    date: '2023-10-01'
  },
  {
    id: 'p2',
    name: '차은우 데일리 실버 목걸이',
    categoryId: 'accessories',
    celebrityId: 'c2',
    brand: 'BVLGARI',
    price: '850,000원',
    image: 'https://i.pinimg.com/736x/21/53/b7/2153b708e330a85011f0868f0b784a9f.jpg',
    additionalInfo: '인스타그램 일상 사진에서 자주 착용하는 애착템',
    hashtags: ['#차은우', '#목걸이', '#불가리', '#남친룩'],
    links: [{ name: '공식 홈페이지', url: '#' }],
    otherInfo: '남녀공용으로 착용하기 좋은 심플한 디자인',
    date: '2023-10-05'
  },
  {
    id: 'p3',
    name: '한소희 화보 속 레드 립스틱',
    categoryId: 'beauty',
    celebrityId: 'c3',
    brand: 'Dior Beauty',
    price: '55,000원',
    image: 'https://i.pinimg.com/736x/4f/98/51/4f9851608674c1df245789f2a7251e39.jpg',
    additionalInfo: '엘르 11월호 화보 메인 컬러',
    hashtags: ['#한소희', '#립스틱', '#디올', '#레드립'],
    links: [{ name: '세포라', url: '#' }, { name: '올리브영', url: '#' }],
    otherInfo: '매트한 마무리감, 지속력 우수',
    date: '2023-10-10'
  },
  {
    id: 'p4',
    name: '제니 유튜브 브이로그 헤드폰',
    categoryId: 'device',
    celebrityId: 'c4',
    brand: 'Apple',
    price: '769,000원',
    image: 'https://i.pinimg.com/736x/11/49/7c/11497cd754948a47294b0559e3a6a957.jpg',
    additionalInfo: '유튜브 브이로그 도쿄 여행편 착용',
    hashtags: ['#제니', '#에어팟맥스', '#헤드폰', '#애플'],
    links: [{ name: 'Apple 공식홈', url: '#' }, { name: '쿠팡', url: '#' }],
    otherInfo: '실버 색상 착용',
    date: '2023-10-12'
  },
  {
    id: 'p5',
    name: '카리나 연습실 크롭 후드티',
    categoryId: 'clothing',
    celebrityId: 'c5',
    brand: 'Supreme',
    price: '250,000원',
    image: 'https://i.pinimg.com/736x/b7/99/33/b79933905939103dcb499bdf4ee7708c.jpg',
    additionalInfo: '안무 연습 영상 착용',
    hashtags: ['#카리나', '#슈프림', '#후드티', '#연습실룩'],
    links: [{ name: 'KREAM', url: '#' }],
    otherInfo: '오버핏으로 연출',
    date: '2023-10-15'
  }
];
