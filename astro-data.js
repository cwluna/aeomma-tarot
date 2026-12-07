/* 애엄마 별님 조언 카드 — 별자리 12장 + 행성 10장
 * 그림은 '빛나는 구슬(오브)' 콘셉트로 새로 만든 것입니다. tarot-data.js 다음에 불러와야 합니다.
 */
(function () {
  'use strict';
  const { sky, cloud, star, C, P, L, T, R, E, PL, face, K, UID } = window.CARD_ART;
  const S = '#7a5560';

  const ELEM = {
    fire: { ko: '불', c1: '#ffe0c4', c2: '#ffa58f' },
    earth: { ko: '흙', c1: '#e2f4cc', c2: '#9fd39a' },
    air: { ko: '바람', c1: '#dcefff', c2: '#90c0f0' },
    water: { ko: '물', c1: '#ece4ff', c2: '#ae94e8' }
  };

  // 별자리 선 모양 (구슬 안 -1~1 좌표, 단순화한 모양)
  const SHAPES = {
    aries: [[-0.8, -0.1], [-0.25, -0.35], [0.3, -0.3], [0.7, 0.15]],
    taurus: [[-0.8, -0.7], [-0.25, -0.05], [0, 0.25], [0.3, -0.05], [0.8, -0.7]],
    gemini: [[-0.4, -0.75], [-0.45, 0], [-0.5, 0.7], null, [0.4, -0.75], [0.45, 0], [0.5, 0.7], null, [-0.45, 0], [0.45, 0]],
    cancer: [[0, -0.7], [0, 0], [-0.6, 0.55], null, [0, 0], [0.6, 0.6]],
    leo: [[0.6, -0.6], [0.3, -0.75], [0.05, -0.45], [0.2, -0.1], [-0.3, 0.1], [-0.75, 0.5], [-0.2, 0.55], [0.2, -0.1]],
    virgo: [[-0.8, -0.5], [-0.4, -0.2], [0, -0.3], [0.3, 0.1], [0.75, 0.0], null, [0.3, 0.1], [0.2, 0.7]],
    libra: [[0, -0.75], [-0.6, -0.15], [0.6, -0.15], [0, -0.75], null, [-0.6, -0.15], [-0.5, 0.6], null, [0.6, -0.15], [0.5, 0.6]],
    scorpio: [[-0.8, -0.5], [-0.5, -0.3], [-0.2, 0], [0, 0.35], [0.3, 0.6], [0.65, 0.5], [0.75, 0.2]],
    sagittarius: [[-0.7, 0.6], [0.6, -0.6], null, [0.2, -0.6], [0.6, -0.6], [0.6, -0.2], null, [-0.4, 0], [0, 0.35]],
    capricorn: [[-0.75, -0.5], [-0.3, 0.55], [0.75, 0.05], [0.4, -0.45], [-0.75, -0.5]],
    aquarius: [[-0.8, -0.2], [-0.4, -0.45], [0, -0.2], [0.4, -0.45], [0.8, -0.2], null, [-0.8, 0.3], [-0.4, 0.05], [0, 0.3], [0.4, 0.05], [0.8, 0.3]],
    pisces: [[-0.7, -0.6], [-0.5, 0.3], [0, 0.65], [0.5, 0.3], [0.7, -0.6], null, [-0.7, -0.6], [-0.4, -0.75], null, [0.7, -0.6], [0.45, -0.75]]
  };

  const OX = 60, OY = 78, OR = 38;
  function constellation(key) {
    const pts = SHAPES[key];
    let d = '', dots = '', start = true;
    pts.forEach(p => {
      if (!p) { start = true; return; }
      const x = (OX + p[0] * 26).toFixed(1), y = (OY + p[1] * 26).toFixed(1);
      d += (start ? 'M' : 'L') + x + ' ' + y + ' ';
      start = false;
      dots += star(+x, +y, 3.8, '#fff6b0', 4, 0.45, 1);
    });
    return PL(d, 1.3, 'rgba(122,85,96,.5)') + dots;
  }

  const PLANET_ART = {
    sun: () => { let s = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += L(OX + Math.cos(a) * 21, OY + Math.sin(a) * 21, OX + Math.cos(a) * 27, OY + Math.sin(a) * 27, 2, '#f2a93b'); } return s + C(OX, OY, 18, K.yellow) + face(OX, OY, 1.6); },
    moon: () => P(`M${OX + 2} ${OY - 20} A20 20 0 1 0 ${OX + 2} ${OY + 20} A14 20 0 1 1 ${OX + 2} ${OY - 20}Z`, '#fff6c8') + face(OX - 9, OY + 1, 0.9, { closed: true }) + star(OX + 16, OY - 10, 3, '#fff', 4, 0.4, 0) + star(OX + 12, OY + 12, 2.2, '#fff', 4, 0.4, 0),
    mercury: () => E(OX - 21, OY - 4, 7, 3.6, '#fff', 1, -25) + E(OX + 21, OY - 4, 7, 3.6, '#fff', 1, 25) + C(OX, OY, 15, '#d9d2e6') + C(OX - 5, OY - 6, 2.4, '#c4bcd3', 0) + C(OX + 6, OY + 7, 2, '#c4bcd3', 0) + face(OX, OY + 1, 1.1),
    venus: () => C(OX, OY, 17, '#ffd1dc') + face(OX, OY + 1, 1.2) + P(`M${OX - 14} ${OY - 18} C${OX - 18} ${OY - 22} ${OX - 22} ${OY - 15} ${OX - 14} ${OY - 9} C${OX - 6} ${OY - 15} ${OX - 10} ${OY - 22} ${OX - 14} ${OY - 18}Z`, K.rose) + P(`M${OX + 16} ${OY + 12} C${OX + 13} ${OY + 9} ${OX + 10} ${OY + 14} ${OX + 16} ${OY + 18} C${OX + 22} ${OY + 14} ${OX + 19} ${OY + 9} ${OX + 16} ${OY + 12}Z`, K.rose),
    mars: () => C(OX, OY, 17, '#ffa08f') + C(OX - 7, OY - 7, 3, '#f08a7a', 0) + C(OX + 8, OY - 3, 2.2, '#f08a7a', 0) + C(OX + 2, OY + 10, 2.6, '#f08a7a', 0) + face(OX, OY + 1, 1.2),
    jupiter: () => { const id = 'jc' + UID(); return `<defs><clipPath id="${id}"><circle cx="${OX}" cy="${OY}" r="21"/></clipPath></defs>` + C(OX, OY, 21, '#f6d2a8') + `<g clip-path="url(#${id})">` + R(OX - 22, OY - 12, 44, 5, '#e9b88a', 0, 0) + R(OX - 22, OY + 2, 44, 5, '#e9b88a', 0, 0) + R(OX - 22, OY + 13, 44, 4, '#e9b88a', 0, 0) + `</g>` + C(OX, OY, 21, 'none') + E(OX + 8, OY + 9, 4.6, 2.6, '#f08a7a') + face(OX - 2, OY - 3, 1.2); },
    saturn: () => P(`M${OX - 30} ${OY + 2} A30 8 -12 0 1 ${OX + 30} ${OY - 2}`, 'none') + `<path d="M${OX - 30} ${OY + 2} A30 8 -12 0 1 ${OX + 30} ${OY - 2}" fill="none" stroke="#f0c46a" stroke-width="3.4"/>` + C(OX, OY, 15, '#f8dd94') + face(OX, OY, 1.1) + `<path d="M${OX - 30} ${OY + 2} A30 8 -12 0 0 ${OX + 30} ${OY - 2}" fill="none" stroke="#f0c46a" stroke-width="3.4"/>` + PL(`M${OX - 30} ${OY + 2} A30 8 -12 0 0 ${OX + 30} ${OY - 2}`, 1, S),
    uranus: () => `<ellipse cx="${OX}" cy="${OY}" rx="7" ry="28" fill="none" stroke="#d9f6f2" stroke-width="3"/>` + C(OX, OY, 15, '#a8e6e0') + face(OX, OY, 1.1) + `<path d="M${OX - 7} ${OY} A7 28 0 0 0 ${OX + 7} ${OY}" fill="none" stroke="#d9f6f2" stroke-width="3"/>`,
    neptune: () => C(OX, OY, 17, '#8fb6ff') + PL(`M${OX - 14} ${OY - 7} q4 -3 8 0 t8 0 t8 0`, 1.4, '#fff') + PL(`M${OX - 15} ${OY + 9} q4 -3 8 0 t8 0 t8 0`, 1.4, '#fff') + face(OX, OY + 1, 1.1) + P(`M${OX} ${OY - 26} L${OX} ${OY - 19} M${OX - 5} ${OY - 25} L${OX - 5} ${OY - 21} Q${OX} ${OY - 17} ${OX + 5} ${OY - 21} L${OX + 5} ${OY - 25}`, 'none'),
    pluto: () => C(OX, OY, 12, '#e3cfc1') + P(`M${OX + 1} ${OY + 9} C${OX - 8} ${OY + 3} ${OX - 6} ${OY - 4} ${OX + 1} ${OY} C${OX + 8} ${OY - 4} ${OX + 10} ${OY + 3} ${OX + 1} ${OY + 9}Z`, '#fff3ea', 0) + face(OX, OY - 2, 0.85) + star(OX - 20, OY - 16, 3, '#fff', 4, 0.4, 0) + star(OX + 20, OY + 14, 2.6, '#fff', 4, 0.4, 0)
  };

  const GLYPH_FONT = "'Segoe UI Symbol','Noto Sans Symbols 2','Noto Sans Symbols','Apple Symbols',serif";

  function astroSvg(c) {
    const id = 'og' + UID();
    const col = c.elem ? ELEM[c.elem] : { c1: c.c1, c2: c.c2 };
    let s = sky('#e5defc', '#fff3f8');
    [[14, 18, 2.6], [104, 22, 3], [22, 120, 2.2], [100, 118, 2.4], [92, 40, 1.8], [28, 44, 1.8]].forEach(([x, y, r]) => { s += star(x, y, r, '#fff', 4, 0.4, 0); });
    s += `<defs><radialGradient id="${id}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="${col.c1}"/><stop offset="1" stop-color="${col.c2}"/></radialGradient></defs>`;
    s += `<circle cx="${OX}" cy="${OY}" r="${OR + 8}" fill="${col.c1}" opacity=".45"/>`;
    s += C(OX, OY, OR, `url(#${id})`);
    s += E(OX - 14, OY - 20, 8, 4, 'rgba(255,255,255,.75)', 0, -30);
    s += c.planet ? PLANET_ART[c.key]() : constellation(c.key) + face(OX, OY + 28, 0.7, { closed: true });
    s += cloud(22, 132, 1.3) + cloud(98, 136, 1.5);
    s += C(60, 134, 11, '#fffaf3') + `<text x="60" y="139.5" font-size="14" fill="${S}" text-anchor="middle" font-family="${GLYPH_FONT}">${c.glyph}︎</text>`;
    s += `<rect x="2" y="2" width="116" height="176" rx="9" fill="none" stroke="#fff" stroke-width="4"/><rect x="4.5" y="4.5" width="111" height="171" rx="7" fill="none" stroke="${S}" stroke-width="1.1"/>`;
    s += R(13, 156.5, 94, 16, '#fffaf3', 8, 1) + T(60, 168, c.name, 8.5);
    return `<svg viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c.name}">${s}</svg>`;
  }

  const CARDS = [
    { key: 'aries', name: '양자리', glyph: '♈', elem: 'fire', kw: ['용기', '시작', '추진력'],
      advice: '망설이던 일이 있다면 오늘은 먼저 손을 들어보세요. 완벽하게 준비될 때를 기다리기보다, 일단 시작하면 길이 열려요. 넘어져도 툭툭 털고 일어나는 게 내담자님의 힘이에요.',
      action: '미뤄둔 일 하나를 딱 10분만 시작해 보기' },
    { key: 'taurus', name: '황소자리', glyph: '♉', elem: 'earth', kw: ['안정', '감각', '꾸준함'],
      advice: '조급한 마음은 내려놓고 내 속도를 지켜주세요. 맛있는 음식, 포근한 이불처럼 몸이 편안해야 마음도 단단해져요. 천천히 가도 결국 도착한답니다.',
      action: '좋아하는 음식을 천천히 음미하며 먹기' },
    { key: 'gemini', name: '쌍둥이자리', glyph: '♊', elem: 'air', kw: ['소통', '호기심', '배움'],
      advice: '궁금한 건 물어보고, 하고 싶은 말은 가볍게 꺼내보세요. 수다 속에서 생각지 못한 힌트를 얻게 돼요. 다만 이 일 저 일 벌이기보다 두 가지만 골라 집중해요.',
      action: '오랜만에 친구에게 안부 메시지 보내기' },
    { key: 'cancer', name: '게자리', glyph: '♋', elem: 'water', kw: ['가족', '보살핌', '안식처'],
      advice: '가족과 집이 가장 큰 힘이 되는 때예요. 다른 사람 챙기느라 바빴다면, 오늘은 내 마음의 집도 돌봐주세요. 엄마도 쉬어야 웃을 수 있어요.',
      action: '가족과 따뜻한 밥 한 끼 함께하기' },
    { key: 'leo', name: '사자자리', glyph: '♌', elem: 'fire', kw: ['자신감', '표현', '빛남'],
      advice: '내담자님의 매력을 숨기지 마세요. 칭찬받을 일엔 당당하게 웃고, 하고 싶은 걸 자신 있게 표현하면 좋은 일이 따라와요. 오늘의 주인공은 바로 나예요.',
      action: '거울 보고 나에게 칭찬 세 가지 해주기' },
    { key: 'virgo', name: '처녀자리', glyph: '♍', elem: 'earth', kw: ['정리', '건강', '세심함'],
      advice: '작은 것부터 정리하면 마음도 맑아져요. 다만 완벽하려고 너무 애쓰진 마세요. 80점이면 충분히 훌륭하고, 남은 20점은 쉬는 데 써도 돼요.',
      action: '서랍 하나, 가방 하나만 정리하기' },
    { key: 'libra', name: '천칭자리', glyph: '♎', elem: 'air', kw: ['균형', '관계', '조화'],
      advice: '한쪽으로 기운 저울을 살짝 맞춰볼 때예요. 남의 마음도, 내 마음도 똑같이 소중하게 대해주세요. 거절해야 할 땐 부드럽게, 하지만 분명하게요.',
      action: '예쁜 꽃이나 소품 하나로 내 공간 꾸미기' },
    { key: 'scorpio', name: '전갈자리', glyph: '♏', elem: 'water', kw: ['깊이', '변화', '집중'],
      advice: '겉으로 드러나지 않는 진짜 마음에 집중해 보세요. 오래 묵은 감정을 하나 내려놓으면 놀랄 만큼 새로워질 거예요. 한 가지에 깊이 몰입하면 큰 힘이 나와요.',
      action: '마음속 걱정을 종이에 적고 찢어버리기' },
    { key: 'sagittarius', name: '사수자리', glyph: '♐', elem: 'fire', kw: ['모험', '희망', '자유'],
      advice: '답답할 땐 멀리 바라보세요. 새로운 장소, 새로운 배움이 막힌 기운을 시원하게 뚫어줄 거예요. 웃음과 낙천적인 마음이 최고의 행운 부적이에요.',
      action: '한 번도 안 가본 길로 산책해 보기' },
    { key: 'capricorn', name: '염소자리', glyph: '♑', elem: 'earth', kw: ['인내', '목표', '책임'],
      advice: '한 계단씩 꾸준히 오르는 사람이 결국 정상에 서요. 오늘의 작은 성실함이 내일의 큰 성과가 될 거예요. 그래도 너무 무겁게 짊어지진 마세요.',
      action: '이번 주 목표 하나를 적어서 붙여두기' },
    { key: 'aquarius', name: '물병자리', glyph: '♒', elem: 'air', kw: ['독창성', '자유', '새로운 생각'],
      advice: '남들과 조금 달라도 괜찮아요. 내담자님만의 엉뚱한 아이디어가 문제를 푸는 열쇠가 될 수 있어요. 마음 맞는 사람들과 생각을 나눠보세요.',
      action: '평소와 다른 방법으로 하루 일과 하나 해보기' },
    { key: 'pisces', name: '물고기자리', glyph: '♓', elem: 'water', kw: ['직감', '공감', '꿈'],
      advice: '마음이 말랑해지고 직감이 예민해지는 때예요. 꿈이나 문득 드는 느낌에 귀 기울여 보세요. 다른 사람 감정에 너무 젖어들지 않게, 나만의 쉼표도 챙기고요.',
      action: '잔잔한 음악 들으며 10분 멍때리기' },
    { key: 'sun', planet: true, name: '태양', glyph: '☉', c1: '#fff1b8', c2: '#ffc970', kw: ['활력', '자존감', '성공'],
      advice: '내 안의 빛을 믿을 때예요. 햇볕을 쬐고 몸을 움직이면 자신감과 활력이 쑥쑥 차올라요. 내담자님이 환하게 웃으면 집안 전체가 밝아져요.',
      action: '낮에 햇볕 쬐며 15분 걷기' },
    { key: 'moon', planet: true, name: '달', glyph: '☽', c1: '#eef0ff', c2: '#b9c2f0', kw: ['감정', '휴식', '직감'],
      advice: '감정이 오르락내리락해도 괜찮아요. 오늘은 무리하지 말고 마음이 편안한 곳에서 푹 쉬어주세요. 달이 차고 기울듯, 쉬고 나면 다시 차오를 거예요.',
      action: '따뜻한 물로 샤워하고 평소보다 일찍 잠들기' },
    { key: 'mercury', planet: true, name: '수성', glyph: '☿', c1: '#f1eef8', c2: '#c4bcd3', kw: ['소통', '생각', '소식'],
      advice: '말 한마디가 큰 차이를 만드는 때예요. 오해가 생기지 않게 한 번 더 확인하고, 다정하게 표현해 주세요. 반가운 연락이 올 수도 있어요.',
      action: '고마운 사람에게 감사 문자 보내기' },
    { key: 'venus', planet: true, name: '금성', glyph: '♀', c1: '#ffe6ee', c2: '#ffadc4', kw: ['사랑', '아름다움', '즐거움'],
      advice: '나를 예쁘게 가꾸고 사랑을 표현하기 좋은 때예요. 좋아하는 것들로 마음을 채우면 매력이 저절로 피어나요. 사랑한다는 말, 오늘 한 번 해보세요.',
      action: '좋아하는 향이나 옷으로 나를 꾸미기' },
    { key: 'mars', planet: true, name: '화성', glyph: '♂', c1: '#ffe0d8', c2: '#ff9f8f', kw: ['열정', '용기', '행동'],
      advice: '속에서 끓는 에너지를 좋은 곳에 써보세요. 화가 날 땐 말보다 몸을 먼저 움직여 풀면, 그 힘이 멋진 추진력이 돼요.',
      action: '땀 날 만큼 신나게 몸 움직이기' },
    { key: 'jupiter', planet: true, name: '목성', glyph: '♃', c1: '#fff0dc', c2: '#f3c48f', kw: ['행운', '확장', '성장'],
      advice: '복이 넓게 퍼지는 기운이에요. 베풀면 더 크게 돌아오니, 넉넉한 마음으로 기회를 맞이하세요. 배움이나 여행이 행운을 불러와요.',
      action: '누군가에게 작은 친절 베풀기' },
    { key: 'saturn', planet: true, name: '토성', glyph: '♄', c1: '#fff5d6', c2: '#efd08a', kw: ['인내', '책임', '단단함'],
      advice: '지금의 수고는 단단한 기초공사예요. 서두르지 말고 해야 할 일을 하나씩 해내면, 오래가는 결실이 생겨요. 스스로에게 너무 엄격하지만 않으면 돼요.',
      action: '미뤄둔 해야 할 일 하나 끝내기' },
    { key: 'uranus', planet: true, name: '천왕성', glyph: '♅', c1: '#e3fbf8', c2: '#8fd8d0', kw: ['변화', '깜짝 소식', '자유'],
      advice: '예상치 못한 변화가 오히려 선물이 될 수 있어요. 익숙한 틀에서 한 발 나와 새로운 시도를 해보세요. 뜻밖의 곳에서 길이 열려요.',
      action: '새로운 메뉴나 취미에 도전해 보기' },
    { key: 'neptune', planet: true, name: '해왕성', glyph: '♆', c1: '#e3edff', c2: '#86aef7', kw: ['꿈', '영감', '치유'],
      advice: '현실에 지쳤다면 잠시 꿈꾸는 시간을 가져보세요. 그림, 음악, 기도처럼 마음을 적시는 일이 치유가 돼요. 큰 결정은 머리가 맑을 때 해요.',
      action: '좋아하는 노래 들으며 하루 돌아보기' },
    { key: 'pluto', planet: true, name: '명왕성', glyph: '♇', c1: '#f6ece6', c2: '#cdb3a3', kw: ['재탄생', '깊은 변화', '내면의 힘'],
      advice: '끝난 것은 보내주고 새로 태어날 준비를 할 때예요. 내담자님 깊은 곳에 숨은 힘을 믿어보세요. 비워낸 자리에 더 좋은 것이 들어와요.',
      action: '더 이상 필요 없는 물건 하나 비우기' }
  ];

  window.ASTRO = CARDS.map(c => ({
    id: 'astro-' + c.key, name: c.name, glyph: c.glyph, keywords: c.kw, advice: c.advice, action: c.action,
    svg: () => astroSvg(c)
  }));
})();
