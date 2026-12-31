/* ===== category-icons.js ===== */
"use strict";

// Shared filenames for supplied default/hover artwork, indexed by stable category ID.
const categoryAssetNames = [
  "branding",
  "print",
  "detail",
  "web",
  "social",
  "package",
  "character",
  "3d",
  "industrial",
  "interior",
  "signage",
  "fashion",
  "motion",
  "presentation",
  "specialist",
  "all",
];
function categoryIllustration(index) {
  const name = categoryAssetNames[index];
  const base =
    '<img class="category-base-image" src="assets/category-default/' +
    name +
    '.png" alt="" aria-hidden="true" width="500" height="500" decoding="async">';
  return (
    base +
    '<img class="category-hover-image" src="assets/category-hover/' +
    name +
    '.png" alt="" aria-hidden="true" width="80" height="80" decoding="async">'
  );
}

/* ===== account-ui.js ===== */
("use strict");

// Account and messaging design preview. No authentication or network transport.
const previewRoles = { client: "고객", designer: "디자이너", studio: "스튜디오" };
const previewMenus = {
  client: [
    ["overview", "대시보드"],
    ["projects", "내 프로젝트"],
    ["requests", "보낸 문의·견적"],
    ["messages", "메시지"],
    ["orders", "계약·결제"],
    ["settings", "내 정보 설정"],
  ],
  designer: [
    ["overview", "대시보드"],
    ["profile", "프로필 관리"],
    ["services", "서비스 관리"],
    ["portfolio", "포트폴리오 관리"],
    ["projects", "프로젝트 찾기"],
    ["requests", "받은 문의·견적"],
    ["messages", "메시지"],
    ["orders", "작업·계약"],
    ["payouts", "정산"],
    ["ads", "광고·구독"],
    ["settings", "내 정보 설정"],
  ],
  studio: [
    ["overview", "대시보드"],
    ["profile", "기업 프로필"],
    ["team", "팀원 관리"],
    ["services", "서비스 관리"],
    ["portfolio", "포트폴리오 관리"],
    ["projects", "프로젝트 찾기"],
    ["requests", "받은 문의·견적"],
    ["messages", "통합 메시지"],
    ["orders", "작업·계약"],
    ["payouts", "정산 관리"],
    ["ads", "광고·구독"],
    ["settings", "내 정보 설정"],
  ],
};
const previewProfiles = {};
const previewTeams = [];
const previewUnread = new Set(["paper"]);
const previewFiles = new Set();
const previewRequests = [
  {
    id: "brand",
    person: "morning",
    type: "견적 요청",
    title: "카페 로고와 메뉴판 제작",
    body: "새로 여는 카페의 로고와 메뉴판을 준비하고 싶어요. 원본 파일 제공 여부와 일정을 알려주세요.",
    budget: "600,000원",
    period: "일정 협의",
    replies: [],
  },
  {
    id: "web",
    person: "field",
    type: "문의",
    title: "모바일 쇼핑몰 디자인 문의",
    body: "상품 탐색 화면과 상세 화면을 함께 의뢰할 수 있을까요?",
    budget: "협의",
    period: "일정 협의",
    replies: [{ text: "네, 필요한 화면 범위를 먼저 함께 정리해볼 수 있어요.", mine: false }],
  },
];
function safeRole(role) {
  return Object.hasOwn(previewRoles, role) ? role : "client";
}
function previewNotice() {
  return '<p class="notice">디자인 검토용 예시예요. 실제 계정·서버와 연결되지 않으며, 수정·대화·첨부 내용은 새로고침 전까지만 유지돼요.</p>';
}
function profileFor(role) {
  if (!previewProfiles[role])
    previewProfiles[role] = {
      name: role === "studio" ? "잇디 스튜디오" : role === "designer" ? "김디자인" : "김고객",
      headline: "브랜드의 이야기를 디자인합니다.",
      bio: "필요한 작업을 함께 살펴보고 어울리는 디자인을 제안해요.",
      region: "대전",
      career: "3",
      tools: "Figma, Illustrator",
      specialties: ["0"],
      available: true,
    };
  return previewProfiles[role];
}
function accountHref(key, role) {
  return key === "overview"
    ? "#my/" + role
    : key === "messages"
      ? "#messages"
      : key === "requests"
        ? "#requests/" + role
        : key === "projects"
          ? role === "client"
            ? "#my-projects"
            : "#projects"
          : "#manage/" + key + "/" + role;
}
function accountShell(role, active, title, content) {
  role = safeRole(role);
  const profile = profileFor(role);
  view.innerHTML =
    heading("MY ITDI", title, "의뢰와 작업, 대화를 한곳에서 관리하세요.") +
    previewNotice() +
    '<nav class="role-preview" aria-label="회원 유형 미리보기"><span>회원 유형 미리보기</span>' +
    Object.entries(previewRoles)
      .map(
        ([key, label]) =>
          '<a href="#my/' + key + '"' + (key === role ? ' aria-current="page"' : "") + ">" + label + "</a>",
      )
      .join("") +
    "</nav>" +
    '<div class="account-layout"><aside class="account-sidebar"><div class="account-identity"><span class="account-avatar" aria-hidden="true">' +
    escapeHtml(profile.name.slice(0, 1)) +
    "</span><strong>" +
    escapeHtml(profile.name) +
    "</strong><small>" +
    previewRoles[role] +
    ' · 예시 계정</small></div><nav aria-label="마이페이지 메뉴">' +
    previewMenus[role]
      .map(
        ([key, label]) =>
          '<a href="' +
          accountHref(key, role) +
          '"' +
          (active === key ? ' aria-current="page"' : "") +
          ">" +
          label +
          "</a>",
      )
      .join("") +
    '</nav></aside><div class="account-body">' +
    content +
    "</div></div>";
}
function sellerAccountLayout(role, active = "overview") {
  view.querySelector(".account-layout").classList.add("seller-dashboard");
  view.querySelector(".page-head").classList.add("seller-dashboard-head");
  view.append(view.querySelector(":scope > .notice"), view.querySelector(".role-preview"));
  const links = [
    ["overview", "내 현황", accountHref("overview", role)],
    ["activities", "빠른 관리", "#my/" + role + "/activities"],
    ["settings", "프로필 설정", "#my/" + role + "/settings"],
    ["portfolio", "포트폴리오 관리", accountHref("portfolio", role)],
    ["ads", "베타 기능", accountHref("ads", role)],
  ];
  view.querySelector(".account-sidebar nav").innerHTML =
    links.map(([key, label, href]) =>
      '<a href="' + href + '"' + (key === active ? ' aria-current="page"' : "") + '>' + label + '</a>',
    ).join("") + '<a class="seller-exit" href="#home">미리보기 종료</a>';
}

function sellerDashboard(role, section) {
  const profile = profileFor(role);
  const activityDescriptions = {
    profile: "소개, 경력, 전문 분야 및 활동 정보 관리",
    services: "판매 서비스 등록 및 수정",
    portfolio: "작업물 등록 및 관리",
    projects: "고객 의뢰 프로젝트 탐색",
    requests: "고객이 보낸 문의와 견적 요청 확인",
    messages: "고객 문의 및 채팅",
    orders: "계약 및 진행 중인 작업",
    payouts: "정산 내역과 안내 확인",
    team: "팀원과 역할 관리",
  };
  const activities = previewMenus[role]
    .filter(([key]) => Object.hasOwn(activityDescriptions, key))
    .map(([key, label]) =>
      '<a href="' + accountHref(key, role) + '"><strong>' + ({ portfolio: "포트폴리오", payouts: "정산 안내 ↗" }[key] || label) +
      '</strong><small>' + activityDescriptions[key] + '</small></a>',
    )
    .join("");
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const description = "프로필에서 한 줄 소개와 자기소개를 작성하고 공개 정보를 확인하세요.";
  accountShell(role, "overview", "마이페이지", `
    <section class="account-welcome" id="seller-overview" aria-labelledby="seller-welcome-title">
      <p class="eyebrow">MY WORKSPACE</p>
      <h2 id="seller-welcome-title">${escapeHtml(profile.name)}님, 안녕하세요.</h2>
      <div class="seller-welcome-note"><strong>${previewRoles[role]} · 예시 계정</strong><p>${description}</p></div>
      ${action(accountHref("profile", role), "프로필 확인")}
    </section>
    <dl class="seller-account-facts">
      <div><dt>회원 유형</dt><dd>${previewRoles[role]}</dd></div>
      <div><dt>이메일</dt><dd>예시 계정</dd></div>
      <div><dt>닉네임</dt><dd>${escapeHtml(profile.name)}</dd></div>
    </dl>
    <section class="panel seller-settings" id="seller-settings" aria-labelledby="seller-settings-title">
      <h2 id="seller-settings-title">프로필 설정</h2>
      <p>공개 프로필에 표시할 연락 가능 정보와 세금계산서 발행 여부를 관리해요.</p>
      <form id="seller-settings-form">
        <label class="field">세금계산서 발행 여부<select name="invoice">
          <option value="">미등록</option><option value="yes">발행 가능</option><option value="no">발행 불가</option>
        </select></label>
        <fieldset><legend>연락 가능 요일 · 한국 시간</legend><div class="seller-days">
          ${days.map((day) => '<label><input type="checkbox" name="day" value="' + day + '"><span>' + day + '</span></label>').join("")}
        </div></fieldset>
        <button class="seller-clear-days" type="button">연락 시간 표시 해제</button>
        <div class="seller-contact-hours" hidden>
          <label class="field">시작 시간<input type="time" name="start"></label>
          <label class="field">종료 시간<input type="time" name="end"></label>
        </div>
        <p>요일을 선택하면 시간을 설정할 수 있어요.</p>
        <button class="button primary" type="submit">프로필 설정 저장</button>
        <p class="seller-settings-status" role="status" hidden></p>
      </form>
    </section>
    <section class="panel seller-activities" id="seller-activities" aria-labelledby="seller-activities-title">
      <p class="eyebrow">${role === "studio" ? "STUDIO" : "DESIGNER"}</p><h2 id="seller-activities-title">${previewRoles[role]} 활동 관리</h2>
      <div class="account-shortcuts">${activities}</div>
    </section>
    <a class="seller-dashboard-link" id="seller-beta" href="${accountHref("ads", role)}">
      <strong>잇디 베타 기능 및 관리 메뉴</strong><small>광고 상품, AI 매칭 광고, 월 구독과 광고 성과를 확인해요.</small>
    </a>
    <a class="seller-dashboard-link" href="${accountHref("settings", role)}">
      <strong>계정 설정 ↗</strong><small>내 계정 정보를 확인해요.</small>
    </a>
    <section id="seller-portfolio" aria-labelledby="saved-portfolio-title">
      <div class="account-section-head"><h2 id="saved-portfolio-title">스크랩한 포트폴리오</h2><a href="#portfolio">포트폴리오 찾기 ↗</a></div>
      <div id="saved-portfolio-list" aria-live="polite"></div>
    </section>
    <section aria-labelledby="saved-designers-title">
      <div class="account-section-head"><h2 id="saved-designers-title">스크랩한 디자이너</h2><a href="#designers">디자이너 찾기 ↗</a></div>
      <div id="saved-designer-list" aria-live="polite"></div>
    </section>
  `);
  sellerAccountLayout(role, section);
  const targetSections = { activities: "seller-activities", settings: "seller-settings" };
  if (Object.hasOwn(targetSections, section)) {
    const target = view.querySelector("#" + targetSections[section]);
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }

  const form = view.querySelector("#seller-settings-form");
  const settings = profile.contactSettings ?? { invoice: "", days: [], start: "09:00", end: "18:00" };
  const dayInputs = [...form.querySelectorAll('[name="day"]')];
  form.elements.invoice.value = settings.invoice;
  form.elements.start.value = settings.start;
  form.elements.end.value = settings.end;
  dayInputs.forEach((input) => { input.checked = settings.days.includes(input.value); });
  const updateHours = () => {
    form.querySelector(".seller-contact-hours").hidden = !dayInputs.some((input) => input.checked);
  };
  updateHours();
  form.addEventListener("change", updateHours);
  form.querySelector(".seller-clear-days").onclick = () => {
    dayInputs.forEach((input) => { input.checked = false; });
    updateHours();
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    profile.contactSettings = {
      invoice: form.elements.invoice.value,
      days: dayInputs.filter((input) => input.checked).map((input) => input.value),
      start: form.elements.start.value,
      end: form.elements.end.value,
    };
    const status = form.querySelector(".seller-settings-status");
    status.textContent = "이 탭에 예시 설정을 저장했어요.";
    status.hidden = false;
  };
  renderSavedDesigners();
  renderSavedPortfolio();
}

function myPage(role, section) {
  role = safeRole(role);
  if (role !== "client") return sellerDashboard(role, section);
  const count = role === "client" ? draftProjects.length : previewRequests.length;
  accountShell(
    role,
    "overview",
    "마이페이지",
    '<section class="account-welcome"><p class="eyebrow">' +
      previewRoles[role] +
      " WORKSPACE</p><h2>" +
      escapeHtml(profileFor(role).name) +
      "님, 반가워요.</h2><p>" +
      (role === "client"
        ? "필요한 디자인을 의뢰하고 디자이너와 대화를 이어가세요."
        : "나의 작업을 소개하고 새로운 프로젝트를 만나보세요.") +
      "</p>" +
      action(
        role === "client" ? "#request" : accountHref("profile", role),
        role === "client" ? "새 프로젝트 의뢰" : "프로필 관리",
      ) +
      '</section><div class="account-stats"><a href="' +
      accountHref(role === "client" ? "projects" : "requests", role) +
      '"><span>' +
      (role === "client" ? "이 탭의 내 프로젝트" : "받은 문의 예시") +
      "</span><strong>" +
      count +
      '</strong></a><a href="#messages"><span>새 메시지 예시</span><strong>' +
      previewUnread.size +
      '</strong></a><a href="' +
      accountHref("orders", role) +
      '"><span>수락한 견적 예시</span><strong>' +
      demoOrders.size +
      '</strong></a></div><section><div class="account-section-head"><h2>빠른 관리</h2><span>필요한 메뉴로 바로 이동하세요.</span></div><div class="account-shortcuts">' +
      previewMenus[role]
        .filter(([key]) => !["overview", "settings"].includes(key))
        .map(
          ([key, label]) =>
            '<a href="' +
            accountHref(key, role) +
            '"><span class="shortcut-mark" aria-hidden="true">' +
            ({
              profile: "◉",
              messages: "✉",
              portfolio: "▧",
              requests: "▤",
              projects: "▦",
              services: "◇",
              orders: "▣",
              team: "♧",
              payouts: "₩",
            }[key] || "○") +
            "</span><strong>" +
            label +
            "</strong><small>" +
            ({
              profile: "소개와 전문 분야를 정리해요",
              messages: "진행 중인 대화를 이어가요",
              portfolio: "대표 작업을 확인해요",
              requests: "문의 내용과 답변을 확인해요",
              projects: "프로젝트와 제안을 살펴봐요",
              services: "등록한 서비스를 확인해요",
              orders: "견적과 작업 흐름을 확인해요",
              team: "팀 구성을 관리해요",
              payouts: "정산 화면을 확인해요",
            }[key] || "") +
            "</small></a>",
        )
        .join("") +
      "</div></section>",
  );
  view
    .querySelector(".account-body")
    .insertAdjacentHTML(
      "beforeend",
      '<section aria-labelledby="saved-designers-title"><div class="account-section-head"><h2 id="saved-designers-title">스크랩한 디자이너</h2>' +
        '<a href="#designers">디자이너 찾기 ↗</a></div><div id="saved-designer-list" aria-live="polite"></div></section>',
    );
  renderSavedDesigners();
  view
    .querySelector(".account-body")
    .insertAdjacentHTML(
      "beforeend",
      '<section aria-labelledby="saved-portfolio-title"><div class="account-section-head"><h2 id="saved-portfolio-title">스크랩한 포트폴리오</h2>' +
        '<a href="#portfolio">포트폴리오 찾기 ↗</a></div><div id="saved-portfolio-list" aria-live="polite"></div></section>',
    );
  renderSavedPortfolio();
}
function managePage(key, role) {
  role = safeRole(role);
  if (key === "ads") {
    if (role === "client") return missing();
    accountShell(
      role,
      "ads",
      "마이페이지",
      '<section class="seller-ad-heading" aria-labelledby="seller-ad-title"><p class="eyebrow">잇디 베타 기능</p><h2 id="seller-ad-title">광고·구독</h2></section>' +
        '<iframe class="account-ad-preview" title="광고·구독 상품과 성과 미리보기"></iframe>',
    );
    sellerAccountLayout(role, "ads");
    const frame = view.querySelector(".account-ad-preview");
    frame.dataset.embedded = role;
    if (location.protocol === "file:") {
      frame.srcdoc = [
        '<!doctype html><html lang="ko"><head><meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        '<title>잇디 광고·구독</title><link rel="stylesheet" href="ad-subscription.css?v=markup-valid-1">',
        '<script defer src="ad-subscription-markup.js?v=markup-valid-1"></script>',
        '<script defer src="ad-subscription.js"></script>',
        '</head><body></body></html>',
      ].join("");
    } else {
      frame.src = "ad-subscription-preview.html?v=markup-valid-1&embedded=" + role;
    }
    return;
  }
  const titles = {
    profile: role === "studio" ? "기업 프로필 관리" : "프로필 관리",
    settings: "내 정보 설정",
    team: "팀원 관리",
    services: "서비스 관리",
    portfolio: "포트폴리오 관리",
    orders: role === "client" ? "계약·결제" : "작업·계약",
    payouts: "정산 관리",
  };
  if (!Object.hasOwn(titles, key)) return missing();
  const p = profileFor(role);
  let content = "";
  if (key === "profile" || key === "settings") {
    content =
      '<form id="profile-preview-form" class="panel form-fields"><h2>' +
      titles[key] +
      '</h2><label class="field">' +
      (role === "studio" ? "스튜디오명" : "활동명") +
      '<input name="name" required maxlength="40" value="' +
      escapeHtml(p.name) +
      '"></label>' +
      (key === "profile"
        ? '<label class="field">한 줄 소개<input name="headline" maxlength="100" value="' +
          escapeHtml(p.headline) +
          '"></label><label class="field">상세 소개<textarea name="bio" rows="4" maxlength="1500">' +
          escapeHtml(p.bio) +
          '</textarea></label><fieldset class="specialty-fields"><legend>전문 분야</legend>' +
          categories
            .map(
              ([label], i) =>
                '<label><input type="checkbox" name="specialties" value="' +
                i +
                '"' +
                (p.specialties.includes(String(i)) ? " checked" : "") +
                ">" +
                label +
                "</label>",
            )
            .join("") +
          '</fieldset><div class="form-row"><label class="field">활동 지역<input name="region" maxlength="50" value="' +
          escapeHtml(p.region) +
          '"></label><label class="field">경력 (년)<input type="number" name="career" min="0" max="80" value="' +
          escapeHtml(p.career) +
          '"></label></div><label class="field">사용 도구<input name="tools" maxlength="150" value="' +
          escapeHtml(p.tools) +
          '"></label><label class="available-check"><input name="available" type="checkbox"' +
          (p.available ? " checked" : "") +
          "> 현재 작업 의뢰를 받을 수 있어요</label>"
        : '<p class="section-note">계정 비밀번호나 실제 개인정보는 이 검토 화면에서 입력받지 않아요.</p>') +
      '<p id="profile-result" role="status"></p><div><button class="button primary" type="submit">예시 정보 저장</button></div></form>';
  } else if (key === "portfolio" || key === "services") {
    content =
      '<section><div class="account-section-head"><h2>' +
      titles[key] +
      '</h2><span>기존 예시 데이터</span></div><p class="notice">아래 카드는 관리 화면 검토용이에요. 등록·수정·공개 처리는 베타 서비스 연결 후 사용할 수 있어요.</p><div class="card-grid">' +
      creatives
        .map((person) => creativeCard(person, key === "portfolio" ? "portfolio" : "services"))
        .join("") +
      "</div></section>";
  } else if (key === "orders") {
    content =
      '<section class="panel"><h2>' +
      titles[key] +
      "</h2><p>견적을 수락한 작업을 확인하세요.</p>" +
      ([...demoOrders].length
        ? [...demoOrders]
            .map((id) => {
              const person = creatives.find((item) => item.id === id);
              return (
                '<div class="account-list-row"><div><strong>' +
                person.service +
                "</strong><p>" +
                person.name +
                " · 작업 대기</p></div>" +
                action("#order/" + id, "주문 보기", "outline") +
                "</div>"
              );
            })
            .join("")
        : '<div class="account-empty"><p>아직 수락한 예시 견적이 없어요.</p>' +
          action("#quote/morning", "예시 견적서 보기", "outline") +
          "</div>") +
      "</section>";
  } else if (key === "team") {
    content =
      '<section class="panel"><h2>함께하는 팀원</h2><p class="section-note">실제 초대를 발송하지 않는 팀 구성 미리보기예요.</p><div class="account-list-row"><div><strong>' +
      escapeHtml(p.name) +
      "</strong><p>대표 · 관리자</p></div></div>" +
      previewTeams
        .map(
          (name) =>
            '<div class="account-list-row"><strong>' +
            escapeHtml(name) +
            "</strong><span>예시 팀원</span></div>",
        )
        .join("") +
      '<form id="team-preview-form" class="form-fields"><label class="field">예시 팀원 이름<input name="name" maxlength="40" required></label><div><button class="button outline" type="submit">예시 팀원 추가</button></div></form></section>';
  } else {
    content =
      '<section class="panel"><h2>정산 내역</h2><div class="account-empty"><span class="empty-symbol" aria-hidden="true">₩</span><h3>아직 정산 내역이 없어요</h3><p>현재 초안에는 실제 결제·매출 데이터가 연결되어 있지 않아요.</p></div></section>';
  }
  accountShell(role, key, titles[key], content);
  view.querySelector("#profile-preview-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const f = event.currentTarget;
    if (!f.elements.name.value.trim()) {
      f.elements.name.setCustomValidity("활동명을 입력해주세요.");
      f.elements.name.reportValidity();
      return;
    }
    p.name = f.elements.name.value.trim();
    if (key === "profile") {
      for (const field of ["headline", "bio", "region", "career", "tools"])
        p[field] = f.elements[field].value.trim();
      p.specialties = [...f.querySelectorAll('[name="specialties"]:checked')].map((input) => input.value);
      p.available = f.elements.available.checked;
    }
    view.querySelector("#profile-result").textContent = "예시 정보를 저장했어요. 새로고침 전까지 유지돼요.";
    view.querySelector(".account-identity strong").textContent = p.name;
    view.querySelector(".account-avatar").textContent = p.name.slice(0, 1);
  });
  view
    .querySelector('#profile-preview-form [name="name"]')
    ?.addEventListener("input", (event) => event.target.setCustomValidity(""));
  view.querySelector("#team-preview-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = event.currentTarget.elements.name.value.trim();
    if (!name) return;
    previewTeams.push(name);
    managePage("team", role);
    announce("예시 팀원을 추가했어요.");
  });
}
function requestInbox(role, filter = "all") {
  role = safeRole(role);
  const items = previewRequests.filter((item) => filter !== "waiting" || !item.replies.length);
  accountShell(
    role,
    "requests",
    role === "client" ? "보낸 문의·견적" : "받은 문의·견적",
    '<section><div class="account-section-head"><h2>문의함</h2><span>예시 문의 ' +
      previewRequests.length +
      '건</span></div><nav class="trade-tabs" aria-label="문의 상태"><a href="#requests/' +
      role +
      '/all"' +
      (filter !== "waiting" ? ' aria-current="page"' : "") +
      '>전체</a><a href="#requests/' +
      role +
      '/waiting"' +
      (filter === "waiting" ? ' aria-current="page"' : "") +
      ">답변 대기</a></nav>" +
      (items.length
        ? items
            .map(
              (item) =>
                '<article class="panel inbox-card"><div><span class="tag">' +
                item.type +
                '</span><span class="inbox-status">' +
                (item.replies.length ? "답변 있음" : "답변 대기") +
                "</span><h3>" +
                item.title +
                "</h3><p>" +
                creatives.find((p) => p.id === item.person).name +
                " · 예시 문의</p><p>" +
                item.body +
                "</p></div>" +
                action("#request-detail/" + item.id + "/" + role, "상세·답변 보기", "outline") +
                "</article>",
            )
            .join("")
        : '<div class="empty"><h3>답변 대기 중인 문의가 없어요</h3></div>') +
      "</section>",
  );
}
function requestThread(id, role) {
  role = safeRole(role);
  const item = previewRequests.find((r) => r.id === id);
  if (!item) return missing();
  accountShell(
    role,
    "requests",
    "문의 상세",
    '<div class="actions">' +
      action("#requests/" + role, "문의함으로", "outline") +
      action("#chat/" + item.person, "채팅으로 이어가기", "outline") +
      '</div><section class="panel form-fields"><span class="tag">' +
      item.type +
      "</span><h2>" +
      item.title +
      "</h2><p>" +
      item.body +
      '</p><dl class="summary"><div><dt>예산</dt><dd>' +
      item.budget +
      "</dd></div><div><dt>희망 완료일</dt><dd>" +
      item.period +
      '</dd></div></dl></section><section class="panel"><h2>답변 내역</h2><ol class="inbox-replies">' +
      item.replies
        .map(
          (reply) =>
            "<li><strong>" +
            (reply.mine ? "내 답변" : "예시 답변") +
            "</strong><p>" +
            escapeHtml(reply.text) +
            "</p></li>",
        )
        .join("") +
      "</ol>" +
      (!item.replies.length ? '<p class="section-note">아직 답변이 없어요.</p>' : "") +
      '<form id="inbox-reply-form" class="form-fields"><label class="field">답변 작성<textarea name="message" required maxlength="1500" rows="3"></textarea></label><div><button class="button primary" type="submit">예시 답변 남기기</button></div></form></section>',
  );
  view.querySelector("#inbox-reply-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = event.currentTarget.elements.message.value.trim();
    if (!text) return;
    item.replies.push({ text, mine: true });
    requestThread(id, role);
    announce("예시 답변을 남겼어요. 실제로 전송되지는 않아요.");
  });
}
function uiConversation(person) {
  const messages = conversation(person);
  for (let i = 0; i < messages.length; i++)
    if (typeof messages[i] === "string")
      messages[i] = { text: messages[i], mine: i > 0, time: new Date(), files: [] };
  return messages;
}
function chatAvatar(person) {
  return (
    '<span class="chat-avatar avatar-' +
    person.art +
    '" aria-hidden="true">' +
    person.name.slice(0, 1) +
    "</span>"
  );
}
function messagesPage(id) {
  const selected = creatives.find((person) => person.id === id);
  if (id && !selected) return missing();
  if (selected) previewUnread.delete(selected.id);
  view.innerHTML =
    heading("MESSAGES", "메시지", "의뢰부터 납품까지, 필요한 이야기를 이어가세요.") +
    previewNotice() +
    '<div class="messenger' +
    (selected ? " has-conversation" : "") +
    '"><aside class="conversation-sidebar"><div class="conversation-sidebar-head"><h2>대화 목록</h2><span>' +
    creatives.length +
    '</span></div><label class="field conversation-search"><span class="visually-hidden">대화 상대 검색</span><input type="search" id="conversation-search" placeholder="이름이나 분야 검색"></label><div id="conversation-list">' +
    creatives
      .map((person) => {
        const messages = uiConversation(person),
          last = messages.at(-1);
        return (
          '<a class="conversation-item" href="#chat/' +
          person.id +
          '" data-conversation="' +
          person.id +
          '"' +
          (selected?.id === person.id ? ' aria-current="page"' : "") +
          ">" +
          chatAvatar(person) +
          "<span><strong>" +
          person.name +
          "</strong><small>" +
          escapeHtml(last.text || "첨부파일") +
          "</small></span>" +
          (previewUnread.has(person.id)
            ? '<b class="unread-pill" aria-label="읽지 않은 예시 메시지 1개">1</b>'
            : "") +
          "</a>"
        );
      })
      .join("") +
    '</div><p id="conversation-empty" class="section-note" hidden>검색 결과가 없어요.</p></aside><section class="conversation-main">' +
    (selected
      ? '<header class="conversation-header"><a class="mobile-conversation-back" href="#messages" aria-label="대화 목록으로">‹ 목록</a>' +
        chatAvatar(selected) +
        "<div><h2>" +
        selected.name +
        '</h2><p>예시 대화 · 실시간 연결 전</p></div><a class="text-link" href="#designer/' +
        selected.id +
        '">프로필</a></header><div class="conversation-context"><span>' +
        selected.service +
        '</span><a href="#quote/' +
        selected.id +
        '">견적서 보기</a></div><ol class="chat-log" aria-label="대화 내역" aria-live="polite"></ol><form id="chat-form" class="chat-composer"><label class="visually-hidden" for="chat-message">메시지</label><textarea id="chat-message" name="message" rows="2" maxlength="1500" placeholder="메시지를 입력해주세요"></textarea><div class="attachment-pending" id="attachment-pending"></div><p id="attachment-error" class="error" role="alert" hidden></p><div class="composer-actions"><label class="attach-control">＋ 파일 첨부<input id="chat-files" type="file" multiple accept="image/*,.pdf,.ai,.psd,.zip"></label><small>파일당 20MB · 최대 5개</small><button class="button primary" type="submit">보내기</button></div><p class="composer-note">첨부는 이 화면에서만 미리보기·다운로드되며 서버로 업로드되지 않아요.</p></form>'
      : '<div class="conversation-placeholder"><span aria-hidden="true">✉</span><h2>대화를 선택해주세요</h2><p>왼쪽 목록에서 디자이너를 선택하면<br>메시지와 견적을 확인할 수 있어요.</p></div>') +
    "</section></div>";
  view.querySelector("#conversation-search").addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    let count = 0;
    view.querySelectorAll("[data-conversation]").forEach((link) => {
      const person = creatives.find((p) => p.id === link.dataset.conversation);
      link.hidden = !(person.name + categoryName(person.category)).toLowerCase().includes(query);
      if (!link.hidden) count++;
    });
    view.querySelector("#conversation-empty").hidden = count > 0;
  });
  if (!selected) return;
  const messages = uiConversation(selected),
    log = view.querySelector(".chat-log");
  let pending = [];
  function renderLog() {
    log.innerHTML =
      '<li class="chat-day">예시 대화</li>' +
      messages
        .map(
          (message) =>
            '<li class="chat-message' +
            (message.mine ? " mine" : "") +
            '"><div class="chat-bubble">' +
            (message.text ? "<p>" + escapeHtml(message.text) + "</p>" : "") +
            (message.files || [])
              .map(
                (file) =>
                  '<a class="chat-file" href="' +
                  file.url +
                  '" download="' +
                  escapeHtml(file.name) +
                  '">' +
                  (file.type.startsWith("image/")
                    ? '<img src="' + file.url + '" alt="첨부 이미지 미리보기">'
                    : '<span aria-hidden="true">▤</span>') +
                  "<span>" +
                  escapeHtml(file.name) +
                  "<small>" +
                  number.format(Math.ceil(file.size / 1024)) +
                  " KB · 다운로드</small></span></a>",
              )
              .join("") +
            "</div><small>" +
            new Intl.DateTimeFormat("ko-KR", { hour: "2-digit", minute: "2-digit" }).format(message.time) +
            (message.mine ? " · 전송 미리보기" : " · 예시 메시지") +
            "</small></li>",
        )
        .join("");
    log.scrollTop = log.scrollHeight;
  }
  function renderPending() {
    view.querySelector("#attachment-pending").innerHTML = pending
      .map(
        (file, i) =>
          "<span>" +
          escapeHtml(file.name) +
          '<button type="button" data-remove-file="' +
          i +
          '" aria-label="' +
          escapeHtml(file.name) +
          ' 첨부 취소">×</button></span>',
      )
      .join("");
  }
  view.querySelector("#chat-files").addEventListener("change", (event) => {
    const error = view.querySelector("#attachment-error");
    error.hidden = true;
    for (const file of event.target.files) {
      if (file.size > 20 * 1024 * 1024 || pending.length >= 5) {
        error.textContent = "파일당 20MB 이하, 한 번에 최대 5개까지 선택해주세요.";
        error.hidden = false;
        continue;
      }
      pending.push(file);
    }
    event.target.value = "";
    renderPending();
  });
  view.querySelector("#attachment-pending").addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-file]");
    if (button) {
      pending.splice(Number(button.dataset.removeFile), 1);
      renderPending();
    }
  });
  view.querySelector("#chat-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = event.currentTarget.elements.message;
    const text = input.value.trim();
    if (!text && !pending.length) {
      input.focus();
      return;
    }
    const files = pending.map((file) => {
      const url = URL.createObjectURL(file);
      previewFiles.add(url);
      return { url, name: file.name, type: file.type, size: file.size };
    });
    messages.push({ text, mine: true, time: new Date(), files });
    pending = [];
    input.value = "";
    renderPending();
    renderLog();
    const item = view.querySelector('[data-conversation="' + selected.id + '"] small');
    item.textContent = text || "첨부파일";
    announce("이 화면에 예시 메시지를 추가했어요.");
    input.focus();
  });
  renderLog();
}
window.addEventListener("beforeunload", () => previewFiles.forEach((url) => URL.revokeObjectURL(url)));

/* ===== home-art.js ===== */
("use strict");

// Original vector artwork for the ITDI homepage. All illustrations share one palette.
const homeArtwork = {
  work: '<ellipse cx="120" cy="147" rx="85" ry="10" fill="#173c3310" stroke="none"/><g transform="rotate(-8 92 83)"><rect x="38" y="34" width="119" height="99" rx="15" fill="#BBB0EA"/><rect x="48" y="23" width="119" height="99" rx="15" fill="#fff"/><path d="M49 47h117"/><circle cx="60" cy="36" r="2" fill="#243b35" stroke="none"/><circle cx="69" cy="36" r="2" fill="#243b35" stroke="none"/><rect x="61" y="60" width="38" height="45" rx="8" fill="#C5EBDD" stroke="none"/><path d="m68 94 11-18 12 18M110 68h37m-37 12h26m-26 12h18"/></g><g transform="rotate(10 174 108)"><rect x="146" y="69" width="55" height="75" rx="14" fill="#27B597"/><circle cx="173" cy="99" r="12" fill="#fff"/><path d="M164 122h18" stroke="#fff"/></g><path d="M26 39v12m-6-6h12m175-13 4 8 9 2-7 6 1 9-7-5-8 3 3-8-5-7 9-1Z" stroke="#8b7bb8"/>',
  brief:
    '<ellipse cx="120" cy="147" rx="80" ry="10" fill="#173c3310" stroke="none"/><g transform="rotate(6 112 81)"><rect x="62" y="24" width="109" height="120" rx="16" fill="#fff"/><rect x="91" y="16" width="49" height="20" rx="8" fill="#27B597"/><rect x="79" y="52" width="16" height="16" rx="5" fill="#E7F4EE"/><path d="m83 59 4 4 6-8m13 5h45M80 83h69m-69 14h55m-55 14h38"/><path d="M151 122h.01" stroke-width="7" stroke="#BBB0EA"/></g><g transform="rotate(31 178 96)"><rect x="171" y="53" width="17" height="78" rx="7" fill="#BBB0EA"/><path d="m171 128 8 15 9-15" fill="#fff"/><path d="M172 66h15"/></g><path d="M39 53v16m-8-8h16m158-34 4-6m6 14h7" stroke="#8b7bb8"/>',
  connect:
    '<ellipse cx="120" cy="148" rx="87" ry="10" fill="#173c3310" stroke="none"/><circle cx="89" cy="78" r="47" fill="#C5EBDD" stroke="none"/><circle cx="155" cy="88" r="47" fill="#E4DCF5" stroke="none"/><g transform="rotate(-30 120 82)"><rect x="44" y="57" width="88" height="47" rx="23.5" fill="#27B597"/><rect x="60" y="70" width="54" height="21" rx="10.5" fill="#fff"/><rect x="108" y="70" width="88" height="47" rx="23.5" fill="#BBB0EA"/><rect x="126" y="83" width="51" height="21" rx="10.5" fill="#fff"/><path d="M105 80h30" stroke="#243b35" stroke-width="9"/></g><path d="M187 30v16m-8-8h16M44 110l-7 6m12 4-2 8" stroke="#8b7bb8"/>',
  shop: '<ellipse cx="120" cy="151" rx="86" ry="8" fill="#173c3310" stroke="none"/><rect x="52" y="53" width="136" height="93" rx="8" fill="#fff"/><path d="M50 53h140l-10-28H60Z" fill="#C5EBDD"/><path d="M50 53v10q12 18 24 0 12 18 24 0 12 18 24 0 12 18 24 0 12 18 24 0 10 15 20 0V53" fill="#27B597"/><path d="m80 26-6 27m34-27-2 27m31-27 2 27m29-27 6 27" stroke="#fff" stroke-width="7"/><rect x="69" y="85" width="50" height="42" rx="7" fill="#E7F4EE"/><rect x="136" y="85" width="34" height="61" rx="7" fill="#E4DCF5"/><path d="M143 116h.01" stroke-width="5"/><rect x="87" y="7" width="65" height="19" rx="7" fill="#fff"/><path d="M104 16h31M38 122v23m164-15v15"/><path d="M28 117q9-22 20 0-9 15-20 0m164 8q10-21 21 0-10 14-21 0" fill="#27B597"/>',
  product:
    '<ellipse cx="120" cy="151" rx="86" ry="8" fill="#173c3310" stroke="none"/><rect x="53" y="54" width="75" height="91" rx="10" fill="#E4DCF5"/><path d="M53 76h75M80 54v20"/><rect x="70" y="89" width="42" height="30" rx="7" fill="#fff"/><path d="M80 100h22m-22 9h15"/><rect x="144" y="70" width="39" height="75" rx="11" fill="#C5EBDD"/><rect x="150" y="49" width="27" height="21" rx="6" fill="#fff"/><path d="M163 49V29h20"/><rect x="151" y="96" width="25" height="27" rx="5" fill="#fff"/><circle cx="110" cy="34" r="15" fill="#27B597"/><path d="m103 34 5 5 10-11" stroke="#fff"/><path d="M31 57v15m-7-7h14m164 31 7-4m-3 15h9" stroke="#8b7bb8"/>',
  business:
    '<ellipse cx="120" cy="151" rx="85" ry="8" fill="#173c3310" stroke="none"/><rect x="46" y="27" width="145" height="99" rx="13" fill="#fff"/><path d="M47 48h143"/><circle cx="58" cy="38" r="2" fill="#243b35" stroke="none"/><circle cx="66" cy="38" r="2" fill="#243b35" stroke="none"/><rect x="112" y="63" width="58" height="39" rx="7" fill="#E7F4EE"/><path d="M123 77h34m-34 12h24M112 111h55"/><circle cx="79" cy="76" r="15" fill="#E4DCF5"/><path d="M63 77q0-27 17-23 19-1 15 22-8-5-11-15-6 14-21 16Z" fill="#243b35"/><path d="M54 124v-13q0-18 25-18t25 18v13" fill="#27B597"/><path d="M104 127v16m28-16v16m-43 2h58"/><path d="M200 56v16m-8-8h16" stroke="#8b7bb8"/>',
};
function homeIllustration(name) {
  if (name === "connect")
    return '<span class="itdi-brand-symbol"><img src="assets/itdi-wordmark.png" alt="" width="1862" height="602"></span>';
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="170" viewBox="0 0 240 170" aria-hidden="true" focusable="false"><g stroke="#29463d" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
    homeArtwork[name] +
    "</g></svg>"
  );
}
document.querySelectorAll("[data-home-art]").forEach((element) => {
  element.innerHTML = homeIllustration(element.dataset.homeArt);
});

let spotlightIndex = 0;
let spotlightBusy = false;
let spotlightQueued = 0;
let spotlightResizeObserver;

function moveDesignerSpotlight(step, focus = false) {
  if (!step) return;
  if (spotlightBusy) {
    spotlightQueued += step;
    return;
  }
  const index = (((spotlightIndex + step) % creatives.length) + creatives.length) % creatives.length;
  renderDesignerSpotlight(index, focus, step);
}

function renderDesignerSpotlight(index, focusTab = false, direction = 0) {
  const person = creatives[index];
  const target = document.querySelector("#featured-grid");
  const previous = new Map(
    [...target.querySelectorAll("[data-pick-offset]")].map((button) => [
      Number(button.dataset.pickOffset),
      {
        transform: getComputedStyle(button).transform,
        scale: getComputedStyle(button.querySelector(".designer-pick-avatar")).transform,
        opacity: getComputedStyle(button).opacity,
      },
    ]),
  );
  spotlightResizeObserver?.disconnect();
  spotlightIndex = index;
  const picks = [-3, -2, -1, 0, 1, 2, 3].map((offset) => ({
    offset,
    i: (((index + offset) % creatives.length) + creatives.length) % creatives.length,
  }));
  const chevron =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m16 3-9 9 9 9"/></svg>';
  target.innerHTML =
    '<div class="designer-carousel" role="region" aria-roledescription="캐러셀" aria-label="주목할 디자이너"><div class="designer-picks designer-carousel-viewport" role="group" aria-label="디자이너 선택">' +
    picks
      .map(({ offset, i }) => {
        const item = creatives[i];
        return (
          '<button type="button" data-designer-pick="' +
          i +
          '" data-pick-offset="' +
          offset +
          '" aria-label="' +
          item.name +
          ' 선택" aria-pressed="' +
          (offset === 0) +
          '"><span class="designer-pick-avatar pick-' +
          item.art +
          '" aria-hidden="true">' +
          art(item, "span") +
          "</span><span>" +
          item.name +
          "</span></button>"
        );
      })
      .join("") +
    '</div><button type="button" class="designer-carousel-arrow previous" aria-label="이전 디자이너">' +
    chevron +
    '</button><button type="button" class="designer-carousel-arrow next" aria-label="다음 디자이너">' +
    chevron +
    '</button></div><article class="designer-spotlight" aria-live="polite"><div class="spotlight-copy"><span class="spotlight-label">' +
    categoryName(person.category) +
    " · " +
    person.role +
    "</span><h3>" +
    person.name +
    "</h3><dl><div><dt>대표 작업</dt><dd>" +
    person.title +
    "</dd></div><div><dt>작업 범위</dt><dd>" +
    person.scope +
    "</dd></div></dl><p>" +
    escapeHtml(person.intro).replace("로고부터", "<br>로고부터") +
    '</p><div class="actions">' +
    spotlightAction("#designer/" + person.id, "프로필 보기") +
    spotlightAction("#work/" + person.id, "작업사례 보기", "outline") +
    "</div></div></article>";
  const carousel = target.querySelector(".designer-carousel");
  const viewport = target.querySelector(".designer-carousel-viewport");
  const buttons = [...viewport.querySelectorAll("[data-pick-offset]")];
  let stepWidth = 1;
  function layout() {
    const visible = matchMedia("(max-width:790px)").matches ? 3 : 5;
    const limit = (visible - 1) / 2;
    const size = buttons[0].offsetWidth;
    const scale = Number(getComputedStyle(carousel).getPropertyValue("--spotlight-side-scale")) || 0.64;
    const side = size * scale;
    const outerDistance = Math.max(1, (viewport.clientWidth - side - 20) / 2);
    stepWidth = visible === 5 ? outerDistance / 2 : outerDistance;
    const sideY = Number.parseFloat(getComputedStyle(carousel).getPropertyValue("--spotlight-side-y")) || 0;
    buttons.forEach((button) => {
      const offset = Number(button.dataset.pickOffset),
        shown = Math.abs(offset) <= limit;
      const distance =
        visible === 5 && Math.abs(offset) === 1
          ? Math.sign(offset) *
            outerDistance *
            (Number(getComputedStyle(carousel).getPropertyValue("--spotlight-inner-ratio")) || 340 / 610)
          : offset * stepWidth;
      button.style.transform = "translate3d(" + distance + "px," + (offset === 0 ? 0 : sideY) + "px,0)";
      button.style.opacity = shown ? "1" : "0";
      button.style.pointerEvents = shown ? "auto" : "none";
      button.tabIndex = shown ? 0 : -1;
      button.setAttribute("aria-hidden", String(!shown));
      button.querySelector(".designer-pick-avatar").style.transform =
        "scale(" + (offset === 0 ? 1 : scale) + ")";
    });
  }
  layout();
  viewport.querySelectorAll("img").forEach((img) => {
    img.draggable = false;
  });
  spotlightResizeObserver = new ResizeObserver(() => {
    if (!spotlightBusy) layout();
  });
  spotlightResizeObserver.observe(viewport);
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const animations = [];
  if (direction && !reduced) {
    spotlightBusy = true;
    buttons.forEach((button) => {
      const offset = Number(button.dataset.pickOffset),
        old = previous.get(offset + direction);
      const avatar = button.querySelector(".designer-pick-avatar");
      const options = { duration: 440, easing: "cubic-bezier(.22,.75,.25,1)" };
      animations.push(
        button.animate(
          [
            {
              transform: old?.transform || "translate3d(" + (offset + direction) * stepWidth + "px,0,0)",
              opacity: old?.opacity || "0",
            },
            { transform: button.style.transform, opacity: button.style.opacity },
          ],
          options,
        ),
      );
      animations.push(
        avatar.animate(
          [{ transform: old?.scale || "scale(.64)" }, { transform: avatar.style.transform }],
          options,
        ),
      );
    });
  }
  if (focusTab) target.querySelector('[data-pick-offset="0"]').focus({ preventScroll: true });
  function finish() {
    spotlightBusy = false;
    layout();
    if (spotlightQueued) {
      const step = Math.sign(spotlightQueued);
      spotlightQueued -= step;
      moveDesignerSpotlight(step, focusTab);
    }
  }
  if (animations.length)
    Promise.all(animations.map((animation) => animation.finished.catch(() => {}))).then(finish);
  else finish();
  let gesture = null,
    suppressClick = false;
  viewport.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || spotlightBusy) return;
    gesture = { x: event.clientX, y: event.clientY, id: event.pointerId, dragged: false };
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x,
      dy = event.clientY - gesture.y;
    if (!gesture.dragged && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      gesture.dragged = true;
      viewport.setPointerCapture(event.pointerId);
    }
    if (!gesture.dragged) return;
    event.preventDefault();
    const shift = Math.max(-stepWidth, Math.min(stepWidth, dx));
    buttons.forEach((button) => {
      const offset = Number(button.dataset.pickOffset);
      button.style.transform = "translate3d(" + (offset * stepWidth + shift) + "px,0,0)";
      button.querySelector(".designer-pick-avatar").style.transform =
        "scale(" + (1 - 0.36 * Math.min(1, Math.abs(offset + shift / stepWidth))) + ")";
    });
  });
  viewport.addEventListener("pointerup", (event) => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x,
      dragged = gesture.dragged;
    gesture = null;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    if (dragged) {
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 0);
      if (Math.abs(dx) >= 35) moveDesignerSpotlight(dx < 0 ? 1 : -1);
      else layout();
    }
  });
  viewport.addEventListener("pointercancel", () => {
    gesture = null;
    layout();
  });
  viewport.addEventListener(
    "click",
    (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  buttons.forEach((button) =>
    button.addEventListener("click", () => moveDesignerSpotlight(Number(button.dataset.pickOffset), true)),
  );
  carousel.querySelector(".previous").addEventListener("click", () => moveDesignerSpotlight(-1, true));
  carousel.querySelector(".next").addEventListener("click", () => moveDesignerSpotlight(1, true));
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      moveDesignerSpotlight(event.key === "ArrowRight" ? 1 : -1, true);
    }
  });
  let wheelTime = 0;
  viewport.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) < Math.max(12, Math.abs(event.deltaY))) return;
      event.preventDefault();
      if (Date.now() - wheelTime < 450) return;
      wheelTime = Date.now();
      moveDesignerSpotlight(event.deltaX > 0 ? 1 : -1);
    },
    { passive: false },
  );
}

function spotlightAction(href, label, style = "primary") {
  return '<a class="button ' + style + '" href="' + href + '">' + label + "</a>";
}

/* ===== app.js ===== */
("use strict");

const categories = [
  ["로고•브랜딩", "M4 18 12 4l8 14H4Zm4 0 4-7 4 7"],
  ["편집•인쇄", "M5 4h12v15H5zM8 8h6m-6 4h6m-6 3h4"],
  ["상세페이지", "M4 7h16l-2 12H6zM9 9V7a3 3 0 0 1 6 0v2"],
  ["웹 UI•UX", "M3 5h18v14H3zM3 9h18m-13 5h3m3 0h3"],
  ["SNS•광고", "M4 10h5l8-4v12l-8-4H4zM8 14l2 5m9-8 2-1m-2 4 2 1"],
  ["패키지•커버", "M4 8l8-4 8 4v9l-8 4-8-4zm0 0 8 4 8-4m-8 4v9"],
  ["일러스트•캐릭터", "M12 4l2.5 5 5.5 1-4 4 .8 5-4.8-2.5L7 19l1-5-4-4 5.5-1z"],
  ["3D 디자인", "M12 3l8 5v8l-8 5-8-5V8zm0 0v9m-8 4 8-4 8 4"],
  ["산업•제품 디자인", "M6 20V9l6-5 6 5v11zm0-10h12m-6 0v10"],
  ["공간•인테리어", "M3 11 12 4l9 7m-15-1v10h12V10m-8 10v-6h4v6"],
  ["간판•옥외광고", "M4 5h16v10H4zm8 10v5m-3 0h6M8 9h8"],
  ["패션•텍스타일", "M8 5l-5 3 3 4 2-1v8h8v-8l2 1 3-4-5-3a4 4 0 0 1-8 0z"],
  ["영상•모션", "M4 5h16v14H4zm6 4 5 3-5 3z"],
  ["PPT•비즈니스문서", "M4 5h16v11H4zm8 11v4m-4 0 4-4 4 4M8 9h8m-8 3h5"],
  ["기타 전문 디자인", "M7 12h.01m5 0h.01m5 0h.01M4 5h16v14H4z"],
];

const creatives = [
  {
    id: "morning",
    name: "모닝폴드 스튜디오",
    role: "스튜디오",
    category: 0,
    extra: [5, 10],
    art: "coffee",
    title: "모닝폴드 카페 브랜딩",
    service: "소규모 매장 로고·브랜드 아이덴티티",
    intro: "작은 매장의 분위기를 로고부터 패키지까지 일관되게 설계해요.",
    scope: "로고 · 메뉴 카드 · 테이크아웃 패키지",
    price: "60만 원부터",
    budget: 600000,
    duration: "약 2주",
  },
  {
    id: "paper",
    name: "페이퍼데이 디자인",
    role: "개인 디자이너",
    category: 1,
    extra: [4, 10, 13],
    art: "poster",
    title: "선데이 마켓 그래픽",
    service: "행사 포스터·인쇄물 디자인",
    intro: "행사와 브랜드의 메시지를 읽기 쉬운 인쇄물로 정리해요.",
    scope: "메인 포스터 · 인쇄물 · SNS 그래픽",
    price: "35만 원부터",
    budget: 350000,
    duration: "약 1주",
  },
  {
    id: "field",
    name: "필드 인터페이스",
    role: "스튜디오",
    category: 3,
    extra: [2],
    art: "interface",
    title: "필드 숍 모바일 UI",
    service: "브랜드 쇼핑몰 UI 디자인",
    intro: "상품을 발견하고 구매하기까지 자연스럽게 이어지는 화면을 설계해요.",
    scope: "상품 탐색 · 모바일 UI · 디자인 가이드",
    price: "90만 원부터",
    budget: 900000,
    duration: "약 3주",
  },
];

const exampleProjects = [
  {
    id: "cafe",
    client: "라온커피",
    previewTitle: "새로운 카페의 첫인상",
    deliverables: ["로고 디자인", "메뉴판 제작"],
    title: "동네 카페 로고와 메뉴판 제작",
    category: 0,
    min: 500000,
    max: 900000,
    date: "",
    description:
      "오픈을 준비하는 작은 동네 카페예요. 따뜻하고 편안한 분위기의 로고와 인쇄용 메뉴판이 필요해요.",
  },
  {
    id: "market",
    client: "주말상점 운영팀",
    previewTitle: "주말을 채울 마켓 이야기",
    deliverables: ["행사 포스터", "SNS 이미지"],
    title: "주말 마켓 포스터와 SNS 이미지",
    category: 1,
    min: 300000,
    max: 500000,
    date: "",
    description:
      "주말 마켓을 알리는 포스터와 SNS 이미지가 필요해요. 행사 정보가 빠르게 읽히는 구성을 원해요.",
  },
];

const posters = {
  poster:
    '<svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="520" height="300" fill="#e8ad90"/><g transform="rotate(-11 232 160)"><rect x="87" y="33" width="244" height="263" rx="2" fill="#7c4633" opacity=".24" transform="translate(12 12)"/><rect x="87" y="33" width="244" height="263" rx="2" fill="#f8e6ce"/><path d="M121 207c65-54 92 54 171-20v50H121z" fill="#f17651"/><circle cx="256" cy="105" r="33" fill="#f17651"/><text x="117" y="113" fill="#2e3731" font-family="Georgia,serif" font-size="45" font-style="italic">Sunday</text><text x="117" y="157" fill="#2e3731" font-family="Georgia,serif" font-size="45" font-style="italic">Market.</text></g><g transform="rotate(13 380 202)"><rect x="328" y="145" width="108" height="132" fill="#ab573e" opacity=".3" transform="translate(7 8)"/><rect x="328" y="145" width="108" height="132" fill="#ab4c38"/><circle cx="381" cy="192" r="22" fill="#f5bc6e"/><path d="M351 231h59m-59 9h59m-59 9h42" stroke="#f5bc6e" stroke-width="2"/></g></svg>',
  interface:
    '<svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="520" height="300" fill="#c3c9e0"/><circle cx="320" cy="140" r="112" fill="#a9b3d6"/><g transform="rotate(-9 250 150)"><rect x="148" y="16" width="158" height="272" rx="20" fill="#49557e" opacity=".32" transform="translate(9 10)"/><rect x="148" y="16" width="158" height="272" rx="20" fill="#242b43"/><rect x="154" y="22" width="146" height="260" rx="16" fill="#f4f3eb"/><text x="169" y="62" fill="#313951" font-family="Georgia,serif" font-size="23" font-weight="bold">Field.</text><rect x="168" y="75" width="118" height="87" rx="6" fill="#7b89b5"/><circle cx="226" cy="116" r="28" fill="#dce2c5"/><path d="M215 122q20-28 37-7-12 27-37 7Z" fill="#778869"/><rect x="168" y="178" width="54" height="49" rx="4" fill="#d6dfc2"/><rect x="230" y="178" width="56" height="49" rx="4" fill="#e6cfb2"/><path d="M169 241h47m15 0h48m-110 11h30m32 0h36" stroke="#65718e" stroke-width="3"/></g><g transform="rotate(12 376 191)"><rect x="331" y="139" width="90" height="113" rx="11" fill="#eee8d9"/><circle cx="376" cy="179" r="22" fill="#8394bd"/><path d="M347 217h58m-48 8h38" stroke="#596789" stroke-width="3"/></g></svg>',
};

const home = document.querySelector("#home-view");
const view = document.querySelector("#sub-view");
const header = document.querySelector(".site-header");
const hero = home.querySelector(".hero");
const aiReturn = home.querySelector(".ai-return");
const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const matchInput = document.querySelector("#match-input");
const quickChips = [...document.querySelectorAll("[data-example]")];
const number = new Intl.NumberFormat("ko-KR");
const draftKey = "itdi-preview-projects";
let draftProjects = loadDrafts();
const draftProjectFiles = new Map();
let matchBrief = "";
const demoMessages = new Map();
const demoOrders = new Set();
const savedWorkKey = "itdi-saved-portfolio";
let savedWorks = readSavedWorks();
const bookmarkIcon =
  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>';
const savedDesignerKey = "itdi-saved-designers";
let savedDesigners = readSavedDesigners();

function readSavedDesigners() {
  try {
    const ids = JSON.parse(localStorage.getItem(savedDesignerKey) || "[]");
    return new Set(
      Array.isArray(ids) ? ids.filter((id) => creatives.some((person) => person.id === id)) : [],
    );
  } catch {
    return new Set();
  }
}

function updateDesignerSaveButton(button, person) {
  const saved = savedDesigners.has(person.id);
  button.setAttribute("aria-pressed", String(saved));
  button.setAttribute("aria-label", person.name + (saved ? " 스크랩 취소" : " 스크랩"));
}

function designerSaveButton(person) {
  const saved = savedDesigners.has(person.id);
  return (
    '<button class="save-work" type="button" data-save-designer="' +
    person.id +
    '" aria-pressed="' +
    saved +
    '" aria-label="' +
    escapeHtml(person.name) +
    (saved ? " 스크랩 취소" : " 스크랩") +
    '">' +
    bookmarkIcon +
    "</button>"
  );
}

function designerPrice(person) {
  return "￦" + number.format(person.budget) + "~";
}

function renderSavedDesigners() {
  const list = view.querySelector("#saved-designer-list");
  if (!list) return;
  const people = [...savedDesigners].reverse().map((id) => creatives.find((person) => person.id === id));
  list.innerHTML = people.length
    ? '<div class="saved-designer-grid">' +
      people
        .map(
          (person) =>
            '<article class="saved-designer-card"><div class="portfolio-cover"><a class="saved-designer-art" href="#designer/' +
            person.id +
            '" aria-label="' +
            escapeHtml(person.name) +
            ' 프로필 보기">' +
            art(person) +
            "</a>" +
            designerSaveButton(person) +
            "</div>" +
            "<p>" +
            escapeHtml(categoryName(person.category)) +
            '</p><h3><a href="#designer/' +
            person.id +
            '">' +
            escapeHtml(person.name) +
            "</a></h3><strong>" +
            designerPrice(person) +
            "</strong></article>",
        )
        .join("") +
      "</div>"
    : '<p class="saved-designer-empty">디자이너 카드의 하트 버튼을 누르면 여기에 표시돼요.</p>';
}

document.querySelector("#main").addEventListener("click", (event) => {
  const button = event.target.closest("[data-save-designer]");
  if (!button) return;
  const person = creatives.find((item) => item.id === button.dataset.saveDesigner);
  if (!person) return;
  const list = view.querySelector("#saved-designer-list");
  const position = list ? [...list.querySelectorAll("[data-save-designer]")].indexOf(button) : -1;
  const saved = !savedDesigners.has(person.id);
  if (saved) savedDesigners.add(person.id);
  else savedDesigners.delete(person.id);
  try {
    localStorage.setItem(savedDesignerKey, JSON.stringify([...savedDesigners]));
  } catch {
    // The selection remains available while this page is open.
  }
  updateDesignerSaveButton(button, person);
  renderSavedDesigners();
  if (position >= 0) {
    const remaining = list.querySelectorAll("[data-save-designer]");
    (remaining[Math.min(position, remaining.length - 1)] ?? list.parentElement.querySelector("a")).focus();
  }
  announce(saved ? "디자이너를 스크랩했어요." : "디자이너 스크랩을 취소했어요.");
});

window.addEventListener("storage", (event) => {
  if (event.key !== savedDesignerKey && event.key !== null) return;
  savedDesigners = readSavedDesigners();
  view.querySelectorAll("[data-save-designer]").forEach((button) => {
    const person = creatives.find((item) => item.id === button.dataset.saveDesigner);
    if (person) updateDesignerSaveButton(button, person);
  });
  renderSavedDesigners();
});

function readSavedWorks() {
  try {
    const ids = JSON.parse(localStorage.getItem(savedWorkKey) || "[]");
    return new Set(
      Array.isArray(ids) ? ids.filter((id) => creatives.some((person) => person.id === id)) : [],
    );
  } catch {
    return new Set();
  }
}

function portfolioSaveButton(person) {
  const saved = savedWorks.has(person.id);
  return (
    '<button class="save-work" type="button" data-save-work="' +
    person.id +
    '" aria-pressed="' +
    saved +
    '" aria-label="' +
    escapeHtml(person.title) +
    (saved ? " 스크랩 취소" : " 스크랩") +
    '" title="' +
    (saved ? "스크랩 취소" : "작업 스크랩") +
    '">' +
    bookmarkIcon +
    "</button>"
  );
}

function renderSavedPortfolio() {
  const list = view.querySelector("#saved-portfolio-list");
  if (!list) return;
  const people = [...savedWorks].reverse().map((id) => creatives.find((person) => person.id === id));
  list.innerHTML = people.length
    ? '<div class="saved-designer-grid">' +
      people
        .map(
          (person) =>
            '<article class="saved-designer-card"><div class="portfolio-cover"><a class="saved-designer-art" href="#work/' +
            person.id +
            '" aria-label="' +
            escapeHtml(person.title) +
            ' 작업사례 보기">' +
            art(person) +
            "</a>" +
            portfolioSaveButton(person) +
            "</div>" +
            "<p>" +
            escapeHtml(categoryName(person.category)) +
            '</p><h3><a href="#work/' +
            person.id +
            '">' +
            escapeHtml(person.title) +
            "</a></h3><p>" +
            escapeHtml(person.name) +
            "</p></article>",
        )
        .join("") +
      "</div>"
    : '<p class="saved-designer-empty">포트폴리오 카드의 하트 버튼을 누르면 여기에 표시돼요.</p>';
}

function updateSaveButtons() {
  document.querySelectorAll("[data-save-work]").forEach((button) => {
    const person = creatives.find((item) => item.id === button.dataset.saveWork);
    const saved = savedWorks.has(person.id);
    button.setAttribute("aria-pressed", String(saved));
    button.setAttribute("aria-label", person.title + (saved ? " 스크랩 취소" : " 스크랩"));
    button.title = saved ? "스크랩 취소" : "작업 스크랩";
  });
}

document.querySelector("#main").addEventListener("click", (event) => {
  const button = event.target.closest("[data-save-work]");
  if (!button) return;
  const id = button.dataset.saveWork;
  if (!creatives.some((person) => person.id === id)) return;
  const list = view.querySelector("#saved-portfolio-list");
  const position = list ? [...list.querySelectorAll("[data-save-work]")].indexOf(button) : -1;
  savedWorks = readSavedWorks();
  const saved = !savedWorks.has(id);
  if (saved) savedWorks.add(id);
  else savedWorks.delete(id);
  let message = saved ? "작업을 저장했어요." : "저장을 취소했어요.";
  try {
    localStorage.setItem(savedWorkKey, JSON.stringify([...savedWorks]));
  } catch {
    message = "브라우저 저장 공간을 사용할 수 없어 이번 화면에서만 표시돼요.";
  }
  updateSaveButtons();
  renderSavedPortfolio();
  if (position >= 0) {
    const remaining = list.querySelectorAll("[data-save-work]");
    (remaining[Math.min(position, remaining.length - 1)] ?? list.parentElement.querySelector("a")).focus();
  }
  announce(message);
});

window.addEventListener("storage", (event) => {
  if (event.key === savedWorkKey || event.key === null) {
    savedWorks = readSavedWorks();
    updateSaveButtons();
    renderSavedPortfolio();
  }
});

function loadDrafts() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(draftKey) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveDrafts() {
  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draftProjects));
  } catch {
    // The current tab can still use its in-memory drafts.
  }
}

function escapeHtml(value) {
  const characters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (character) => characters[character]);
}

function categoryName(index) {
  return categories[index]?.[0] ?? "기타 전문 디자인";
}

function categoryOptions(current = "", first = "전체 분야") {
  return (
    '<option value="">' +
    first +
    "</option>" +
    categories
      .map(
        ([name], index) =>
          '<option value="' +
          index +
          '"' +
          (String(index) === current ? " selected" : "") +
          ">" +
          name +
          "</option>",
      )
      .join("")
  );
}

function action(href, label, style = "primary") {
  return (
    '<a class="button ' +
    style +
    '" href="' +
    href +
    '">' +
    label +
    ' <svg class="link-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></a>'
  );
}

function heading(code, title, description, back = "home", backLabel = "홈으로") {
  const backLink =
    back === "home"
      ? '<a class="back home-back" href="#home" aria-label="홈으로"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-7h6v7"/></svg></a>'
      : '<a class="back" href="#' + back + '">← ' + backLabel + "</a>";
  return (
    '<header class="page-head">' +
    backLink +
    '<p class="eyebrow">' +
    code +
    '</p><h1 tabindex="-1">' +
    escapeHtml(title) +
    "</h1><p>" +
    description +
    "</p></header>"
  );
}

function art(person, element = "div") {
  const image =
    person.art === "coffee"
      ? '<img src="assets/morning-fold.png" alt="커피 컵, 원두 봉투, 메뉴 카드로 구성한 카페 브랜딩 예시" loading="lazy">'
      : posters[person.art];
  return "<" + element + ' class="work-art ' + person.art + '">' + image + "<span>예시 작업</span></" + element + ">";
}

function creativeCard(person, type) {
  if (type === "portfolio") {
    return (
      '<article class="card portfolio-work"><div class="portfolio-cover"><a class="portfolio-image-link" href="#work/' +
      person.id +
      '" aria-label="' +
      person.title +
      ' 작업사례 보기">' +
      art(person) +
      "</a>" +
      portfolioSaveButton(person) +
      '</div><div class="card-body">' +
      '<span class="tag">' +
      categoryName(person.category) +
      '</span><h3><a href="#work/' +
      person.id +
      '">' +
      person.title +
      '</a></h3><p class="portfolio-author"><span class="portfolio-avatar avatar-' +
      person.art +
      '" aria-hidden="true">' +
      '<span class="avatar-letter">' +
      person.name.slice(0, 1) +
      '</span><span class="avatar-smile"></span>' +
      "</span>" +
      person.name +
      '</p><p class="visually-hidden">' +
      person.scope +
      "</p></div></article>"
    );
  }
  const settings = {
    designers: [person.name, person.intro, "designer", "프로필 보기"],
    portfolio: [person.title, person.scope, "work", "작업사례 보기"],
    services: [person.service, person.price + " · " + person.duration, "service", "서비스 상세 보기"],
  };
  const [title, description, route, label] = settings[type];
  return (
    '<article class="card">' +
    art(person) +
    '<div class="card-body"><span class="tag">' +
    categoryName(person.category) +
    "</span><h3>" +
    title +
    "</h3>" +
    "<p>" +
    description +
    '</p><a class="text-link" href="#' +
    route +
    "/" +
    person.id +
    '" aria-label="' +
    title +
    " " +
    label +
    '">' +
    label +
    ' <svg class="link-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></a></div></article>'
  );
}

function designerCatalog(category) {
  view.innerHTML =
    '<div id="itdi-designers" class="browse-page" lang="ko">' +
    heading("DESIGNERS", "디자이너 찾기", "전문 분야와 대표 작업을 살펴보세요.") +
    `
  <section class="designer-featured" aria-labelledby="itdi-feature-title">
    <h2 id="itdi-feature-title">이달의 디자이너</h2>
    <div class="shelf"></div>
    <div class="pages" role="group" aria-label="이달의 디자이너 페이지"></div>
  </section>
  <section aria-label="디자이너 검색">
` +
    browseSearch("원하는 디자이너를 찾아보세요", "디자이너, 작업 이름, 해시태그로 검색") +
    `    <p class="status" role="status" hidden></p>
    <div class="browse-ad-slot"></div>
    <div class="results browse-grid"></div>
    <section class="sample-designer-section" aria-labelledby="sample-designer-title" hidden>
      <h2 id="sample-designer-title">기본 예시 프로필</h2>
      <div class="sample-designer-grid browse-grid"></div>
    </section>
  </section>
  <dialog aria-labelledby="itdi-profile-title"><form method="dialog"><button aria-label="프로필 닫기">×</button></form><div class="profile"><h2 id="itdi-profile-title">예시 프로필</h2></div></dialog>
</div>
`;

  const root = document.getElementById("itdi-designers");
  const get = (selector) => root.querySelector(selector);
  const groups = ["전체", ...categories.map(([label]) => label)];
  const samples = [
    ["스튜디오 여백", 1],
    ["오브젝트 랩", 6],
    ["레이어 디자인", 3],
    ["선과 면", 7],
    ["모노그래프", 2],
  ].map(([name, category]) => ({ name, categories: [category] }));
  const dialog = get("dialog");
  const cards = browseDesigners();
  const featured = cards.concat(samples);
  const placeholderAvatar = '<img src="assets/designer-placeholder-avatar.png" alt="">';
  const placeholderCover = '<img class="sample-designer-cover" src="assets/designer-placeholder-cover.png" alt="">';
  function cover(person) {
    return '<div class="art">' + (person.id ? art(person) : placeholderCover) + "</div>";
  }
  function showProfile(person) {
    get(".profile").innerHTML =
      cover(person) +
      '<p class="category">' +
      groups[person.categories[0]] +
      '</p><h2 id="itdi-profile-title">' +
      person.name +
      "</h2>" +
      (person.title
        ? "<h3>" + person.title + '</h3><p class="intro">' + person.intro + "</p><p>" + person.price + "</p>"
        : '<p class="intro">예시 프로필</p>');
    dialog.showModal();
  }
  const featuredPageSize = 5;
  function renderFeatured(page) {
    const shelf = get(".shelf");
    const offset = page * featuredPageSize;
    const entries = featured.slice(offset, offset + featuredPageSize);
    shelf.replaceChildren(
      ...entries.map((person) => {
        const tile = document.createElement(person.id ? "a" : "button");
        if (person.id) tile.href = "#designer/" + person.id;
        else {
          tile.type = "button";
          tile.onclick = () => showProfile(person);
        }
        tile.className = "person";
        tile.innerHTML =
          '<span class="person-thumb">' +
          (person.id
            ? person.art === "coffee"
              ? '<img src="assets/morning-fold.png" alt="">'
              : posters[person.art]
            : placeholderAvatar) +
          "</span><small>" +
          person.name +
          "</small>";
        return tile;
      }),
    );
  }
  const pageLabels = Array(Math.ceil(featured.length / featuredPageSize)).fill("");
  browseButtonSet(root, ".pages", pageLabels, renderFeatured);
  get(".pages")
    .querySelectorAll("button")
    .forEach((button, index) => button.setAttribute("aria-label", index + 1 + "페이지"));
  renderFeatured(0);
  bindBrowseSearch(
    root,
    "designer",
    (filter, matchesText) => {
      const matches = cards.filter(
        (person) =>
          matchesBrowseDesigner(person, filter) &&
          matchesText(
            [
              person.name,
              person.title,
              person.intro,
              ...person.categories.map((index) => groups[index]),
            ].join(" "),
          ),
      );
      const matchingSamples = samples.filter(
        (person) => matchesBrowseDesigner(person, filter) && matchesText(person.name + " " + groups[person.categories[0]]),
      );
      get(".sample-designer-section").hidden = matchingSamples.length === 0;
      get(".sample-designer-grid").replaceChildren(
        ...matchingSamples.map((person) => {
          const card = document.createElement("article");
          card.className = "browse-card sample-designer-card";
          card.innerHTML =
            placeholderCover +
            '<div class="browse-card-body"><div class="sample-designer-heading"><h3>' + escapeHtml(person.name) +
            '</h3><span class="tag">예시 프로필</span></div><p class="browse-category">' +
            escapeHtml(groups[person.categories[0]]) +
            '</p><button type="button" class="browse-card-link">프로필 보기 ↗</button></div>';
          card.querySelector("button").onclick = () => showProfile(person);
          return card;
        }),
      );
      const status = get(".status");
      const hasResults = matches.length > 0 || matchingSamples.length > 0;
      status.textContent = hasResults ? "" : "조건에 맞는 디자이너가 없어요.";
      status.hidden = hasResults;
      get(".browse-ad-slot").innerHTML = sampleAd(matches.find((person) => person.id === "morning"));
      get(".results").innerHTML = matches
        .map((person) =>
          browseCard({
            media: art(person),
            bookmark: designerSaveButton(person),
            title: person.name,
            subtitle: person.title,
            description: person.intro,
            tags: person.categories.map((index) => groups[index]),
            meta: designerPrice(person),
            href: "#designer/" + person.id,
            linkLabel: "프로필 보기",
            linkName: person.name + " 프로필 보기",
          }),
        )
        .join("");
    },
    category,
  );
}

function sampleAd(person, work = false) {
  if (!person) return "";
  const title = work ? person.title : person.name;
  const href = (work ? "#work/" : "#designer/") + person.id;
  return (
    '<aside class="sample-ad" aria-label="광고 노출 예시">' +
    '<span class="sample-ad-badge">광고 예시</span><div><strong>' + escapeHtml(title) +
    '</strong><small>' + escapeHtml(categoryName(person.category)) + '</small></div>' +
    '<a class="button outline compact" href="' + href + '">' +
    (work ? "작업사례 보기" : "프로필 보기") + ' ↗</a></aside>'
  );
}

function browseCard({
  media = "",
  bookmark = "",
  category = "",
  title,
  subtitle = "",
  description = "",
  tags = [],
  meta = "",
  href,
  linkLabel,
  linkName = linkLabel,
}) {
  return (
    '<article class="browse-card">' +
    (media
      ? '<div class="portfolio-cover browse-media"><a href="' +
        href +
        '" aria-label="' +
        escapeHtml(linkName) +
        '">' +
        media +
        "</a>" +
        bookmark +
        "</div>"
      : "") +
    '<div class="browse-card-body">' +
    (category ? '<p class="browse-category">' + escapeHtml(category) + "</p>" : "") +
    '<h2><a href="' +
    href +
    '">' +
    escapeHtml(title) +
    "</a></h2>" +
    (subtitle ? '<p class="browse-card-subtitle">' + escapeHtml(subtitle) + "</p>" : "") +
    (description ? '<p class="browse-description">' + escapeHtml(description) + "</p>" : "") +
    (tags.length
      ? '<ul class="browse-card-tags" aria-label="전문 분야">' +
        tags.map((tag) => "<li>" + escapeHtml(tag) + "</li>").join("") +
        "</ul>"
      : "") +
    (meta ? '<p class="browse-meta">' + escapeHtml(meta) + "</p>" : "") +
    '<a class="browse-card-link" href="' +
    href +
    '" aria-label="' +
    escapeHtml(linkName) +
    '">' +
    escapeHtml(linkLabel) +
    " ↗</a></div></article>"
  );
}

function browseSearch(placeholder, keyword, peopleFilters = true) {
  let markup = `    <div class="designer-search-area">
    <form class="designer-search">
      <input type="search" autocomplete="off" aria-controls="itdi-search-history" aria-label="디자이너 검색" placeholder="원하는 디자이너를 찾아보세요">
      <button type="button" class="filter-toggle" aria-controls="itdi-filters" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h8m4 0h6M3 17h4m4 0h10"/><circle cx="13" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg> 필터</button>
      <button type="submit" aria-label="검색"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg></button>
    </form>
    <div id="itdi-search-history" class="designer-history" role="group" aria-label="최근 검색어" hidden></div>
    </div>
    <div class="chips fast browse-chips" role="group" aria-label="빠른 분류"></div>
    <form id="itdi-filters" hidden>
      <div class="filter-heading"><h2>상세 필터</h2><button type="button" class="close-filter" aria-label="필터 닫기">×</button></div>
      <fieldset><legend>분류</legend><div class="chips categories"></div></fieldset>
      <fieldset><legend>지역</legend><div class="chips regions"></div></fieldset>
      <fieldset><legend>예산</legend>
        <div class="budget"><label><input type="number" name="min" min="0" step="any" aria-label="최소 예산" placeholder="최소 금액"> 원</label><span>~</span><label><input type="number" name="max" min="0" step="any" aria-label="최대 예산" placeholder="최대 금액"> 원</label></div>
        <div class="chips presets"><button type="button" data-max="500000">50만 원 이하</button><button type="button" data-max="1000000">100만 원 이하</button><button type="button" data-max="3000000">300만 원 이하</button></div>
      </fieldset>
      <fieldset><legend>협업 방식</legend><div class="chips collaboration"></div></fieldset>
      <fieldset><legend>키워드</legend><input name="keyword" type="search" aria-label="키워드" placeholder="디자이너, 작업 이름, 해시태그로 검색"></fieldset>
      <div class="designer-filter-actions"><button type="reset">초기화</button><button class="primary" type="submit">필터 적용</button></div>
    </form>
`;
  if (!peopleFilters)
    markup = markup.replace(/<fieldset><legend>(지역|협업 방식)<\/legend>.*?<\/fieldset>/g, "");
  return (
    '<div class="browse-controls">' +
    markup
      .replace(
        'aria-label="디자이너 검색" placeholder="원하는 디자이너를 찾아보세요"',
        'aria-label="검색" placeholder="' + escapeHtml(placeholder) + '"',
      )
      .replace("디자이너, 작업 이름, 해시태그로 검색", escapeHtml(keyword)) +
    "</div>"
  );
}

function browseButtonSet(root, selector, labels, callback) {
  const group = root.querySelector(selector);
  const buttons = labels.map((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = () => {
      select(index);
      callback(index);
    };
    group.append(button);
    return button;
  });
  function select(index) {
    buttons.forEach((button, position) => button.setAttribute("aria-pressed", String(position === index)));
  }
  select(0);
  return select;
}

function bindBrowseSearch(root, scope, onRender, category = "", peopleFilters = true) {
  const get = (selector) => root.querySelector(selector);
  const groups = ["전체", ...categories.map(([label]) => label)];
  const regions = ["전체", "서울", "경기·인천", "충청", "경상", "전라", "강원", "제주"];
  const modes = ["전체", "프리랜서", "상주 디자이너", "재택근무"];
  const search = get(".designer-search input");
  const filters = get("#itdi-filters");
  const toggle = get(".filter-toggle");
  let applied = { category: 0, region: 0, mode: 0, min: "", max: "", keyword: "" };
  const buttonSet = (...args) => browseButtonSet(root, ...args);
  const initialCategory =
    /^\d+$/.test(category) && Number(category) < categories.length ? Number(category) + 1 : 0;
  applied.category = initialCategory;
  const draft = { category: initialCategory, region: 0, mode: 0 };
  const setCategory = buttonSet(".categories", groups, (index) => {
    draft.category = index;
  });
  const setRegion = peopleFilters
    ? buttonSet(".regions", regions, (index) => {
        draft.region = index;
      })
    : () => {};
  const setMode = peopleFilters
    ? buttonSet(".collaboration", modes, (index) => {
        draft.mode = index;
      })
    : () => {};
  const setFast = buttonSet(".fast", groups.slice(0, 9), (index) => {
    applied.category = draft.category = index;
    setCategory(index);
    render();
  });
  setCategory(initialCategory);
  setFast(initialCategory);
  function render() {
    const words = [search.value, applied.keyword]
      .join(" ")
      .trim()
      .toLocaleLowerCase("ko")
      .split(/\s+/)
      .map((word) => word.replace(/^#/, ""))
      .filter(Boolean);
    onRender(applied, (text) => words.every((word) => text.toLocaleLowerCase("ko").includes(word)));
  }
  function setFilterOpen(open) {
    filters.hidden = !open;
    get(".fast").hidden = open;
    closeHistory();
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.onclick = () => setFilterOpen(filters.hidden);
  get(".close-filter").onclick = () => {
    setFilterOpen(false);
    toggle.focus();
  };
  const searchArea = get(".designer-search-area");
  const historyPanel = get("#itdi-search-history");
  const historyKey = "itdi-" + scope + "-search-history";
  let recentSearches = [];
  try {
    const stored = JSON.parse(localStorage.getItem(historyKey) || "[]");
    if (Array.isArray(stored)) {
      recentSearches = stored.filter((term) => typeof term === "string" && term.trim()).slice(0, 8);
    }
  } catch {
    // The current page can still track searches when browser storage is unavailable.
  }
  function closeHistory() {
    historyPanel.hidden = true;
  }
  function submitSearch() {
    const term = search.value.trim();
    if (term) {
      const normalized = term.toLocaleLowerCase("ko");
      recentSearches = [
        term,
        ...recentSearches.filter((item) => item.toLocaleLowerCase("ko") !== normalized),
      ].slice(0, 8);
      try {
        localStorage.setItem(historyKey, JSON.stringify(recentSearches));
      } catch {
        // Keep the in-memory history for this visit.
      }
    }
    closeHistory();
    render();
  }
  function showHistory() {
    if (!recentSearches.length) return;
    const label = document.createElement("p");
    label.className = "history-label";
    label.textContent = "최근 검색어";
    const items = recentSearches.map((term) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "history-item";
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "↶";
      button.append(icon, document.createTextNode(term));
      button.onpointerdown = (event) => event.preventDefault();
      button.onclick = () => {
        search.value = term;
        search.focus();
        submitSearch();
      };
      return button;
    });
    historyPanel.replaceChildren(label, ...items);
    historyPanel.hidden = false;
  }
  search.addEventListener("focus", showHistory);
  search.addEventListener("click", showHistory);
  searchArea.addEventListener("focusout", (event) => {
    if (!searchArea.contains(event.relatedTarget)) closeHistory();
  });
  searchArea.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !historyPanel.hidden) {
      event.preventDefault();
      search.focus();
      closeHistory();
    }
  });
  get(".designer-search").onsubmit = (event) => {
    event.preventDefault();
    submitSearch();
  };
  search.oninput = () => {
    closeHistory();
    render();
  };
  const min = filters.elements.min;
  const max = filters.elements.max;
  min.oninput = max.oninput = () => max.setCustomValidity("");
  get(".presets").onclick = (event) => {
    const preset = event.target.closest("[data-max]");
    if (!preset) return;
    min.value = "";
    max.value = preset.dataset.max;
    max.setCustomValidity("");
  };
  filters.onreset = () => {
    draft.category = draft.region = draft.mode = 0;
    setCategory(0);
    setRegion(0);
    setMode(0);
    max.setCustomValidity("");
  };
  filters.onsubmit = (event) => {
    event.preventDefault();
    if (min.value !== "" && max.value !== "" && Number(min.value) > Number(max.value)) {
      max.setCustomValidity("최대 금액은 최소 금액 이상이어야 해요.");
      max.reportValidity();
      return;
    }
    applied = { ...draft, min: min.value, max: max.value, keyword: filters.elements.keyword.value };
    setFast(applied.category);
    setFilterOpen(false);
    toggle.focus();
    render();
  };
  render();
}

function browseDesigners() {
  const locationById = { morning: 1, paper: 2, field: 1 };
  const modeById = { morning: 1, paper: 1, field: 3 };
  return creatives.map((person) => ({
    ...person,
    categories: [person.category, ...person.extra].map((index) => index + 1),
    region: locationById[person.id],
    mode: modeById[person.id],
  }));
}

function matchesBrowsePrice(min, max, filter) {
  return (filter.min === "" || max >= Number(filter.min)) && (filter.max === "" || min <= Number(filter.max));
}

function matchesBrowseDesigner(person, filter) {
  return (
    (!filter.category || person.categories.includes(filter.category)) &&
    (!filter.region || person.region === filter.region) &&
    (!filter.mode || person.mode === filter.mode) &&
    matchesBrowsePrice(person.budget, person.budget, filter)
  );
}

function catalog(type, category = "") {
  const isPortfolio = type === "portfolio";
  if (isPortfolio) savedWorks = readSavedWorks();
  const title = isPortfolio ? "포트폴리오 찾기" : "서비스 찾기";
  const description = isPortfolio
    ? "전문 분야별 포트폴리오와 대표 작업을 살펴보세요."
    : "필요한 작업과 조건을 비교해보세요.";
  category = /^\d+$/.test(category) && Number(category) < categories.length ? String(Number(category)) : "";
  view.innerHTML =
    '<div class="browse-page">' +
    heading(isPortfolio ? "PORTFOLIO" : "SERVICES", title, description) +
    browseSearch(
      isPortfolio ? "찾고 싶은 작업을 검색해보세요" : "원하는 디자인 서비스를 찾아보세요",
      "이름, 분야, 작업명으로 검색",
    ) +
    (isPortfolio ? '<div class="browse-ad-slot"></div>' : "") +
    '<div class="browse-grid" id="catalog-results" aria-live="polite"></div></div>';
  const results = view.querySelector("#catalog-results");
  bindBrowseSearch(
    view,
    type,
    (filter, matchesText) => {
      const matches = browseDesigners().filter(
        (person) =>
          matchesBrowseDesigner(person, filter) &&
          matchesText(
            [
              person.name,
              person.title,
              person.service,
              person.intro,
              ...person.categories.map((index) => categoryName(index - 1)),
            ].join(" "),
          ),
      );
      if (isPortfolio) {
        view.querySelector(".browse-ad-slot").innerHTML = sampleAd(matches.find((person) => person.id === "morning"), true);
      }
      results.innerHTML = matches.length
        ? matches
            .map((person) =>
              browseCard({
                media: art(person),
                bookmark: isPortfolio ? portfolioSaveButton(person) : "",
                category: categoryName(person.category),
                title: isPortfolio ? person.title : person.service,
                meta: isPortfolio ? person.name : designerPrice(person) + " · " + person.duration,
                href: (isPortfolio ? "#work/" : "#service/") + person.id,
                linkLabel: isPortfolio ? "작업사례 보기" : "서비스 상세 보기",
                linkName: isPortfolio
                  ? person.title + " 작업사례 보기"
                  : person.service + " 서비스 상세 보기",
              }),
            )
            .join("")
        : '<div class="empty"><h2>검색 조건에 맞는 결과가 없어요</h2><p>검색어를 바꾸거나 전체 분야를 선택해보세요.</p></div>';
    },
    category,
  );
}

function creativeDetail(type, id) {
  const person = creatives.find((item) => item.id === id);
  if (!person) return missing();
  if (type === "work") {
    const palettes = {
      coffee: [
        ["포레스트", "#43573D"],
        ["세이지", "#B1BE9F"],
        ["크림", "#F3EBDD"],
      ],
      poster: [
        ["코랄", "#E8AD90"],
        ["테라코타", "#AB4C38"],
        ["페이퍼", "#F8E6CE"],
      ],
      interface: [
        ["라벤더", "#7B89B5"],
        ["리프", "#D6DFC2"],
        ["아이보리", "#F4F3EB"],
      ],
    };
    const outputs = person.scope.split(" · ");
    view.innerHTML =
      '<article class="case-study"><header class="case-heading">' +
      '<a class="back" href="#portfolio">← 포트폴리오</a><div class="case-title-row"><div><p class="eyebrow">' +
      categoryName(person.category) +
      '</p><h1 tabindex="-1">' +
      person.title +
      '</h1><span class="tag">예시 프로젝트</span></div>' +
      '<div class="case-designer"><p class="portfolio-author"><span class="portfolio-avatar avatar-' +
      person.art +
      '" aria-hidden="true">' +
      '<span class="avatar-letter">' +
      person.name.slice(0, 1) +
      '</span><span class="avatar-smile"></span></span>' +
      person.name +
      "</p>" +
      action("#designer/" + id, "프로필 보기", "outline") +
      "</div></div></header>" +
      '<div class="work-feature case-hero">' +
      art(person) +
      "</div>" +
      '<dl class="case-facts"><div><dt>디자이너</dt><dd>' +
      person.name +
      "</dd></div><div><dt>디자인 분야</dt><dd>" +
      categoryName(person.category) +
      "</dd></div><div><dt>작업 범위</dt><dd>" +
      person.scope +
      "</dd></div></dl>" +
      '<div class="case-layout"><nav class="case-nav" aria-label="작업사례 목차">' +
      '<button type="button" data-case-section="case-overview">프로젝트 소개</button>' +
      '<button type="button" data-case-section="case-outputs">작업 구성</button>' +
      '<button type="button" data-case-section="case-colors">색상 구성</button></nav><div class="case-body">' +
      '<section id="case-overview"><p class="eyebrow">OVERVIEW</p><h2>프로젝트 소개</h2><p>' +
      person.intro +
      "</p>" +
      '<div class="case-note">작업 범위<br><strong>' +
      person.scope +
      "</strong></div></section>" +
      '<section id="case-outputs"><p class="eyebrow">PROJECT DETAILS</p><h2>작업을 자세히 살펴보세요</h2>' +
      '<div class="case-detail-art">' +
      art(person) +
      '</div><div class="case-outputs">' +
      outputs
        .map((output) => "<div><h3>" + output + "</h3><p>" + categoryName(person.category) + "</p></div>")
        .join("") +
      "</div></section>" +
      '<section id="case-colors"><p class="eyebrow">COLOR PALETTE</p><h2>작업 이미지의 색상 구성</h2>' +
      '<p>예시 이미지에서 살펴볼 수 있는 주요 색상이에요.</p><div class="case-colors">' +
      palettes[person.art]
        .map(
          ([label, hex]) =>
            '<div><span style="background:' +
            hex +
            '"></span><strong>' +
            label +
            "</strong><small>" +
            hex +
            "</small></div>",
        )
        .join("") +
      '</div></section></div></div><section class="project-banner case-contact"><div><h2>이런 디자인이 필요하다면?</h2>' +
      '<p>디자이너와 필요한 작업에 관해 이야기해보세요.</p></div><div class="actions">' +
      action("#chat/" + id, "디자이너와 채팅") +
      action("#request", "프로젝트 의뢰", "outline") +
      "</div></section></article>";
    view.querySelectorAll("[data-case-section]").forEach((button) =>
      button.addEventListener("click", () => {
        const section = view.querySelector("#" + button.dataset.caseSection);
        section.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          block: "start",
        });
        section.querySelector("h2").setAttribute("tabindex", "-1");
        section.querySelector("h2").focus({ preventScroll: true });
      }),
    );
    return;
  }
  const settings = {
    designer: [
      "DESIGNER PROFILE",
      person.name,
      person.role + " · " + categoryName(person.category),
      "designers",
      "디자이너 찾기",
    ],
    service: [
      "DESIGN SERVICE",
      person.service,
      person.name + " · " + categoryName(person.category),
      "services",
      "서비스 찾기",
    ],
  };
  view.innerHTML =
    heading(...settings[type]) +
    '<div class="detail-layout"><div>' +
    art(person) +
    '<p class="notice">이 프로필과 작업 이미지는 화면 검토용 예시예요.</p></div><div class="stack">' +
    '<section class="panel"><h2>' +
    (type === "designer" ? "대표 프로젝트" : "작업 소개") +
    "</h2><p>" +
    person.intro +
    '</p><dl class="summary"><div><dt>작업</dt><dd>' +
    person.title +
    "</dd></div><div><dt>작업 범위</dt><dd>" +
    person.scope +
    "</dd></div></dl>" +
    (type === "designer"
      ? '<div class="actions">' + action("#work/" + id, "작업사례 보기", "outline") + "</div>"
      : "") +
    "</section>" +
    '<section class="panel"><h2>' +
    (type === "service" ? "문의와 견적" : "제공 서비스") +
    "</h2><p>" +
    person.service +
    '</p><dl class="summary"><div><dt>예시 가격</dt><dd>' +
    person.price +
    "</dd></div><div><dt>예상 기간</dt><dd>" +
    person.duration +
    '</dd></div></dl><div class="actions">' +
    action("#chat/" + id, "문의하기") +
    (type === "service"
      ? action("#quote/" + id, "견적 보기", "outline")
      : action("#service/" + id, "서비스 보기", "outline")) +
    "</div></section></div></div>";
}

function recommend() {
  if (!matchBrief) {
    view.innerHTML =
      heading(
        "AI MATCH",
        "필요한 디자인을 알려주세요",
        "홈에서 작업 내용을 입력하면 추천 화면을 살펴볼 수 있어요.",
      ) + action("#home", "입력하러 가기");
    return;
  }
  const signals = [
    {
      person: creatives[0],
      words: /카페|로고|브랜딩|메뉴|간판|패키지/,
      reason: "브랜드와 매장에 필요한 여러 결과물을 함께 다룬 예시예요.",
    },
    {
      person: creatives[1],
      words: /포스터|인쇄|행사|마켓|편집|sns/i,
      reason: "행사 정보와 메시지를 인쇄물과 그래픽으로 표현한 예시예요.",
    },
    {
      person: creatives[2],
      words: /쇼핑몰|웹|상세페이지|모바일|ui|ux/i,
      reason: "상품 탐색과 구매 흐름을 모바일 화면에 담은 예시예요.",
    },
  ];
  const matching = signals.filter((item) => item.words.test(matchBrief));
  view.innerHTML =
    heading("AI MATCH", "이렇게 이해했어요", "입력한 내용을 확인하고 추천 결과 화면을 살펴보세요.") +
    '<p class="notice">AI 연동 전 미리보기예요. 입력에 포함된 단어에 따라 예시 작업을 보여줘요.</p>' +
    '<section class="panel"><h2>요청 내용</h2><p class="project-description">' +
    escapeHtml(matchBrief) +
    '</p><div class="actions">' +
    action("#home", "다시 입력", "outline") +
    '</div></section><section class="panel"><h2>추천 디자이너 예시</h2>' +
    sampleAd(matching.find((item) => item.person.id === "morning")?.person) +
    (matching.length
      ? '<div class="card-grid">' +
        matching.map((item) => creativeCard({ ...item.person, intro: item.reason }, "designers")).join("") +
        "</div>"
      : '<p>이 요청에 해당하는 예시가 없어요. 분야별 서비스를 둘러보거나 프로젝트를 의뢰할 수 있어요.</p><div class="actions">' +
        action("#services", "서비스 찾기", "outline") +
        action("#request", "프로젝트 의뢰") +
        "</div>") +
    "</section>";
}

function request() {
  view.innerHTML =
    heading(
      "PROJECT REQUEST",
      "프로젝트 의뢰",
      "필요한 결과물과 예산을 알려주면 디자이너가 의뢰 내용을 이해하기 쉬워요.",
    ) +
    '<p class="notice">등록 흐름을 살펴보는 초안이에요. 입력한 내용은 현재 브라우저 탭에만 저장되고, 첨부 파일은 새로고침하면 사라져요.</p>' +
    '<form class="flow-form" id="request-form"><section class="panel form-fields"><h2>어떤 디자인이 필요한가요?</h2>' +
    '<label class="field">프로젝트 제목<input name="title" required maxlength="80" placeholder="예) 신규 카페 로고와 메뉴판 디자인"></label>' +
    '<label class="field">디자인 분야<select name="category" required>' +
    categoryOptions("", "분야를 선택해주세요") +
    "</select></label>" +
    '<label class="field">상세 내용<textarea name="description" required maxlength="1500" rows="4" placeholder="어디에 쓰나요? 어떤 결과물이 필요한가요? 원하는 분위기가 있나요?"></textarea></label>' +
    '<div class="composer-actions"><label class="attach-control">＋ 파일 첨부<input id="request-files" type="file" multiple aria-describedby="request-file-limit"></label>' +
    '<span id="request-file-limit"><small>파일당 20MB · 최대 5개</small></span></div>' +
    '<div class="attachment-pending" id="request-file-list" aria-live="polite"></div>' +
    '<p class="error" id="request-file-error" role="alert" hidden></p></section>' +
    '<section class="panel form-fields"><h2>예산과 일정은 어떻게 되나요?</h2><div class="form-row">' +
    '<label class="field">최소 예산 (원)<input name="minimum" required inputmode="numeric" maxlength="12" placeholder="300,000"></label>' +
    '<label class="field">최대 예산 (원)<input name="maximum" required inputmode="numeric" maxlength="12" placeholder="600,000" aria-describedby="budget-error"></label></div>' +
    '<p class="error" id="budget-error" role="alert" hidden></p><label class="field">희망 납품일<input name="deadline" type="date" required>' +
    "<small>디자인 결과물을 받고 싶은 날을 선택해주세요.</small></label></section>" +
    '<div><p>등록하면 제목, 분야, 예산, 희망 납품일이 프로젝트 목록에 표시돼요.</p><div class="actions">' +
    '<button class="button primary" type="submit">프로젝트 등록하기 <svg class="link-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></button>' +
    action("#projects", "프로젝트 목록", "outline") +
    "</div></div></form>";
  const form = view.querySelector("#request-form");
  const fileInput = form.querySelector("#request-files");
  const fileList = form.querySelector("#request-file-list");
  const fileError = form.querySelector("#request-file-error");
  const attachments = [];
  function renderAttachments() {
    fileList.innerHTML = attachments
      .map((file, index) => {
        const name = escapeHtml(file.name);
        return (
          "<span>" +
          name +
          '<button type="button" data-remove-file="' +
          index +
          '" aria-label="' +
          name +
          ' 첨부 취소">×</button></span>'
        );
      })
      .join("");
  }
  fileInput.addEventListener("change", () => {
    let rejected = false;
    for (const file of fileInput.files) {
      if (file.size > 20 * 1024 * 1024 || attachments.length >= 5) {
        rejected = true;
        continue;
      }
      attachments.push(file);
    }
    fileInput.value = "";
    fileError.textContent = rejected ? "파일당 20MB 이하, 최대 5개까지 첨부할 수 있어요." : "";
    fileError.hidden = !rejected;
    renderAttachments();
  });
  fileList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-file]");
    if (!button) return;
    const index = Number(button.dataset.removeFile);
    attachments.splice(index, 1);
    fileError.hidden = true;
    renderAttachments();
    (fileList.querySelectorAll("button")[index] ?? fileInput).focus();
  });
  const minimum = form.elements.minimum;
  const maximum = form.elements.maximum;
  const error = view.querySelector("#budget-error");
  const valueOf = (input) => Number(input.value.replaceAll(",", ""));
  for (const input of [minimum, maximum]) {
    input.addEventListener("input", () => {
      const digits = input.value.replace(/[^0-9]/g, "").slice(0, 9);
      input.value = digits ? number.format(Number(digits)) : "";
      error.hidden = true;
      maximum.removeAttribute("aria-invalid");
    });
  }
  for (const input of [form.elements.title, form.elements.description]) {
    input.addEventListener("input", () => input.setCustomValidity(""));
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    for (const input of [form.elements.title, form.elements.description]) {
      if (!input.value.trim()) {
        input.setCustomValidity("내용을 입력해주세요.");
        input.reportValidity();
        return;
      }
    }
    if (valueOf(minimum) < 1 || valueOf(maximum) < valueOf(minimum)) {
      error.textContent = "최소 예산은 1원 이상, 최대 예산은 최소 예산 이상으로 입력해주세요.";
      error.hidden = false;
      maximum.setAttribute("aria-invalid", "true");
      (valueOf(minimum) < 1 ? minimum : maximum).focus();
      return;
    }
    const project = {
      id: "draft-" + Date.now(),
      title: form.elements.title.value.trim(),
      category: Number(form.elements.category.value),
      description: form.elements.description.value.trim(),
      min: valueOf(minimum),
      max: valueOf(maximum),
      date: form.elements.deadline.value,
      proposals: [],
    };
    draftProjects = [project, ...draftProjects];
    if (attachments.length) draftProjectFiles.set(project.id, attachments);
    saveDrafts();
    location.hash = "#registered/" + project.id;
  });
}

function projectBudget(project) {
  return number.format(project.min) + "원 ~ " + number.format(project.max) + "원";
}

function projectList(own) {
  const projects = own ? draftProjects : [...draftProjects, ...exampleProjects];
  view.innerHTML =
    '<div class="browse-page">' +
    heading(
      "PROJECTS",
      own ? "내 프로젝트" : "프로젝트 찾기",
      own
        ? "이 탭에서 등록한 의뢰와 제안을 확인해요."
        : "모집 중인 디자인 프로젝트의 조건을 살펴보고 제안을 준비해요.",
    ) +
    browseSearch("제목 또는 작업 내용으로 검색해보세요", "프로젝트 제목, 분야, 작업 내용으로 검색", false) +
    '<div class="browse-grid" id="project-results" aria-live="polite"></div><div class="actions browse-project-actions">' +
    action("#request", "프로젝트 의뢰") +
    action(own ? "#projects" : "#my-projects", own ? "프로젝트 찾기" : "내 프로젝트", "outline") +
    "</div></div>";
  const results = view.querySelector("#project-results");
  bindBrowseSearch(
    view,
    own ? "my-projects" : "projects",
    (filter, matchesText) => {
      const matches = projects.filter(
        (project) =>
          (!filter.category || filter.category === project.category + 1) &&
          matchesBrowsePrice(project.min, project.max, filter) &&
          matchesText([project.title, project.description, categoryName(project.category)].join(" ")),
      );
      results.innerHTML = matches.length
        ? matches
            .map((project) =>
              browseCard({
                category:
                  (project.selected !== undefined ? "디자이너 선정" : "모집 중") +
                  " · " +
                  categoryName(project.category),
                title: project.title,
                description: project.description,
                meta:
                  projectBudget(project) + (project.date ? " · 희망 납품일 " + project.date : " · 예시 의뢰"),
                href: "#project/" + escapeHtml(project.id),
                linkLabel: "상세 보기",
                linkName: project.title + " 상세 보기",
              }),
            )
            .join("")
        : '<section class="empty"><h2>' +
          (projects.length ? "조건에 맞는 프로젝트가 없어요" : "등록한 프로젝트가 없어요") +
          "</h2><p>" +
          (projects.length
            ? "검색어나 분야를 바꿔보세요."
            : "프로젝트 의뢰 양식에서 예시 의뢰를 만들어보세요.") +
          "</p></section>";
    },
    "",
    false,
  );
}

function projectDetail(id) {
  const project = [...draftProjects, ...exampleProjects].find((item) => item.id === id);
  if (!project) return missing();
  const isDraft = id.startsWith("draft-");
  const proposals = project.proposals ?? [];
  const decided = project.selected !== undefined;
  const attachments = draftProjectFiles.get(id) ?? [];
  const attachmentList = attachments.length
    ? '<h3>첨부 파일</h3><ul class="attachment-pending">' +
      attachments
        .map(
          (file, index) =>
            '<li><button type="button" class="button outline" data-download-project-file="' +
            index +
            '">' +
            escapeHtml(file.name) +
            " 다운로드</button></li>",
        )
        .join("") +
      "</ul>"
    : "";
  view.innerHTML =
    heading(
      "PROJECT DETAIL",
      project.title,
      categoryName(project.category) + (isDraft ? " · 내 의뢰" : " · 예시 의뢰"),
      "projects",
      "프로젝트 찾기",
    ) +
    '<div class="detail-layout"><section class="panel"><h2>의뢰 내용</h2><p class="project-description">' +
    escapeHtml(project.description) +
    '</p><dl class="summary"><div><dt>예산</dt><dd>' +
    projectBudget(project) +
    "</dd></div><div><dt>희망 납품일</dt><dd>" +
    escapeHtml(project.date || "협의") +
    "</dd></div></dl>" +
    attachmentList +
    '</section><div class="stack"><section class="panel"><h2>받은 제안</h2>' +
    (proposals.length
      ? proposals
          .map(
            (proposal, index) =>
              '<div class="panel"><h3>예시 제안 ' +
              (index + 1) +
              "</h3><p>" +
              number.format(proposal.amount) +
              "원 · " +
              escapeHtml(proposal.period) +
              '</p><p class="project-description">' +
              escapeHtml(proposal.message) +
              "</p>" +
              (!decided
                ? '<div class="actions"><button class="button outline" type="button" data-select-proposal="' +
                  index +
                  '">이 제안 선택</button></div>'
                : project.selected === index
                  ? '<span class="tag">선택한 제안</span>'
                  : "") +
              "</div>",
          )
          .join("")
      : "<p>아직 받은 제안이 없어요.</p>") +
    "</section>" +
    (isDraft && !decided
      ? '<form class="panel form-fields" id="proposal-form"><h2>예시 제안 추가</h2><p>디자이너 화면을 가정해 제안을 작성해볼 수 있어요.</p>' +
        '<label class="field">제안 금액 (원)<input name="amount" type="number" min="1" max="999999999" required></label>' +
        '<label class="field">예상 기간<input name="period" maxlength="25" required placeholder="예) 2주"></label>' +
        '<label class="field">제안 내용<textarea name="message" rows="3" maxlength="500" required></textarea></label>' +
        '<button class="button primary" type="submit">예시 제안 저장</button></form>'
      : "") +
    "</div></div>";
  view.querySelectorAll("[data-download-project-file]").forEach((button) => {
    button.addEventListener("click", () => {
      const file = attachments[Number(button.dataset.downloadProjectFile)];
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  });
  const form = view.querySelector("#proposal-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    project.proposals.push({
      amount: Number(form.elements.amount.value),
      period: form.elements.period.value.trim(),
      message: form.elements.message.value.trim(),
    });
    saveDrafts();
    projectDetail(id);
    view.querySelector("h1").focus({ preventScroll: true });
    announce("예시 제안을 저장했어요.");
  });
  view.querySelectorAll("[data-select-proposal]").forEach((button) =>
    button.addEventListener("click", () => {
      project.selected = Number(button.dataset.selectProposal);
      saveDrafts();
      projectDetail(id);
      view.querySelector("h1").focus({ preventScroll: true });
      announce("제안을 선택했어요.");
    }),
  );
}

function inquiry(id, mode) {
  const person = creatives.find((item) => item.id === id);
  if (!person) return missing();
  const quote = mode === "quote";
  view.innerHTML =
    heading(
      "INQUIRY",
      quote ? "견적 요청" : "디자이너에게 문의하기",
      person.name + "에게 보낼 내용을 미리 작성해볼 수 있어요.",
      "designer/" + id,
      "프로필로",
    ) +
    '<p class="notice">이 초안에서는 실제 메시지를 전송하지 않아요.</p><form id="inquiry-form" class="flow-form">' +
    '<section class="panel form-fields"><label class="field">' +
    (quote ? "견적 요청 내용" : "문의 내용") +
    '<textarea name="message" rows="5" required maxlength="800" placeholder="필요한 디자인과 궁금한 내용을 적어주세요."></textarea></label>' +
    '<div><button class="button primary" type="submit">작성 내용 확인 <svg class="link-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></button></div></section></form>';
  view.querySelector("#inquiry-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = event.currentTarget.elements.message.value.trim();
    if (!message) return;
    view.innerHTML =
      heading(
        "INQUIRY",
        quote ? "견적 요청 미리보기" : "문의 미리보기",
        person.name + "에게 작성한 내용이에요.",
        "designer/" + id,
        "프로필로",
      ) +
      '<section class="panel"><h2>작성한 내용</h2><p class="project-description">' +
      escapeHtml(message) +
      "</p></section>";
    view.querySelector("h1").focus();
  });
}

function conversation(person) {
  if (!demoMessages.has(person.id)) {
    demoMessages.set(person.id, ["안녕하세요. 필요한 작업과 희망 일정을 알려주시면 함께 살펴볼게요."]);
  }
  return demoMessages.get(person.id);
}

function tradePage(type, id) {
  if (type === "chat") return messagesPage(id);
  const person = creatives.find((item) => item.id === (id || creatives[0].id));
  if (!person) return missing();
  const key = person.id;
  const titles = { chat: "채팅", quote: "견적서", order: "주문 상세" };
  const tabs = Object.entries(titles)
    .map(
      ([route, title]) =>
        '<a href="#' +
        route +
        "/" +
        key +
        '"' +
        (route === type ? ' aria-current="page"' : "") +
        ">" +
        title +
        "</a>",
    )
    .join("");
  view.innerHTML =
    heading("", titles[type], person.name + " · " + person.service, "designer/" + key, "디자이너 프로필") +
    '<p class="notice">검토용 예시 화면입니다. 메시지와 주문은 새로고침 전까지 유지돼요.</p>' +
    '<nav class="trade-tabs" aria-label="거래 화면">' +
    tabs +
    '</nav><div class="detail-layout">' +
    '<section class="panel trade-content"></section><aside class="panel"><h2>디자이너</h2><p>' +
    person.name +
    "</p><p>" +
    categoryName(person.category) +
    '</p><div class="actions">' +
    action("#work/" + key, "작업사례 보기", "outline") +
    "</div></aside></div>";
  const panel = view.querySelector(".trade-content");
  const summary =
    '<dl class="summary"><div><dt>작업 범위</dt><dd>' +
    person.scope +
    "</dd></div><div><dt>예시 금액</dt><dd>" +
    person.price +
    "</dd></div><div><dt>예상 기간</dt><dd>" +
    person.duration +
    "</dd></div></dl>";
  if (type === "quote") {
    panel.innerHTML =
      "<h2>작업 조건</h2>" +
      summary +
      '<div class="actions">' +
      '<button class="button primary" type="button" id="quote-accept">' +
      (demoOrders.has(key) ? "주문 보기" : "예시 견적 수락") +
      "</button>" +
      action("#chat/" + key, "채팅으로 문의", "outline") +
      action("#inquiry/" + key + "/quote", "맞춤 견적 요청", "outline") +
      "</div>";
    panel.querySelector("#quote-accept").addEventListener("click", () => {
      demoOrders.add(key);
      location.hash = "#order/" + key;
    });
    return;
  }
  panel.innerHTML =
    "<h2>" +
    (demoOrders.has(key) ? "작업 대기" : "예시 주문") +
    "</h2>" +
    '<ol class="order-progress" aria-label="주문 진행 단계"><li>견적 수락</li><li aria-current="step">작업 대기</li><li>납품</li><li>구매확정</li></ol>' +
    summary +
    '<div class="actions">' +
    action("#chat/" + key, "대화 보기") +
    action("#quote/" + key, "견적서 보기", "outline") +
    "</div>";
}

function account(type, role = "") {
  const signup = type === "signup";
  const accountRole = safeRole(role);
  const membership = accountRole === "studio" ? "designer" : accountRole;
  const title = signup ? "회원가입" : "로그인";
  const otherType = signup ? "login" : "signup";
  const otherLabel = signup ? "로그인" : "회원가입";
  const memberships = [
    ["client", "일반 회원"],
    ["designer", "기업·비즈니스 회원"],
  ];
  const tabs = memberships
    .map(
      ([key, label]) =>
        '<a href="#' +
        type +
        "/" +
        key +
        '"' +
        (membership === key ? ' aria-current="page"' : "") +
        ">" +
        label +
        "</a>",
    )
    .join("");
  view.innerHTML =
    '<section class="itdi-auth" aria-labelledby="itdi-auth-title">' +
    '<a class="itdi-auth-logo" href="#home" aria-label="잇디 홈"><img src="assets/itdi-wordmark.png" alt="잇디" width="102" height="33"></a>' +
    '<h1 id="itdi-auth-title">' +
    title +
    "</h1>" +
    '<nav class="itdi-auth-memberships" aria-label="회원 유형">' +
    tabs +
    "</nav>" +
    '<form class="itdi-auth-form" aria-label="' +
    (membership === "designer" ? "기업·비즈니스 회원 " : "일반 회원 ") +
    title +
    '">' +
    (signup
      ? '<label for="itdi-auth-name">' +
        (membership === "designer" ? "기업명" : "이름") +
        '</label><input id="itdi-auth-name" type="text" autocomplete="off" required>'
      : "") +
    '<label for="itdi-auth-email">이메일</label><input id="itdi-auth-email" type="email" placeholder="name@example.com" autocomplete="off" required>' +
    '<label for="itdi-auth-password">비밀번호</label><input id="itdi-auth-password" type="password" autocomplete="new-password" ' +
    (signup
      ? 'minlength="8" placeholder="8자 이상 입력해 주세요" '
      : 'placeholder="비밀번호를 입력해 주세요" ') +
    "required>" +
    '<button class="itdi-auth-submit" type="submit">' +
    title +
    "</button>" +
    '<p class="itdi-auth-feedback" role="status"></p></form>' +
    '<p class="itdi-auth-switch">' +
    (signup ? "이미 잇디 회원이신가요?" : "잇디가 처음이신가요?") +
    ' <a href="#' +
    otherType +
    "/" +
    accountRole +
    '">' +
    otherLabel +
    "</a></p></section>";
  const form = view.querySelector(".itdi-auth-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    form.querySelector(".itdi-auth-feedback").textContent =
      "현재는 화면 시안이에요. 입력한 정보는 저장되지 않아요.";
  });
}

function info(id) {
  const content = {
    terms: ["서비스 이용약관", "이용약관은 팀에서 확정한 문서를 게시할 영역이에요."],
    privacy: [
      "개인정보처리방침",
      "개인정보처리방침이 게시될 위치예요. 이 초안의 의뢰·제안 입력은 현재 탭에서만 확인할 수 있어요.",
    ],
    refunds: ["취소·환불정책", "거래 취소, 환불, 검수 절차를 안내할 영역이에요."],
    help: ["고객센터", "베타 운영 연락처와 자주 묻는 질문이 연결될 위치예요."],
  };
  if (!Object.hasOwn(content, id)) return missing();
  view.innerHTML = heading("ITDI", ...content[id]);
}

function missing() {
  view.innerHTML =
    heading("ITDI", "화면을 찾지 못했어요", "홈이나 프로젝트 목록에서 다시 찾아보세요.") +
    action("#projects", "프로젝트 찾기", "outline");
}

function announce(message) {
  document.querySelector("#announcement").textContent = message;
}

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  navigation.classList.remove("open");
}

function updateAiReturn() {
  aiReturn.hidden = home.hidden || hero.getBoundingClientRect().bottom > header.offsetHeight;
}

// Fit the eight home panels below the actual sticky header. The last panel
// reserves room for the shared footer; subpages keep ordinary document scrolling.
const screenFooter = document.querySelector(".site-footer");
const screenChromeObserver = new ResizeObserver(() => {
  document.documentElement.style.setProperty(
    "--screen-header-height",
    header.getBoundingClientRect().height + "px",
  );
  document.documentElement.style.setProperty(
    "--screen-footer-height",
    screenFooter.getBoundingClientRect().height + "px",
  );
});
screenChromeObserver.observe(header);
screenChromeObserver.observe(screenFooter);

function route(initial = false) {
  const [name, id, mode] = location.hash.slice(1).split("/");
  if (name === "main") {
    document.querySelector("#main").focus();
    return;
  }
  const isHome = name === "" || name === "home";
  document.documentElement.classList.toggle("home-paging", isHome);
  home.hidden = !isHome;
  view.hidden = isHome;
  if (isHome) {
    savedWorks = readSavedWorks();
    updateSaveButtons();
    renderHomeProjects();
  }
  closeMenu();
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const target = link.hash.slice(1);
    const active =
      name === target ||
      { designer: "designers", work: "portfolio", service: "services", project: "projects" }[name] === target;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (!isHome) {
    if (name === "designers") designerCatalog(id);
    else if (["services", "portfolio"].includes(name)) catalog(name, id);
    else if (["designer", "service", "work"].includes(name)) creativeDetail(name, id);
    else if (name === "match") recommend();
    else if (name === "request") request();
    else if (name === "projects" || name === "my-projects") projectList(name === "my-projects");
    else if (name === "project") projectDetail(id);
    else if (name === "inquiry") inquiry(id, mode);
    else if (["chat", "quote", "order"].includes(name)) tradePage(name, id);
    else if (name === "messages") messagesPage(id);
    else if (name === "my") myPage(id, mode);
    else if (name === "manage") managePage(id, mode);
    else if (name === "requests") requestInbox(id, mode);
    else if (name === "request-detail") requestThread(id, mode);
    else if (name === "login" || name === "signup") account(name, id);
    else if (name === "info") info(id);
    else if (name === "registered" && draftProjects.some((project) => project.id === id)) {
      view.innerHTML =
        heading("PROJECT REQUEST", "의뢰가 등록됐어요", "이 탭의 내 프로젝트 목록에서 확인할 수 있어요.") +
        '<div class="actions">' +
        action("#my-projects", "내 프로젝트 보기") +
        action("#project/" + id, "의뢰 상세 보기", "outline") +
        "</div>";
    } else missing();
  }
  const title = (isHome ? home : view).querySelector("h1");
  document.title = isHome ? "잇디 — 디자인과 사람을 잇다" : title.textContent + " | 잇디";
  if (!initial) {
    window.scrollTo(0, 0);
    title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }
  updateAiReturn();
}

document.querySelector("#category-grid").innerHTML =
  [0, 1, 2, 11, 4, 5, 6, 7, 8, 9, 10, 3, 12, 13, 14]
    .map((index) => {
      const [label] = categories[index];
      return (
        '<a class="category" href="#services/' +
        index +
        '"><span class="cat-icon">' +
        categoryIllustration(index) +
        "</span><span>" +
        label +
        "</span></a>"
      );
    })
    .join("") +
  '<a class="category category-all" href="#services"><span class="cat-icon">' +
  categoryIllustration(15) +
  "</span><span>전체보기</span></a>";
renderDesignerSpotlight(0);
function homeDesignCard(person) {
  return (
    '<article class="card portfolio-work home-design-card"><div class="portfolio-cover"><a class="portfolio-image-link" href="#work/' +
    person.id +
    '" aria-label="' +
    person.title +
    ' 작업사례 보기">' +
    art(person) +
    '</a><span class="home-design-category">' +
    categoryName(person.category) +
    "</span>" +
    portfolioSaveButton(person) +
    "</div>" +
    '<div class="card-body"><h3><a href="#work/' +
    person.id +
    '">' +
    person.title +
    '</a></h3><p class="home-design-intro">' +
    escapeHtml(person.intro) +
    '</p><p class="home-design-price">' +
    designerPrice(person) +
    '</p><a class="text-link" href="#designer/' +
    person.id +
    '">프로필 보기 <svg class="link-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></a></div></article>'
  );
}

function renderHomePortfolio(field = "") {
  const matches = creatives.filter(
    (person) => field === "" || [person.category, ...person.extra].includes(Number(field)),
  );
  document.querySelector("#home-portfolio-grid").innerHTML = matches.length
    ? '<div class="card-grid">' + matches.map(homeDesignCard).join("") + "</div>"
    : '<div class="empty"><h3>이 분야의 작업은 준비 중이에요</h3><p>다른 분야의 작업을 둘러보세요.</p>' +
      action("#portfolio/" + field, "포트폴리오에서 보기", "outline") +
      "</div>";
  document
    .querySelectorAll("[data-home-field]")
    .forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.homeField === field)));
}
// Client brief previews show requested work, rather than finished design work.
function projectBriefPreview(project) {
  const isDraft = project.id.startsWith("draft-");
  const deliverables = project.deliverables || [categoryName(project.category)];
  return (
    '<span class="project-brief-top"><span>PROJECT BRIEF</span><span class="project-brief-status">디자이너 모집</span></span>' +
    '<strong class="project-brief-title">' +
    escapeHtml(project.previewTitle || project.title) +
    "</strong>" +
    '<span class="project-brief-deliverables">' +
    deliverables.map((item) => "<span>" + escapeHtml(item) + "</span>").join("") +
    "</span>" +
    '<span class="project-brief-client">' +
    escapeHtml(isDraft ? "내 프로젝트" : project.client || "프로젝트 의뢰인") +
    "<span>의뢰 내용 보기 ↗</span></span>"
  );
}
function renderHomeProjects() {
  const projects = [
    ...draftProjects.filter((project) => project.selected === undefined),
    ...exampleProjects,
  ].slice(0, 3);
  document.querySelector("#home-project-grid").innerHTML = projects
    .map(
      (project) =>
        '<article class="home-project-card"><a class="project-card-visual" href="#project/' +
        escapeHtml(project.id) +
        '" aria-label="' +
        escapeHtml(project.title) +
        ' 상세 보기">' +
        projectBriefPreview(project) +
        '</a><div class="home-project-meta"><span class="tag">' +
        categoryName(project.category) +
        "</span><span>" +
        (project.id.startsWith("draft-") ? "내 의뢰 · 모집 중" : "샘플 프로젝트 · 모집 중") +
        '</span></div><h3><a href="#project/' +
        escapeHtml(project.id) +
        '">' +
        escapeHtml(project.title) +
        "</a></h3><p>" +
        escapeHtml(project.description) +
        '</p><div class="home-project-bottom"><strong>' +
        projectBudget(project) +
        "</strong><span>" +
        (project.date ? "희망 납품일 " + escapeHtml(project.date) : "일정 협의") +
        '</span></div><a class="text-link" href="#project/' +
        escapeHtml(project.id) +
        '">의뢰 상세 보기 <svg class="link-arrow" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg></a></article>',
    )
    .join("");
}
document
  .querySelectorAll("[data-home-field]")
  .forEach((button) => button.addEventListener("click", () => renderHomePortfolio(button.dataset.homeField)));
renderHomePortfolio();
menu.addEventListener("click", () =>
  menu.setAttribute("aria-expanded", String(navigation.classList.toggle("open"))),
);
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#main").focus();
});
quickChips.forEach((chip) => {
  chip.setAttribute("aria-pressed", "false");
  chip.addEventListener("click", () => {
    matchInput.value = chip.dataset.example;
    matchInput.setCustomValidity("");
    quickChips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
    matchInput.focus();
  });
});
matchInput.addEventListener("input", () => {
  matchInput.setCustomValidity("");
  quickChips.forEach((chip) => chip.setAttribute("aria-pressed", "false"));
});
document.querySelector("#match-form").addEventListener("submit", (event) => {
  event.preventDefault();
  matchBrief = matchInput.value.trim();
  if (matchBrief) location.hash = "#match";
  else {
    matchInput.setCustomValidity("필요한 디자인을 입력해주세요.");
    matchInput.reportValidity();
  }
});
window.addEventListener("hashchange", () => route());
window.addEventListener("scroll", updateAiReturn, { passive: true });
window.addEventListener("resize", updateAiReturn);
aiReturn.addEventListener("click", () => {
  hero.querySelector("h1").focus({ preventScroll: true });
  hero.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
});
route(true);
