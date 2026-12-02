(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgWrap(viewBox, children = []) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '150');
    svg.style.maxWidth = '240px';
    svg.style.display = 'block';
    svg.style.margin = '0 auto';
    children.forEach((c) => svg.appendChild(c));
    return svg;
  }

  function poly(points, fill = '#e7f5ff', stroke = '#1e2430') {
    const p = document.createElementNS(SVG_NS, 'polygon');
    p.setAttribute('points', points);
    p.setAttribute('fill', fill);
    p.setAttribute('stroke', stroke);
    p.setAttribute('stroke-width', '3');
    p.setAttribute('stroke-linejoin', 'round');
    return p;
  }

  function line(x1, y1, x2, y2, stroke = '#1e2430', dash = '') {
    const l = document.createElementNS(SVG_NS, 'line');
    l.setAttribute('x1', x1);
    l.setAttribute('y1', y1);
    l.setAttribute('x2', x2);
    l.setAttribute('y2', y2);
    l.setAttribute('stroke', stroke);
    l.setAttribute('stroke-width', '3');
    l.setAttribute('stroke-linecap', 'round');
    if (dash) l.setAttribute('stroke-dasharray', dash);
    return l;
  }

  function label(x, y, text) {
    const t = document.createElementNS(SVG_NS, 'text');
    t.setAttribute('x', x);
    t.setAttribute('y', y);
    t.setAttribute('fill', '#1e2430');
    t.setAttribute('font-size', '15');
    t.setAttribute('font-weight', '800');
    t.setAttribute('text-anchor', 'middle');
    t.textContent = text;
    return t;
  }

  const TOPICS = [
    { id: 'all', name: '전체 단원', icon: '✨' },
    { id: 'perpendicular', name: '수직과 수선', icon: '⊥' },
    { id: 'parallel', name: '평행선과 거리', icon: '∥' },
    { id: 'trapezoid', name: '사다리꼴', icon: '⏢' },
    { id: 'parallelogram', name: '평행사변형', icon: '▱' },
    { id: 'rhombus', name: '마름모', icon: '◇' },
    { id: 'special', name: '여러 가지 사각형', icon: '▭' }
  ];

  const QUESTIONS = [
    {
      id: 'q1',
      topic: 'perpendicular',
      prompt: '두 직선이 만나서 이루는 각이 직각일 때, 두 직선은 서로 무엇이라고 하나요?',
      choices: ['평행하다', '수직이다', '합동이다', '대칭이다'],
      answer: '수직이다',
      points: 100,
      renderFigure: () => svgWrap('0 0 200 130', [
        line(40, 65, 160, 65, '#1c7ed6'),
        line(100, 18, 100, 112, '#e03131'),
        label(114, 56, '90°')
      ])
    },
    {
      id: 'q2',
      topic: 'perpendicular',
      prompt: '한 직선에 수직인 직선을 그었을 때, 이 직선을 무엇이라고 부르나요?',
      choices: ['수선', '밑변', '대각선', '높이'],
      answer: '수선',
      points: 100,
      renderFigure: () => svgWrap('0 0 200 130', [
        line(30, 86, 170, 86, '#1e2430'),
        line(105, 22, 105, 106, '#12b886', '5 4'),
        label(105, 16, '수선')
      ])
    },
    {
      id: 'q3',
      topic: 'perpendicular',
      prompt: '직각삼각자 두 개를 맞대어 한 직선에 수직인 직선을 그을 수 있습니다. 맞으면 O, 틀리면 X를 고르세요.',
      choices: ['O (맞다)', 'X (틀리다)'],
      answer: 'O (맞다)',
      points: 100
    },
    {
      id: 'q4',
      topic: 'perpendicular',
      prompt: '한 직선 밖의 한 점에서 그 직선에 그을 수 있는 수선은 몇 개인가요?',
      choices: ['1개', '2개', '3개', '무수히 많다'],
      answer: '1개',
      points: 100
    },
    {
      id: 'q19',
      topic: 'perpendicular',
      prompt: '두 직선이 서로 수직일 때, 만나는 곳에 생기는 직각의 개수는 모두 몇 개인가요?',
      choices: ['4개', '2개', '1개', '3개'],
      answer: '4개',
      points: 100,
      renderFigure: () => svgWrap('0 0 200 130', [
        line(35, 65, 165, 65, '#1e2430'),
        line(100, 15, 100, 115, '#1c7ed6'),
        label(84, 52, '∟'),
        label(116, 52, '∟'),
        label(84, 84, '∟'),
        label(116, 84, '∟')
      ])
    },
    {
      id: 'q5',
      topic: 'parallel',
      prompt: '한 직선에 수직인 두 직선은 서로 어떤 관계인가요?',
      choices: ['서로 평행하다', '반드시 만난다', '항상 수직이다', '길이가 같다'],
      answer: '서로 평행하다',
      points: 100,
      renderFigure: () => svgWrap('0 0 200 130', [
        line(30, 100, 170, 100, '#1e2430'),
        line(68, 22, 68, 100, '#1c7ed6'),
        line(132, 22, 132, 100, '#1c7ed6')
      ])
    },
    {
      id: 'q6',
      topic: 'parallel',
      prompt: '평행한 두 직선에서 한 직선에 수직인 선분의 길이를 무엇이라고 하나요?',
      choices: ['평행선 사이의 거리', '둘레', '대각선', '반지름'],
      answer: '평행선 사이의 거리',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        line(25, 34, 195, 34, '#1e2430'),
        line(25, 96, 195, 96, '#1e2430'),
        line(110, 34, 110, 96, '#e03131', '4 4'),
        label(142, 70, '거리')
      ])
    },
    {
      id: 'q7',
      topic: 'parallel',
      prompt: '평행선 사이의 거리는 재는 위치에 따라 달라지나요?',
      choices: ['항상 같다', '오른쪽이 더 길다', '왼쪽이 더 길다', '가운데가 가장 짧다'],
      answer: '항상 같다',
      points: 100
    },
    {
      id: 'q20',
      topic: 'parallel',
      prompt: '평행선 사이의 거리를 잴 때는 반드시 어떤 선분의 길이를 재어야 하나요?',
      choices: ['두 직선에 모두 수직인 선분', '비스듬히 그은 선분', '가장 긴 대각선', '곡선 모양의 선분'],
      answer: '두 직선에 모두 수직인 선분',
      points: 100
    },
    {
      id: 'q8',
      topic: 'trapezoid',
      prompt: '평행한 변이 적어도 한 쌍 있는 사각형을 무엇이라고 하나요?',
      choices: ['사다리꼴', '마름모', '직사각형', '정사각형'],
      answer: '사다리꼴',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('65,32 155,32 185,98 35,98', '#fff3bf')
      ])
    },
    {
      id: 'q9',
      topic: 'trapezoid',
      prompt: '사다리꼴의 평행한 두 변의 길이가 같아야만 사다리꼴인가요?',
      choices: ['아니다 (길이가 달라도 된다)', '그렇다 (반드시 같다)'],
      answer: '아니다 (길이가 달라도 된다)',
      points: 100
    },
    {
      id: 'q21',
      topic: 'trapezoid',
      prompt: '평행한 변이 두 쌍인 사각형도 사다리꼴이라고 말할 수 있나요?',
      choices: ['네, 평행한 변이 적어도 한 쌍 있으므로 맞습니다', '아니요, 한 쌍만 있어야 합니다'],
      answer: '네, 평행한 변이 적어도 한 쌍 있으므로 맞습니다',
      points: 100
    },
    {
      id: 'q10',
      topic: 'parallelogram',
      prompt: '마주 보는 두 쌍의 변이 서로 평행한 사각형을 무엇이라고 하나요?',
      choices: ['평행사변형', '사다리꼴', '부채꼴', '오각형'],
      answer: '평행사변형',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('68,32 184,32 152,98 36,98', '#d3f9d8')
      ])
    },
    {
      id: 'q11',
      topic: 'parallelogram',
      prompt: '평행사변형에서 마주 보는 두 변의 길이는 서로 어떤가요?',
      choices: ['같다', '다르다', '항상 2배 차이다', '알 수 없다'],
      answer: '같다',
      points: 100
    },
    {
      id: 'q12',
      topic: 'parallelogram',
      prompt: '평행사변형에서 마주 보는 두 각의 크기는 서로 어떤가요?',
      choices: ['같다', '항상 직각이다', '합이 90도다', '다르다'],
      answer: '같다',
      points: 100
    },
    {
      id: 'q22',
      topic: 'parallelogram',
      prompt: '윗변이 8cm이고 아랫변이 8cm인 평행사변형에서, 윗변과 마주 보는 변의 길이는 몇 cm인가요?',
      choices: ['8cm', '4cm', '16cm', '알 수 없다'],
      answer: '8cm',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('68,32 184,32 152,98 36,98', '#d3f9d8'),
        label(126, 24, '8cm')
      ])
    },
    {
      id: 'q13',
      topic: 'rhombus',
      prompt: '네 변의 길이가 모두 같은 사각형을 무엇이라고 하나요?',
      choices: ['마름모', '사다리꼴', '직사각형', '삼각형'],
      answer: '마름모',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('110,20 172,65 110,110 48,65', '#f3d9fa')
      ])
    },
    {
      id: 'q14',
      topic: 'rhombus',
      prompt: '마름모에서 마주 보는 두 각의 크기는 서로 어떤가요?',
      choices: ['같다', '항상 45도다', '다르다', '합이 180도다'],
      answer: '같다',
      points: 100
    },
    {
      id: 'q23',
      topic: 'rhombus',
      prompt: '한 변의 길이가 6cm인 마름모의 네 변의 길이의 합(둘레)은 몇 cm인가요?',
      choices: ['24cm', '12cm', '18cm', '36cm'],
      answer: '24cm',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('110,20 172,65 110,110 48,65', '#f3d9fa'),
        label(150, 38, '6cm')
      ])
    },
    {
      id: 'q24',
      topic: 'rhombus',
      prompt: '마름모는 마주 보는 두 쌍의 변이 평행하므로 평행사변형이라고 할 수 있습니다. 맞나요?',
      choices: ['네, 맞습니다', '아니요, 틀립니다'],
      answer: '네, 맞습니다',
      points: 100
    },
    {
      id: 'q15',
      topic: 'special',
      prompt: '네 각이 모두 직각인 사각형을 무엇이라고 하나요?',
      choices: ['직사각형', '마름모', '사다리꼴', '평행사변형'],
      answer: '직사각형',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('46,30 174,30 174,100 46,100', '#d0ebff')
      ])
    },
    {
      id: 'q16',
      topic: 'special',
      prompt: '네 변의 길이가 모두 같고 네 각이 모두 직각인 사각형은 무엇인가요?',
      choices: ['정사각형', '사다리꼴', '평행사변형', '연꼴'],
      answer: '정사각형',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('68,26 152,26 152,110 68,110', '#ffe3e3')
      ])
    },
    {
      id: 'q17',
      topic: 'special',
      prompt: '직사각형은 평행사변형이라고 할 수 있나요?',
      choices: ['네, 마주 보는 두 쌍의 변이 평행합니다', '아니요, 평행한 변이 없습니다'],
      answer: '네, 마주 보는 두 쌍의 변이 평행합니다',
      points: 100
    },
    {
      id: 'q18',
      topic: 'special',
      prompt: '정사각형은 직사각형이면서 동시에 마름모이기도 합니다. 맞나요?',
      choices: ['네, 맞습니다', '아니요, 틀립니다'],
      answer: '네, 맞습니다',
      points: 100
    },
    {
      id: 'q25',
      topic: 'special',
      prompt: '서로 마주 보는 꼭짓점을 이은 선분을 무엇이라고 하나요?',
      choices: ['대각선', '밑변', '수선', '반지름'],
      answer: '대각선',
      points: 100,
      renderFigure: () => svgWrap('0 0 220 130', [
        poly('50,28 170,28 170,102 50,102', '#e7f5ff'),
        line(50, 28, 170, 102, '#e03131', '5 4')
      ])
    },
    {
      id: 'q26',
      topic: 'special',
      prompt: '교실 칠판이나 공책 표지처럼 네 각이 모두 직각인 도형은 주로 어떤 사각형에 가까울까요?',
      choices: ['직사각형', '사다리꼴', '마름모', '평행사변형'],
      answer: '직사각형',
      points: 100
    }
  ];

  const DEFAULT_QUESTION_IDS = QUESTIONS.map((q) => q.id);

  window.SR_QUESTIONS = {
    TOPICS,
    QUESTIONS,
    DEFAULT_QUESTION_IDS
  };
})();
