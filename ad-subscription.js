document.body.innerHTML = adSubscriptionMarkup;

function surface(name) {
  document.querySelectorAll(".surface").forEach((el) => (el.hidden = el.id !== "surface-" + name));
  document
    .querySelectorAll("#surfaces button")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.surface === name)));
}
function view(name, section) {
  document.getElementById("seller").hidden = name !== "seller";
  document.getElementById("customer").hidden = name !== "customer";
  document
    .querySelectorAll(".switch [data-view]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === name)));
  if (section) surface(section);
  window.scrollTo(0, 0);
}
document
  .querySelectorAll("[data-view]")
  .forEach((b) => (b.onclick = () => view(b.dataset.view, b.dataset.surface)));
document
  .querySelectorAll("[data-surface]:not([data-view])")
  .forEach((b) => (b.onclick = () => surface(b.dataset.surface)));
document.querySelectorAll("[data-tab]").forEach(
  (b) =>
    (b.onclick = () => {
      document.querySelectorAll("[data-tab]").forEach((x) => {
        x.setAttribute("aria-selected", String(x === b));
        document.getElementById(x.dataset.tab).hidden = x !== b;
      });
    }),
);
const products = [
  {
    id: "portfolio",
    name: "포트폴리오 부스트",
    price: "19,000원",
    desc: "대표 작업을 관련 분야 고객에게 소개해요.",
    benefits: ["작품 1개 추천 노출", "카테고리·유사 작업 하단", "조회·찜·문의 통계"],
    style: "",
    graphic: '<div class="mini"><div></div><div></div><div></div></div>',
  },
  {
    id: "profile",
    name: "프로필 부스트",
    price: "29,000원",
    desc: "나의 전문가 프로필을 고객에게 소개해요.",
    benefits: ["메인·디자이너 찾기 광고", "최대 3개 분야 · 대표작 3개", "예산·지역·납기 설정"],
    style: "purple",
    graphic:
      '<div class="mini"><div style="width:28px;height:28px;border-radius:50%"></div><div></div></div>',
  },
  {
    id: "banner",
    name: "프리미엄 배너",
    price: "99,000원",
    desc: "브랜드와 대표 작업을 넓은 영역에 보여줘요.",
    benefits: ["메인·카테고리 배너", "브랜드 소개 · 대표작 최대 6개", "소재 2종 비교 · 종료 보고서"],
    style: "yellow",
    graphic:
      '<div class="mini banner"><img src="assets/itdi-wordmark.png" alt=""><span class="ad">광고</span></div>',
  },
];
function renderProductCard({
  name,
  price,
  period,
  description,
  benefits,
  visual = "",
  priceNote = "",
  details,
}) {
  const items = benefits.map((benefit) => "<li>" + benefit + "</li>").join("");
  return (
    '<article class="product">' +
    visual +
    "<h3>" +
    name +
    "</h3>" +
    description +
    '<div class="price">' +
    price +
    " <small>/ " +
    period +
    "</small></div>" +
    priceNote +
    "<ul>" +
    items +
    "</ul>" +
    details +
    "</article>"
  );
}

document.getElementById("product-grid").innerHTML = products
  .map((product) =>
    renderProductCard({
      ...product,
      period: "14일",
      visual: '<div class="art ' + product.style + '">' + product.graphic + "</div>",
      description: '<p class="muted">' + product.desc + "</p>",
      details: '<button class="btn" data-product="' + product.id + '">광고 설정 보기</button>',
    }),
  )
  .join("");
const modal = document.getElementById("modal");
function openModal(title, description, fields = true) {
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-description").textContent = description;
  document.getElementById("modal-fields").hidden = !fields;
  const frame = window.frameElement;
  if (frame?.classList.contains("account-ad-preview")) {
    const opener = document.activeElement;
    modal.classList.add("ad-page-dialog");
    frame.after(modal);
    modal.addEventListener(
      "close",
      () => {
        document.body.append(modal);
        modal.classList.remove("ad-page-dialog");
        opener?.focus({ preventScroll: true });
      },
      { once: true },
    );
  }
  modal.showModal();
}
function selectProductCard(card) {
  card.parentElement.querySelectorAll(".product").forEach((item) => {
    item.classList.toggle("featured", item === card);
  });
}
const bundle = {
  starter: ["STARTER", "39,000원 · 두 부스트 각 14일"],
  growth: ["GROWTH", "109,000원 · 두 부스트 각 28일 · AI 광고 5만원"],
  dominate: ["DOMINATE", "299,000원 · 두 부스트와 배너 각 28일 · AI 광고 10만원"],
};
document.querySelectorAll("[data-product]").forEach(
  (b) =>
    (b.onclick = () => {
      const p = products.find((p) => p.id === b.dataset.product);
      if (p) {
        selectProductCard(b.closest(".product"));
        openModal(p.name, p.price + " · 14일 · " + p.benefits.join(" / "));
      } else openModal(...bundle[b.dataset.product]);
    }),
);
const won = (n) => n.toLocaleString("ko-KR") + "원";
const credits = [
  ["START", 30000, 0],
  ["GROWTH", 70000, 7000],
  ["PRO", 150000, 30000],
  ["SCALE", 300000, 75000],
];
let selected = 0;
document.getElementById("credits").innerHTML = credits
  .map(
    (c, i) =>
      '<button class="credit" aria-pressed="' +
      (i === 0) +
      '"><span>' +
      c[0] +
      "</span><strong>" +
      won(c[1]) +
      "</strong><small>사용 " +
      won(c[1] + c[2]) +
      '</small><span class="muted">' +
      (c[2] ? "지원금 " + won(c[2]) : "지원금 없음") +
      "</span></button>",
  )
  .join("");
function setCredit(i) {
  selected = i;
  document.querySelectorAll(".credit").forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
  const c = credits[i];
  document.getElementById("credit-total").textContent = won(c[1]);
  document.getElementById("credit-bonus").textContent =
    "총 사용 가능 " + won(c[1] + c[2]) + " · 지원금 " + won(c[2]);
}
document.querySelectorAll(".credit").forEach((b, i) => (b.onclick = () => setCredit(i)));
setCredit(0);
document.getElementById("charge").onclick = () =>
  openModal("AI 광고 충전 미리보기", won(credits[selected][1]) + " 선택 · 실제 결제 미연동", false);
document.getElementById("ai-preview").onclick = () => {
  const daily = document.getElementById("daily").valueAsNumber;
  document.getElementById("ai-status").textContent =
    daily >= 3000 ? "조건 확인 · 일 예산 " + won(daily) : "일 예산은 3,000원 이상 입력해 주세요.";
};
const plans = {
  personal: {
    names: ["FREE", "BASIC", "PLUS"],
    prices: ["무료", "19,900원", "49,900원"],
    rates: ["12%", "9%", "6%"],
    benefits: [
      ["작품 10개 · 동시 작업 3건", "기본 맞춤 의뢰 알림", "기본 매출 분석"],
      ["작품 50개 · 동시 작업 7건", "월 AI 광고 1만원 · 일반 광고 10% 할인", "실시간 맞춤 의뢰 알림"],
      ["작품 무제한 · 동시 작업 15건", "월 AI 광고 3만원 · 일반 광고 20% 할인", "광고 자동 운영 · 우선 지원"],
    ],
    rows: [
      ["AI 검색 / 프로젝트 제안", "일 10회 / 월 10회", "일 30회 / 월 50회", "일 100회 / 월 150회"],
      ["AI 견적 작성", "없음", "월 20회", "월 100회"],
      ["매출 분석 / 고객 관리", "기본 / 미제공", "상세 / 기본", "고급 / 고급"],
      ["동종 판매자 익명 통계", "없음", "기본", "상세"],
      ["외부 공유 페이지", "없음", "기본형", "맞춤형"],
    ],
  },
  business: {
    names: ["BUSINESS FREE", "BUSINESS PRO", "BUSINESS MAX"],
    prices: ["무료", "99,000원", "199,000원"],
    rates: ["12%", "6%", "5%"],
    benefits: [
      ["팀원 3명", "기본 권한 · 수동 업무 배정", "기본 브랜드 페이지"],
      ["팀원 10명", "월 광고 지원금 5만원 · 20% 할인", "상세 권한 · 자동 업무 배정"],
      ["팀원 30명", "월 광고 지원금 10만원 · 30% 할인", "맞춤 브랜드 페이지 · 전담 지원"],
    ],
    rows: [
      ["팀 권한 / 업무 배정", "기본 / 수동", "상세 / 자동", "상세 / 자동"],
      ["고객 관리 / 영업 분석", "기본 / 미제공", "고급 / 기본", "고급 / 고급"],
      ["팀원 매출 / 대형 의뢰 알림", "미제공 / 기본", "제공 / 맞춤", "제공 / 맞춤"],
      ["브랜드 페이지 / 전담 지원", "기본 / 미제공", "확장 / 미제공", "맞춤 / 제공"],
    ],
  },
};
function setPlan(kind) {
  const p = plans[kind];
  document
    .querySelectorAll("[data-plan]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.plan === kind)));
  document.getElementById("plan-grid").innerHTML = p.names
    .map((name, i) =>
      renderProductCard({
        name,
        price: p.prices[i],
        period: "월",
        description: "",
        priceNote: '<p class="muted">정식 오픈 거래 수수료 ' + p.rates[i] + "</p>",
        benefits: p.benefits[i],
        details: '<button class="btn" data-plan-index="' + i + '">혜택 확인</button>',
      }),
    )
    .join("");
  document.getElementById("plan-table").innerHTML =
    "<thead><tr><th>세부 혜택</th>" +
    p.names.map((n) => "<th>" + n + "</th>").join("") +
    "</tr></thead><tbody>" +
    p.rows.map((r) => "<tr>" + r.map((v) => "<td>" + v + "</td>").join("") + "</tr>").join("") +
    "</tbody>";
  document.querySelectorAll("[data-plan-index]").forEach(
    (b) =>
      (b.onclick = () => {
        selectProductCard(b.closest(".product"));
        openModal(
          p.names[b.dataset.planIndex],
          p.prices[b.dataset.planIndex] + " / 월 · 정식 오픈 검토 요율",
          false,
        );
      }),
  );
}
document.querySelectorAll("[data-plan]").forEach((b) => (b.onclick = () => setPlan(b.dataset.plan)));
setPlan("personal");
const creatives = [
  {
    art: '<img src="assets/morning-fold.png" alt="모닝폴드 카페 브랜딩">',
    name: "모닝폴드 스튜디오",
    title: "모닝폴드 카페 브랜딩",
    category: "로고·브랜딩",
    price: "₩600,000~",
  },
  {
    art: '<svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="520" height="300" fill="#e8ad90"/><g transform="rotate(-11 232 160)"><rect x="87" y="33" width="244" height="263" rx="2" fill="#7c4633" opacity=".24" transform="translate(12 12)"/><rect x="87" y="33" width="244" height="263" rx="2" fill="#f8e6ce"/><path d="M121 207c65-54 92 54 171-20v50H121z" fill="#f17651"/><circle cx="256" cy="105" r="33" fill="#f17651"/><text x="117" y="113" fill="#2e3731" font-family="Georgia,serif" font-size="45" font-style="italic">Sunday</text><text x="117" y="157" fill="#2e3731" font-family="Georgia,serif" font-size="45" font-style="italic">Market.</text></g><g transform="rotate(13 380 202)"><rect x="328" y="145" width="108" height="132" fill="#ab573e" opacity=".3" transform="translate(7 8)"/><rect x="328" y="145" width="108" height="132" fill="#ab4c38"/><circle cx="381" cy="192" r="22" fill="#f5bc6e"/><path d="M351 231h59m-59 9h59m-59 9h42" stroke="#f5bc6e" stroke-width="2"/></g></svg>',
    name: "페이퍼데이 디자인",
    title: "선데이 마켓 그래픽",
    category: "편집·인쇄",
    price: "₩350,000~",
  },
  {
    art: '<svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="520" height="300" fill="#c3c9e0"/><circle cx="320" cy="140" r="112" fill="#a9b3d6"/><g transform="rotate(-9 250 150)"><rect x="148" y="16" width="158" height="272" rx="20" fill="#49557e" opacity=".32" transform="translate(9 10)"/><rect x="148" y="16" width="158" height="272" rx="20" fill="#242b43"/><rect x="154" y="22" width="146" height="260" rx="16" fill="#f4f3eb"/><text x="169" y="62" fill="#313951" font-family="Georgia,serif" font-size="23" font-weight="bold">Field.</text><rect x="168" y="75" width="118" height="87" rx="6" fill="#7b89b5"/><circle cx="226" cy="116" r="28" fill="#dce2c5"/><path d="M215 122q20-28 37-7-12 27-37 7Z" fill="#778869"/><rect x="168" y="178" width="54" height="49" rx="4" fill="#d6dfc2"/><rect x="230" y="178" width="56" height="49" rx="4" fill="#e6cfb2"/><path d="M169 241h47m15 0h48m-110 11h30m32 0h36" stroke="#65718e" stroke-width="3"/></g><g transform="rotate(12 376 191)"><rect x="331" y="139" width="90" height="113" rx="11" fill="#eee8d9"/><circle cx="376" cy="179" r="22" fill="#8394bd"/><path d="M347 217h58m-48 8h38" stroke="#596789" stroke-width="3"/></g></svg>',
    name: "필드 인터페이스",
    title: "필드 숍 모바일 UI",
    category: "웹 UI·UX",
    price: "₩900,000~",
  },
];
function card(p, advertised, work) {
  return (
    '<article class="work-card ' +
    (advertised ? "sponsored" : "") +
    '"><div class="work-image">' +
    p.art +
    (advertised ? '<span class="ad">광고</span>' : "") +
    '</div><div class="copy"><small class="muted">' +
    p.category +
    "</small><h3>" +
    (work ? p.title : p.name) +
    '</h3><p class="muted">' +
    (work ? p.name : p.title) +
    "</p><strong>" +
    p.price +
    '</strong><a href="#customer">' +
    (work ? "작업사례 보기" : "프로필 보기") +
    " ↗</a></div></article>"
  );
}
document.querySelectorAll("[data-cards]").forEach((el) => {
  const type = el.dataset.cards;
  const list = type.startsWith("sponsored")
    ? [creatives[0]]
    : type.startsWith("organic")
      ? creatives.slice(1)
      : creatives;
  el.innerHTML = list
    .map((p, i) =>
      card(p, type.startsWith("sponsored") || (type === "profiles" && i === 0), type.includes("work")),
    )
    .join("");
});
document
  .querySelectorAll("[data-match]")
  .forEach(
    (b) =>
      (b.onclick = () =>
        (document.getElementById("match-status").textContent =
          "상세 프로필 확인 시 로그인 또는 회원가입을 안내합니다. 실제 과금은 진행하지 않아요.")),
  );

for (const grid of document.querySelectorAll("#plan-grid, #product-grid")) {
  grid.addEventListener("click", (event) => {
    if (event.target.closest("button, a, input, select, textarea")) return;
    const card = event.target.closest(".product");
    if (card) selectProductCard(card);
  });
}

const params = new URLSearchParams(location.search);
const embeddedFrame = window.frameElement;
const embeddedRole = embeddedFrame?.dataset.embedded || params.get("embedded");
if (window.parent !== window && ["designer", "studio"].includes(embeddedRole)) {
  document.documentElement.classList.add("embedded");
  if (embeddedRole === "studio") {
    setPlan("business");
    document.querySelector(".stats .stat strong").textContent = "BUSINESS FREE";
    document.querySelector(".stats .stat span").textContent = "기업·비즈니스 팀";
  }
  document.querySelectorAll('#seller [data-view="customer"]').forEach((button) => {
    const link = document.createElement("a");
    link.className = button.className;
    link.href = "ad-subscription-preview.html?surface=" + (button.dataset.surface || "home");
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = button.textContent;
    button.replaceWith(link);
  });
  const seller = document.getElementById("seller");
  new ResizeObserver(() => {
    if (embeddedFrame) embeddedFrame.style.height = Math.ceil(seller.getBoundingClientRect().height) + "px";
  }).observe(seller);
} else if (["home", "designer", "portfolio", "match"].includes(params.get("surface"))) {
  view("customer", params.get("surface"));
}
