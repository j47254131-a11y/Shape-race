// =====================================================================
// Shape Race! 사각형 탐험대 · 초등 4-2 수학 4단원 '사각형' 문제 데이터
// =====================================================================

const TOPICS = [
  { id: 'perpendicular', label: '수직과 수선', icon: '⊥' },
  { id: 'parallel', label: '평행과 평행선', icon: '∥' },
  { id: 'distance', label: '평행선 사이의 거리', icon: '📏' },
  { id: 'trapezoid', label: '사다리꼴', icon: '⏢' },
  { id: 'parallelogram', label: '평행사변형', icon: '▱' },
  { id: 'rhombus', label: '마름모', icon: '◇' },
  { id: 'quadrilaterals', label: '여러 가지 사각형', icon: '▭' }
];

// SVG 도형 헬퍼: 뷰포트 320x180, 꼭짓점/직각/평행/거리 선분 선명 표시
function svgWrap(inner) {
  return `<svg viewBox="0 0 320 180" width="100%" style="max-width:320px;height:auto;display:block;margin:0 auto" role="img" aria-label="사각형 탐험대 수학 도형">${inner}</svg>`;
}
function rightAngle(x, y, dx1, dy1, dx2, dy2, size = 12, color = '#E04878') {
  const p1x = x + dx1 * size, p1y = y + dy1 * size;
  const p2x = x + dx2 * size, p2y = y + dy2 * size;
  const cx = p1x + dx2 * size, cy = p1y + dy2 * size;
  return `<polyline points="${p1x},${p1y} ${cx},${cy} ${p2x},${p2y}" fill="none" stroke="${color}" stroke-width="2.4"/>`;
}
function pt(x, y, label, lx, ly) {
  return `<circle cx="${x}" cy="${y}" r="4.5" fill="#2B234A"/>` +
    (label ? `<text x="${lx}" y="${ly}" font-size="16" font-weight="700" fill="#2B234A" text-anchor="middle" dominant-baseline="central">${label}</text>` : '');
}

const QUESTIONS = [
  // 1. 수직과 수선
  {
    id: 'q01',
    topic: 'perpendicular',
    type: '수직인 관계 찾기',
    label: '수직과 수선',
    text: '두 직선 가와 나가 이루는 각의 크기는 얼마일까요? 서로 수직으로 만나고 있어요.',
    svg: svgWrap(`
      <line x1="160" y1="22" x2="160" y2="158" stroke="#6D4AFF" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="65" y1="100" x2="255" y2="100" stroke="#2B234A" stroke-width="3.5" stroke-linecap="round"/>
      ${rightAngle(160, 100, 0, -1, 1, 0, 14, '#E04878')}
      <text x="176" y="34" font-size="16" font-weight="700" fill="#6D4AFF">직선 가</text>
      <text x="234" y="88" font-size="16" font-weight="700" fill="#2B234A">직선 나</text>
    `),
    options: [
      { value: '90°', text: '90°' },
      { value: '45°', text: '45°' },
      { value: '120°', text: '120°' },
      { value: '180°', text: '180°' }
    ],
    answer: '90°'
  },
  {
    id: 'q02',
    topic: 'perpendicular',
    type: '수직인 관계 찾기',
    label: '수직과 수선',
    text: '직선 다에 수직인 직선은 어느 것일까요?',
    svg: svgWrap(`
      <line x1="45" y1="126" x2="275" y2="126" stroke="#2B234A" stroke-width="3.5"/>
      <line x1="115" y1="24" x2="115" y2="162" stroke="#E04878" stroke-width="3.5"/>
      <line x1="215" y1="30" x2="245" y2="160" stroke="#5CC7A8" stroke-width="3.5"/>
      ${rightAngle(115, 126, 0, -1, 1, 0, 13, '#E04878')}
      <text x="256" y="115" font-size="15" font-weight="700" fill="#2B234A">직선 다</text>
      <text x="95" y="38" font-size="15" font-weight="700" fill="#E04878">직선 라</text>
      <text x="234" y="42" font-size="15" font-weight="700" fill="#2B8A6E">직선 마</text>
    `),
    options: [
      { value: '직선 라', text: '직선 라' },
      { value: '직선 마', text: '직선 마' },
      { value: '둘 다 맞아요', text: '둘 다 맞아요' },
      { value: '없어요', text: '없어요' }
    ],
    answer: '직선 라'
  },
  {
    id: 'q03',
    topic: 'perpendicular',
    type: '빈칸 채우기',
    label: '수직과 수선',
    text: '두 직선이 만나서 이루는 각이 직각일 때, 두 직선은 서로 (   )이라고 합니다.',
    svg: svgWrap(`
      <line x1="80" y1="90" x2="240" y2="90" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="160" y1="25" x2="160" y2="155" stroke="#F59E0B" stroke-width="3.5"/>
      ${rightAngle(160, 90, 0, -1, -1, 0, 14, '#E04878')}
    `),
    options: [
      { value: '수직', text: '수직' },
      { value: '평행', text: '평행' },
      { value: '대각선', text: '대각선' },
      { value: '마주 보는 변', text: '마주 보는 변' }
    ],
    answer: '수직'
  },
  {
    id: 'q04',
    topic: 'perpendicular',
    type: '참과 거짓',
    label: '수직과 수선',
    text: '두 직선이 서로 수직일 때, 한 직선을 다른 직선에 대한 수선이라고 합니다.',
    svg: svgWrap(`
      <line x1="50" y1="110" x2="270" y2="110" stroke="#2B234A" stroke-width="3.5"/>
      <line x1="160" y1="25" x2="160" y2="155" stroke="#6D4AFF" stroke-width="3.5"/>
      ${rightAngle(160, 110, 0, -1, 1, 0, 14, '#E04878')}
      <text x="194" y="45" font-size="15" font-weight="700" fill="#6D4AFF">수선</text>
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '참 (맞아요)'
  },

  // 2. 평행과 평행선
  {
    id: 'q05',
    topic: 'parallel',
    type: '평행한 변 찾기',
    label: '평행과 평행선',
    text: '직선 가와 서로 평행한 직선은 어느 것일까요?',
    svg: svgWrap(`
      <line x1="55" y1="45" x2="265" y2="45" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="55" y1="105" x2="265" y2="105" stroke="#5CC7A8" stroke-width="3.5"/>
      <line x1="85" y1="22" x2="235" y2="162" stroke="#E04878" stroke-width="3.5"/>
      <text x="242" y="34" font-size="15" font-weight="700" fill="#6D4AFF">직선 가</text>
      <text x="242" y="94" font-size="15" font-weight="700" fill="#2B8A6E">직선 나</text>
      <text x="238" y="150" font-size="15" font-weight="700" fill="#E04878">직선 다</text>
    `),
    options: [
      { value: '직선 나', text: '직선 나' },
      { value: '직선 다', text: '직선 다' },
      { value: '직선 가 자신', text: '직선 가 자신' },
      { value: '없어요', text: '없어요' }
    ],
    answer: '직선 나'
  },
  {
    id: 'q06',
    topic: 'parallel',
    type: '참과 거짓',
    label: '평행과 평행선',
    text: '한 직선에 수직인 두 직선은 서로 평행합니다.',
    svg: svgWrap(`
      <line x1="45" y1="138" x2="275" y2="138" stroke="#2B234A" stroke-width="3.5"/>
      <line x1="105" y1="25" x2="105" y2="155" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="215" y1="25" x2="215" y2="155" stroke="#6D4AFF" stroke-width="3.5"/>
      ${rightAngle(105, 138, 0, -1, 1, 0, 12, '#E04878')}
      ${rightAngle(215, 138, 0, -1, 1, 0, 12, '#E04878')}
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '참 (맞아요)'
  },
  {
    id: 'q07',
    topic: 'parallel',
    type: '빈칸 채우기',
    label: '평행과 평행선',
    text: '서로 만나지 않는 두 직선을 (   )이라고 합니다.',
    svg: svgWrap(`
      <line x1="50" y1="58" x2="270" y2="58" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="50" y1="122" x2="270" y2="122" stroke="#6D4AFF" stroke-width="3.5"/>
    `),
    options: [
      { value: '평행선', text: '평행선' },
      { value: '수선', text: '수선' },
      { value: '예각', text: '예각' },
      { value: '둔각', text: '둔각' }
    ],
    answer: '평행선'
  },
  {
    id: 'q08',
    topic: 'parallel',
    type: '평행한 변 찾기',
    label: '평행과 평행선',
    text: '그림에서 평행선을 이루는 직선은 몇 쌍일까요?',
    svg: svgWrap(`
      <line x1="50" y1="38" x2="270" y2="38" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="50" y1="88" x2="270" y2="88" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="50" y1="142" x2="270" y2="142" stroke="#F59E0B" stroke-width="3.5"/>
    `),
    options: [
      { value: '1쌍', text: '1쌍' },
      { value: '2쌍', text: '2쌍' },
      { value: '3쌍', text: '3쌍' },
      { value: '0쌍', text: '0쌍' }
    ],
    answer: '1쌍'
  },

  // 3. 평행선 사이의 거리
  {
    id: 'q09',
    topic: 'distance',
    type: '평행선 사이의 거리',
    label: '평행선 사이의 거리',
    text: '두 평행선 사이의 거리를 나타내는 선분은 어느 것일까요?',
    svg: svgWrap(`
      <line x1="35" y1="42" x2="285" y2="42" stroke="#2B234A" stroke-width="3.5"/>
      <line x1="35" y1="138" x2="285" y2="138" stroke="#2B234A" stroke-width="3.5"/>
      <line x1="125" y1="42" x2="125" y2="138" stroke="#E04878" stroke-width="4"/>
      <line x1="210" y1="42" x2="255" y2="138" stroke="#5CC7A8" stroke-width="3.5" stroke-dasharray="6,4"/>
      ${rightAngle(125, 42, 0, 1, 1, 0, 12, '#E04878')}
      ${rightAngle(125, 138, 0, -1, 1, 0, 12, '#E04878')}
      <text x="102" y="94" font-size="16" font-weight="700" fill="#E04878">선분 ㄱ</text>
      <text x="255" y="94" font-size="16" font-weight="700" fill="#2B8A6E">선분 ㄴ</text>
    `),
    options: [
      { value: '선분 ㄱ', text: '선분 ㄱ' },
      { value: '선분 ㄴ', text: '선분 ㄴ' },
      { value: '둘 다 맞아요', text: '둘 다 맞아요' },
      { value: '알 수 없어요', text: '알 수 없어요' }
    ],
    answer: '선분 ㄱ'
  },
  {
    id: 'q10',
    topic: 'distance',
    type: '평행선 사이의 거리',
    label: '평행선 사이의 거리',
    text: '두 평행선 사이의 거리는 몇 cm일까요?',
    svg: svgWrap(`
      <line x1="45" y1="45" x2="275" y2="45" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="45" y1="135" x2="275" y2="135" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="160" y1="45" x2="160" y2="135" stroke="#E04878" stroke-width="3.5"/>
      ${rightAngle(160, 45, 0, 1, 1, 0, 12, '#E04878')}
      ${rightAngle(160, 135, 0, -1, 1, 0, 12, '#E04878')}
      <text x="196" y="96" font-size="18" font-weight="700" fill="#E04878">5 cm</text>
    `),
    options: [
      { value: '5 cm', text: '5 cm' },
      { value: '10 cm', text: '10 cm' },
      { value: '15 cm', text: '15 cm' },
      { value: '20 cm', text: '20 cm' }
    ],
    answer: '5 cm'
  },
  {
    id: 'q11',
    topic: 'distance',
    type: '빈칸 채우기',
    label: '평행선 사이의 거리',
    text: '평행선 사이의 거리는 두 평행선에 (   )인 선분의 길이입니다.',
    svg: svgWrap(`
      <line x1="50" y1="48" x2="270" y2="48" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="50" y1="132" x2="270" y2="132" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="160" y1="48" x2="160" y2="132" stroke="#E04878" stroke-width="3.5"/>
      ${rightAngle(160, 132, 0, -1, 1, 0, 13, '#E04878')}
    `),
    options: [
      { value: '수직', text: '수직' },
      { value: '평행', text: '평행' },
      { value: '기울어진', text: '기울어진' },
      { value: '짧은', text: '짧은' }
    ],
    answer: '수직'
  },
  {
    id: 'q12',
    topic: 'distance',
    type: '참과 거짓',
    label: '평행선 사이의 거리',
    text: '두 평행선 사이에서 어디에 수선을 그어도 평행선 사이의 거리는 같아요.',
    svg: svgWrap(`
      <line x1="40" y1="46" x2="280" y2="46" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="40" y1="134" x2="280" y2="134" stroke="#6D4AFF" stroke-width="3.5"/>
      <line x1="95" y1="46" x2="95" y2="134" stroke="#5CC7A8" stroke-width="3.5"/>
      <line x1="225" y1="46" x2="225" y2="134" stroke="#5CC7A8" stroke-width="3.5"/>
      ${rightAngle(95, 134, 0, -1, 1, 0, 11, '#E04878')}
      ${rightAngle(225, 134, 0, -1, 1, 0, 11, '#E04878')}
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '참 (맞아요)'
  },

  // 4. 사다리꼴
  {
    id: 'q13',
    topic: 'trapezoid',
    type: '도형 이름 맞히기',
    label: '사다리꼴',
    text: '평행한 변이 한 쌍 있는 이 사각형의 이름은 무엇일까요?',
    svg: svgWrap(`
      <polygon points="105,36 215,36 265,144 55,144" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="105" y1="36" x2="215" y2="36" stroke="#E04878" stroke-width="4.5"/>
      <line x1="55" y1="144" x2="265" y2="144" stroke="#E04878" stroke-width="4.5"/>
      ${pt(105, 36)} ${pt(215, 36)} ${pt(265, 144)} ${pt(55, 144)}
    `),
    options: [
      { value: '사다리꼴', text: '사다리꼴' },
      { value: '평행사변형', text: '평행사변형' },
      { value: '마름모', text: '마름모' },
      { value: '직사각형', text: '직사각형' }
    ],
    answer: '사다리꼴'
  },
  {
    id: 'q14',
    topic: 'trapezoid',
    type: '평행한 변 찾기',
    label: '사다리꼴',
    text: '사다리꼴에서 서로 평행한 변은 몇 쌍일까요?',
    svg: svgWrap(`
      <polygon points="115,38 205,38 255,142 65,142" fill="#FFF7E0" stroke="#D98200" stroke-width="3.5" stroke-linejoin="round"/>
      ${pt(115, 38)} ${pt(205, 38)} ${pt(255, 142)} ${pt(65, 142)}
    `),
    options: [
      { value: '1쌍', text: '1쌍' },
      { value: '2쌍', text: '2쌍' },
      { value: '3쌍', text: '3쌍' },
      { value: '0쌍', text: '0쌍' }
    ],
    answer: '1쌍'
  },
  {
    id: 'q15',
    topic: 'trapezoid',
    type: '도형 이름 맞히기',
    label: '사다리꼴',
    text: '방향을 돌려 놓아도 평행한 변이 한 쌍 있는 사다리꼴은 어느 것일까요?',
    svg: svgWrap(`
      <polygon points="75,32 165,62 165,122 75,152" fill="#E8F9F4" stroke="#2B8A6E" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="75" y1="32" x2="75" y2="152" stroke="#E04878" stroke-width="4.5"/>
      <line x1="165" y1="62" x2="165" y2="122" stroke="#E04878" stroke-width="4.5"/>
      <text x="232" y="92" font-size="16" font-weight="700" fill="#2B8A6E" text-anchor="middle">세로로 놓인\n사다리꼴</text>
    `),
    options: [
      { value: '사다리꼴', text: '사다리꼴' },
      { value: '정사각형', text: '정사각형' },
      { value: '마름모', text: '마름모' },
      { value: '평행사변형', text: '평행사변형' }
    ],
    answer: '사다리꼴'
  },
  {
    id: 'q16',
    topic: 'trapezoid',
    type: '참과 거짓',
    label: '사다리꼴',
    text: '사다리꼴은 마주 보는 두 쌍의 변이 모두 평행해야 합니다.',
    svg: svgWrap(`
      <polygon points="110,40 210,40 255,140 65,140" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3.5"/>
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '거짓 (아니에요)'
  },

  // 5. 평행사변형
  {
    id: 'q17',
    topic: 'parallelogram',
    type: '도형 이름 맞히기',
    label: '평행사변형',
    text: '마주 보는 두 쌍의 변이 서로 평행한 이 사각형의 이름은 무엇일까요?',
    svg: svgWrap(`
      <polygon points="100,42 250,42 220,138 70,138" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="100" y1="42" x2="250" y2="42" stroke="#E04878" stroke-width="4"/>
      <line x1="70" y1="138" x2="220" y2="138" stroke="#E04878" stroke-width="4"/>
      <line x1="100" y1="42" x2="70" y2="138" stroke="#2B8A6E" stroke-width="4"/>
      <line x1="250" y1="42" x2="220" y2="138" stroke="#2B8A6E" stroke-width="4"/>
      ${pt(100, 42)} ${pt(250, 42)} ${pt(220, 138)} ${pt(70, 138)}
    `),
    options: [
      { value: '평행사변형', text: '평행사변형' },
      { value: '사다리꼴', text: '사다리꼴' },
      { value: '직사각형', text: '직사각형' },
      { value: '정사각형', text: '정사각형' }
    ],
    answer: '평행사변형'
  },
  {
    id: 'q18',
    topic: 'parallelogram',
    type: '평행한 변 찾기',
    label: '평행사변형',
    text: '평행사변형에서 서로 평행한 변은 몇 쌍일까요?',
    svg: svgWrap(`
      <polygon points="110,40 245,40 210,140 75,140" fill="#FFF0F5" stroke="#E04878" stroke-width="3.5" stroke-linejoin="round"/>
      ${pt(110, 40)} ${pt(245, 40)} ${pt(210, 140)} ${pt(75, 140)}
    `),
    options: [
      { value: '2쌍', text: '2쌍' },
      { value: '1쌍', text: '1쌍' },
      { value: '3쌍', text: '3쌍' },
      { value: '4쌍', text: '4쌍' }
    ],
    answer: '2쌍'
  },
  {
    id: 'q19',
    topic: 'parallelogram',
    type: '사각형의 성질 찾기',
    label: '평행사변형',
    text: '평행사변형에서 마주 보는 변의 길이는 어떻게 될까요?',
    svg: svgWrap(`
      <polygon points="95,44 240,44 225,136 80,136" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3.5"/>
      <text x="167" y="32" font-size="15" font-weight="700" fill="#6D4AFF" text-anchor="middle">8 cm</text>
      <text x="152" y="156" font-size="15" font-weight="700" fill="#6D4AFF" text-anchor="middle">8 cm</text>
      <text x="56" y="94" font-size="15" font-weight="700" fill="#2B8A6E" text-anchor="middle">5 cm</text>
      <text x="260" y="94" font-size="15" font-weight="700" fill="#2B8A6E" text-anchor="middle">5 cm</text>
    `),
    options: [
      { value: '길이가 같아요', text: '길이가 같아요' },
      { value: '항상 달라요', text: '항상 달라요' },
      { value: '항상 0 cm예요', text: '항상 0 cm예요' },
      { value: '알 수 없어요', text: '알 수 없어요' }
    ],
    answer: '길이가 같아요'
  },
  {
    id: 'q20',
    topic: 'parallelogram',
    type: '참과 거짓',
    label: '평행사변형',
    text: '평행사변형은 평행한 변이 한 쌍만 있는 사각형입니다.',
    svg: svgWrap(`
      <polygon points="105,42 245,42 215,138 75,138" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3.5"/>
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '거짓 (아니에요)'
  },

  // 6. 마름모
  {
    id: 'q21',
    topic: 'rhombus',
    type: '도형 이름 맞히기',
    label: '마름모',
    text: '네 변의 길이가 모두 같은 이 사각형의 이름은 무엇일까요?',
    svg: svgWrap(`
      <polygon points="160,24 235,90 160,156 85,90" fill="#FFF7E0" stroke="#D98200" stroke-width="3.5" stroke-linejoin="round"/>
      <text x="112" y="54" font-size="14" font-weight="700" fill="#D98200">6cm</text>
      <text x="208" y="54" font-size="14" font-weight="700" fill="#D98200">6cm</text>
      <text x="208" y="136" font-size="14" font-weight="700" fill="#D98200">6cm</text>
      <text x="112" y="136" font-size="14" font-weight="700" fill="#D98200">6cm</text>
      ${pt(160, 24)} ${pt(235, 90)} ${pt(160, 156)} ${pt(85, 90)}
    `),
    options: [
      { value: '마름모', text: '마름모' },
      { value: '사다리꼴', text: '사다리꼴' },
      { value: '직사각형', text: '직사각형' },
      { value: '평행사변형', text: '평행사변형' }
    ],
    answer: '마름모'
  },
  {
    id: 'q22',
    topic: 'rhombus',
    type: '사각형의 성질 찾기',
    label: '마름모',
    text: '한 변의 길이가 7 cm인 마름모의 네 변의 길이의 합은 얼마일까요?',
    svg: svgWrap(`
      <polygon points="160,26 232,90 160,154 88,90" fill="#FFF7E0" stroke="#D98200" stroke-width="3.5"/>
      <text x="160" y="94" font-size="16" font-weight="700" fill="#2B234A" text-anchor="middle">한 변 7 cm</text>
    `),
    options: [
      { value: '28 cm', text: '28 cm' },
      { value: '14 cm', text: '14 cm' },
      { value: '21 cm', text: '21 cm' },
      { value: '49 cm', text: '49 cm' }
    ],
    answer: '28 cm'
  },
  {
    id: 'q23',
    topic: 'rhombus',
    type: '도형 이름 맞히기',
    label: '마름모',
    text: '네 변의 길이가 5 cm로 모두 같지만 네 각이 직각은 아닌 사각형은 무엇일까요?',
    svg: svgWrap(`
      <polygon points="110,36 220,36 210,144 100,144" fill="#FFF0F5" stroke="#E04878" stroke-width="3.5"/>
      <text x="165" y="94" font-size="15" font-weight="700" fill="#E04878" text-anchor="middle">네 변 모두 5 cm</text>
    `),
    options: [
      { value: '마름모', text: '마름모' },
      { value: '정사각형', text: '정사각형' },
      { value: '직사각형', text: '직사각형' },
      { value: '사다리꼴', text: '사다리꼴' }
    ],
    answer: '마름모'
  },
  {
    id: 'q24',
    topic: 'rhombus',
    type: '참과 거짓',
    label: '마름모',
    text: '마름모는 마주 보는 두 쌍의 변이 서로 평행합니다.',
    svg: svgWrap(`
      <polygon points="160,26 232,90 160,154 88,90" fill="#FFF7E0" stroke="#D98200" stroke-width="3.5"/>
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '참 (맞아요)'
  },

  // 7. 여러 가지 사각형 (기본 선택 6개 포함)
  {
    id: 'q25',
    topic: 'quadrilaterals',
    type: '도형 이름 맞히기',
    label: '여러 가지 사각형',
    text: '네 각이 모두 직각이고, 마주 보는 두 변의 길이가 같은 이 사각형의 이름은 무엇일까요?',
    svg: svgWrap(`
      <rect x="75" y="42" width="170" height="96" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3.5"/>
      ${rightAngle(75, 42, 1, 0, 0, 1, 12, '#E04878')}
      ${rightAngle(245, 42, -1, 0, 0, 1, 12, '#E04878')}
      ${rightAngle(75, 138, 1, 0, 0, -1, 12, '#E04878')}
      ${rightAngle(245, 138, -1, 0, 0, -1, 12, '#E04878')}
      ${pt(75, 42)} ${pt(245, 42)} ${pt(75, 138)} ${pt(245, 138)}
    `),
    options: [
      { value: '직사각형', text: '직사각형' },
      { value: '정사각형', text: '정사각형' },
      { value: '사다리꼴', text: '사다리꼴' },
      { value: '마름모', text: '마름모' }
    ],
    answer: '직사각형'
  },
  {
    id: 'q26',
    topic: 'quadrilaterals',
    type: '도형 이름 맞히기',
    label: '여러 가지 사각형',
    text: '네 변의 길이가 모두 같고, 네 각이 모두 직각인 이 사각형의 이름은 무엇일까요?',
    svg: svgWrap(`
      <rect x="108" y="38" width="104" height="104" fill="#E8F9F4" stroke="#2B8A6E" stroke-width="3.5"/>
      ${rightAngle(108, 38, 1, 0, 0, 1, 12, '#E04878')}
      ${rightAngle(212, 38, -1, 0, 0, 1, 12, '#E04878')}
      ${rightAngle(108, 142, 1, 0, 0, -1, 12, '#E04878')}
      ${rightAngle(212, 142, -1, 0, 0, -1, 12, '#E04878')}
      ${pt(108, 38)} ${pt(212, 38)} ${pt(108, 142)} ${pt(212, 142)}
    `),
    options: [
      { value: '정사각형', text: '정사각형' },
      { value: '직사각형', text: '직사각형' },
      { value: '평행사변형', text: '평행사변형' },
      { value: '사다리꼴', text: '사다리꼴' }
    ],
    answer: '정사각형'
  },
  {
    id: 'q27',
    topic: 'quadrilaterals',
    type: '사각형의 성질 찾기',
    label: '여러 가지 사각형',
    text: '직사각형과 정사각형의 공통점은 무엇일까요?',
    svg: svgWrap(`
      <rect x="42" y="54" width="114" height="72" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3"/>
      <rect x="186" y="46" width="88" height="88" fill="#E8F9F4" stroke="#2B8A6E" stroke-width="3"/>
      ${rightAngle(42, 54, 1, 0, 0, 1, 10, '#E04878')}
      ${rightAngle(186, 46, 1, 0, 0, 1, 10, '#E04878')}
    `),
    options: [
      { value: '네 각이 모두 직각이다', text: '네 각이 모두 직각이다' },
      { value: '평행한 변이 한 쌍뿐이다', text: '평행한 변이 한 쌍뿐이다' },
      { value: '네 변의 길이가 항상 다르다', text: '네 변의 길이가 항상 다르다' },
      { value: '직각이 하나도 없다', text: '직각이 하나도 없다' }
    ],
    answer: '네 각이 모두 직각이다'
  },
  {
    id: 'q28',
    topic: 'quadrilaterals',
    type: '사각형의 성질 찾기',
    label: '여러 가지 사각형',
    text: '직사각형과 정사각형의 차이점으로 알맞은 것은 무엇일까요?',
    svg: svgWrap(`
      <rect x="42" y="56" width="114" height="68" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="3"/>
      <rect x="188" y="48" width="84" height="84" fill="#E8F9F4" stroke="#2B8A6E" stroke-width="3"/>
    `),
    options: [
      { value: '정사각형은 네 변의 길이가 모두 같다', text: '정사각형은 네 변의 길이가 모두 같다' },
      { value: '직사각형은 평행한 변이 없다', text: '직사각형은 평행한 변이 없다' },
      { value: '정사각형은 직각이 없다', text: '정사각형은 직각이 없다' },
      { value: '직사각형은 사각형이 아니다', text: '직사각형은 사각형이 아니다' }
    ],
    answer: '정사각형은 네 변의 길이가 모두 같다'
  },
  {
    id: 'q29',
    topic: 'quadrilaterals',
    type: '참과 거짓',
    label: '여러 가지 사각형',
    text: '모든 정사각형은 네 변의 길이가 같으므로 마름모라고도 할 수 있고, 네 각이 직각이므로 직사각형이라고도 할 수 있습니다.',
    svg: svgWrap(`
      <rect x="115" y="42" width="90" height="90" fill="#E8F9F4" stroke="#2B8A6E" stroke-width="3.5"/>
      ${rightAngle(115, 42, 1, 0, 0, 1, 11, '#E04878')}
      ${rightAngle(205, 42, -1, 0, 0, 1, 11, '#E04878')}
      ${rightAngle(115, 132, 1, 0, 0, -1, 11, '#E04878')}
      ${rightAngle(205, 132, -1, 0, 0, -1, 11, '#E04878')}
    `),
    options: [
      { value: '참 (맞아요)', text: '참 (맞아요)' },
      { value: '거짓 (아니에요)', text: '거짓 (아니에요)' }
    ],
    answer: '참 (맞아요)'
  },
  {
    id: 'q30',
    topic: 'quadrilaterals',
    type: '사각형의 성질 찾기',
    label: '여러 가지 사각형',
    text: '마주 보는 두 쌍의 변이 평행한 사각형을 모두 고르면 어느 것일까요?',
    svg: svgWrap(`
      <polygon points="45,52 105,52 95,128 35,128" fill="#EFEAFF" stroke="#6D4AFF" stroke-width="2.8"/>
      <rect x="125" y="54" width="76" height="72" fill="#FFF7E0" stroke="#D98200" stroke-width="2.8"/>
      <polygon points="248,44 286,88 248,132 210,88" fill="#E8F9F4" stroke="#2B8A6E" stroke-width="2.8"/>
    `),
    options: [
      { value: '평행사변형, 직사각형, 정사각형, 마름모', text: '평행사변형, 직사각형, 정사각형, 마름모' },
      { value: '사다리꼴만 해당해요', text: '사다리꼴만 해당해요' },
      { value: '직사각형만 해당해요', text: '직사각형만 해당해요' },
      { value: '정사각형만 해당해요', text: '정사각형만 해당해요' }
    ],
    answer: '평행사변형, 직사각형, 정사각형, 마름모'
  }
];

const DEFAULT_QUESTION_IDS = QUESTIONS
  .filter((q) => q.topic === 'quadrilaterals')
  .slice(0, 6)
  .map((q) => q.id);