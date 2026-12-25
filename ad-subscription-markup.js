const adSubscriptionMarkup = `<header
      ><div class="wrap top"
        ><img class="logo" src="assets/itdi-wordmark.png" alt="잇디"><nav
          ><span>서비스 찾기</span><span>디자이너 찾기</span><span>포트폴리오</span
          ><span>프로젝트 찾기</span></nav
        ><div class="right"
          ><span>채팅</span><span>마이페이지</span
          ><button class="btn primary" data-view="customer">프로젝트 의뢰 ↗</button></div
        ></div
      ></header
    >
    <div class="switch"
      ><div class="wrap"
        ><strong>시안 미리보기</strong
        ><button class="btn small" data-view="seller" aria-pressed="true">디자이너 마이페이지</button
        ><button class="btn small" data-view="customer" aria-pressed="false"
          >고객 화면 · 광고 노출</button
        ></div
      ></div
    >
    <main class="wrap" id="seller"
      ><div class="heading"
        ><p class="eyebrow">MY ITDI</p><h1>광고·구독</h1
        ><p class="muted"
          >작업을 더 많은 고객에게 보여주고, 어떤 문의와 계약으로 이어졌는지 확인하세요.</p
        ></div
      ><div class="layout"
        ><aside class="sidebar"
          ><div class="identity"
            ><div class="avatar">모</div
            ><div><b>모닝폴드 스튜디오</b><small>디자이너 · 예시 계정</small></div></div
          ><div class="menu-label">마이페이지</div><span class="menu-item">대시보드</span
          ><span class="menu-item">프로필 관리</span><span class="menu-item">서비스 관리</span
          ><span class="menu-item">포트폴리오 관리</span><span class="menu-item">받은 문의·견적</span
          ><span class="menu-item">메시지</span><span class="menu-item">작업·계약</span
          ><span class="menu-item">정산</span><div class="menu-label">잇디 베타 기능</div
          ><span class="menu-item active">광고·구독</span><span class="menu-item">내 정보 설정</span></aside><div><div class="beta"
            ><div
              ><b>베타 기간에는 거래 수수료 0%</b
              ><p>2027년 3월 31일까지 · 이후 가격은 내부 검토안입니다.</p></div
            ><span class="tag">베타 운영</span></div
          ><div class="stats"
            ><div class="stat"><small>현재 구독</small><strong>FREE</strong><span>개인 디자이너</span></div
            ><div class="stat"
              ><small>광고 사용 가능 금액</small><strong>30,000원</strong
              ><span>예시 체험 지원금 · 유료 0원</span></div
            ><div class="stat"
              ><small>진행 중 광고</small><strong>0건</strong><span>집행 전 예시 상태</span></div
            ></div
          ><div class="tabs" role="tablist"
            ><button role="tab" id="tab-products" aria-controls="products" data-tab="products" aria-selected="true">광고 상품</button
            ><button role="tab" id="tab-ai" aria-controls="ai" data-tab="ai" aria-selected="false">AI 매칭 광고</button
            ><button role="tab" id="tab-plans" aria-controls="plans" data-tab="plans" aria-selected="false">월 구독</button
            ><button role="tab" id="tab-performance" aria-controls="performance" data-tab="performance" aria-selected="false">광고 성과</button></div
          >
          <section id="products" role="tabpanel" aria-labelledby="tab-products"
            ><div class="title"
              ><div
                ><h2>광고 상품을 선택하세요</h2
                ><p class="muted">작업·프로필·브랜드 중 홍보할 대상을 선택하세요.</p></div
              ><button class="btn small" data-view="customer">노출 위치 보기 ↗</button></div
            ><div class="grid" id="product-grid"></div
            ><div class="block"
              ><div class="title"
                ><div
                  ><h2>목적별 묶음 상품</h2
                  ><p class="muted">광고를 함께 이용할 때의 검토용 할인 가격이에요.</p></div
                ></div
              ><div class="table-wrap"
                ><table
                  ><thead
                    ><tr><th>상품</th><th>구성</th><th>제안가</th><th>선택</th></tr></thead
                  ><tbody
                    ><tr
                      ><td><b>STARTER</b></td
                      ><td>두 부스트 각 14일 · 기본 보고서</td><td>39,000원</td
                      ><td><button class="btn small" data-product="starter">상세</button></td></tr
                    ><tr
                      ><td><b>GROWTH</b></td
                      ><td>두 부스트 각 28일 · AI 광고 5만원 · 주간 보고서</td><td>109,000원</td
                      ><td><button class="btn small" data-product="growth">상세</button></td></tr
                    ><tr
                      ><td><b>DOMINATE</b></td
                      ><td>두 부스트와 배너 각 28일 · AI 광고 10만원 · 운영 상담</td><td>299,000원</td
                      ><td><button class="btn small" data-product="dominate">상세</button></td></tr
                    ></tbody
                  ></table
                ></div
              ></div
            ><p class="notice"
              >구매 전 예상 노출 범위·보장 수량 안내. 미달 시 최대 14일 연장 후 부족 비율에 따라 환급하는
              운영안입니다. 문의·계약 건수는 보장하지 않으며 할인은 중복 적용하지 않아요.</p
            ></section
          >
          <section id="ai" role="tabpanel" aria-labelledby="tab-ai" hidden
            ><div class="title"
              ><div
                ><h2>AI 매칭 광고</h2
                ><p class="muted">조건이 맞는 고객에게 광고를 보여주고 유효 프로필 클릭에만 과금해요.</p></div
              ><button class="btn small" data-view="customer" data-surface="match"
                >고객 노출 보기 ↗</button
              ></div
            ><div class="credit-grid" id="credits"></div
            ><div class="credit-summary"
              ><div
                ><span class="muted">선택 충전 금액</span><br><b
                  id="credit-total"
                  style="font-size: 23px"
                ></b
                ><p id="credit-bonus" class="muted"></p></div
              ><button class="btn primary" id="charge">충전 선택 미리보기</button></div
            ><div class="block form-panel"
              ><h3>광고 집행 조건</h3
              ><div class="form-grid"
                ><div class="field"
                  ><label for="target">전문 분야</label
                  ><select id="target"
                    ><option>로고·브랜딩</option
                    ><option>웹 UI·UX</option
                    ><option>편집·인쇄</option></select
                  ></div
                ><div class="field"
                  ><label for="region">대상 지역</label
                  ><select id="region"
                    ><option>전국</option
                    ><option>서울</option
                    ><option>대전</option></select
                  ></div
                ><div class="field"
                  ><label for="budget">최소 프로젝트 예산 (원)</label
                  ><input id="budget" type="number" value="500000" min="0"></div
                ><div class="field"
                  ><label for="daily">일 광고 예산 (원)</label
                  ><input id="daily" type="number" value="3000" min="3000"></div
                ><div class="field"
                  ><label for="delivery">작업 가능 일정</label
                  ><select id="delivery"
                    ><option>2주 이내</option
                    ><option>한 달 이내</option
                    ><option>협의</option></select
                  ></div
                ><div class="field"
                  ><label for="client">고객 유형</label
                  ><select id="client"
                    ><option>전체</option
                    ><option>개인</option
                    ><option>기업·팀</option></select
                  ></div
                ></div
              ><p class="notice"
                >작업 슬롯이 마감되면 자동으로 집행을 중지해요.
                <label><input type="checkbox"> 슬롯 재개 시 자동 집행</label></p
              ><button id="ai-preview" class="btn primary" style="margin-top: 15px">집행 조건 확인</button
              ><p id="ai-status" class="status" role="status"></p></div
            ><p class="notice"
              >단순 노출·로그인 안내 클릭은 무료예요. 로그인 후 상세 화면이 열린 첫 유효 클릭에만 과금하고
              동일 광고 24시간 내 재과금은 제외해요. 클릭당 500~1,500원은 초기 가정입니다.</p
            ></section
          >
          <section id="plans" role="tabpanel" aria-labelledby="tab-plans" hidden
            ><div class="title"
              ><div
                ><h2>월 구독 상품 비교</h2
                ><p class="muted">정식 오픈 이후 검토용 요율이에요. 베타 기간은 거래 수수료 0%입니다.</p></div
              ></div
            ><div class="chips"
              ><button class="btn" data-plan="personal" aria-pressed="true">개인 디자이너</button
              ><button class="btn" data-plan="business" aria-pressed="false">기업·비즈니스 팀</button></div
            ><div id="plan-grid" class="grid"></div
            ><div class="block table-wrap"><table id="plan-table"></table></div
            ><p class="notice"
              >구독은 관리 도구와 거래 수수료, 광고 지원금·할인을 제공해요. 일반 추천 순위나 심사 결과에는
              영향을 주지 않아요. 하향 시 기존 작품과 계약은 유지하고 신규 등록만 제한하는 기획안입니다.</p
            ></section
          >
          <section id="performance" role="tabpanel" aria-labelledby="tab-performance" hidden
            ><div class="title"
              ><div><h2>광고 성과 보고서</h2><p class="muted">프로필 부스트 14일 · 기획안의 예시 수치</p></div
              ><span class="tag">보고서 예시</span></div
            ><div class="stats"
              ><div class="stat"><small>유효 노출</small><strong>3,820회</strong></div
              ><div class="stat"><small>방문</small><strong>286회</strong></div
              ><div class="stat"><small>유효 문의</small><strong>17건</strong></div
              ><div class="stat"><small>견적 발송</small><strong>8건</strong></div
              ><div class="stat"><small>계약</small><strong>2건</strong></div
              ><div class="stat"><small>기여 거래액</small><strong>850,000원</strong></div></div
            ><div class="form-panel"
              ><h3>광고비 대비 효과</h3
              ><div class="stats"
                ><div class="stat"><small>광고비</small><strong>29,000원</strong></div
                ><div class="stat"><small>유효 문의당 비용</small><strong>1,706원</strong></div
                ><div class="stat"><small>기여 거래액 / 광고비</small><strong>2,931%</strong></div></div
              ><p class="muted"
                >기여 거래액은 순이익과 별도로 집계해요. 마지막 유효 광고 클릭 기준으로 계약을 연결해요.</p
              ></div
            ><p class="notice"
              >유효 노출은 광고 면적 절반 이상이 1초 이상 화면에 표시된 경우부터 집계해요. 중복·스팸 문의
              제외, 30일 내 마지막 유효 광고 클릭에 기여 거래액을 배정하는 기준안입니다.</p
            ></section></div></div></main>
    <main class="wrap" id="customer" hidden
      ><div class="heading"
        ><p class="eyebrow">ITDI · CUSTOMER VIEW</p><h1>고객 화면의 광고 노출</h1
        ><p class="muted">광고는 광고임을 표시하고 일반 추천 결과와 함께 배치해요.</p></div
      ><div class="chips" id="surfaces"
        ><button class="btn" data-surface="home" aria-pressed="true">메인 페이지</button
        ><button class="btn" data-surface="designer" aria-pressed="false">디자이너 찾기</button
        ><button class="btn" data-surface="portfolio" aria-pressed="false">포트폴리오</button
        ><button class="btn" data-surface="match" aria-pressed="false">AI 추천</button></div
      ><section class="surface" id="surface-home"
        ><div class="surface-card"
          ><div class="label">프리미엄 배너 · 메인 광고 영역</div
          ><div class="hero-ad"
            ><img src="assets/morning-fold.png" alt="모닝폴드 카페 브랜딩"><div
              ><span class="ad">광고</span><h2>좋은 디자인으로, 브랜드의 시작을</h2
              ><p class="muted">모닝폴드 스튜디오 · 로고부터 패키지까지</p></div
            ><button class="btn">브랜드 보기 ↗</button></div
          ><p class="notice"
            >기존 메인 광고 자리에서 순환 노출하고 브랜드 소개와 대표작으로 연결합니다.</p
          ></div
        ><div class="surface-card"
          ><div class="label">프로필 부스트 · 메인 추천 광고 영역</div
          ><div class="title"
            ><div><h2>추천 디자이너</h2><p class="muted">광고 여부는 카드에 표시해요.</p></div
            ><button class="btn small" data-surface="designer">디자이너 모두 보기 ↗</button></div
          ><div class="grid" data-cards="profiles"></div></div></section
      ><section class="surface" id="surface-designer" hidden
        ><div class="surface-card"
          ><div class="title"
            ><div><h2>디자이너 찾기</h2><p class="muted">전문 분야와 대표 작업을 살펴보세요.</p></div></div
          ><div class="field" style="margin-bottom: 12px"
            ><input aria-label="검색 미리보기" placeholder="원하는 디자이너를 찾아보세요"></div
          ><div class="chips"
            ><button class="btn" aria-pressed="true">전체</button><button class="btn">로고·브랜딩</button
            ><button class="btn">편집·인쇄</button><button class="btn">웹 UI·UX</button></div
          ><div class="label">추천 광고 · 별도 영역</div
          ><div class="grid" data-cards="sponsored-profile"></div
          ><div class="block"
            ><div class="label">일반 검색 결과 · 기존 정렬</div
            ><div class="grid" data-cards="organic-profiles"></div></div></div></section
      ><section class="surface" id="surface-portfolio" hidden
        ><div class="surface-card"
          ><div class="title"
            ><div
              ><h2>포트폴리오 찾기</h2><p class="muted">관련 분야와 유사 작업 하단에 광고가 표시돼요.</p></div
            ></div
          ><div class="label">관련 작품 광고</div><div class="grid" data-cards="sponsored-work"></div
          ><div class="block"
            ><div class="label">일반 작품</div
            ><div class="grid" data-cards="organic-works"></div></div></div></section
      ><section class="surface" id="surface-match" hidden
        ><div class="surface-card"
          ><div class="title"
            ><div
              ><h2>AI 추천 디자이너</h2
              ><p class="muted">예시 요청 · 대전 카페의 로고와 간판을 150만원 안에서 만들고 싶어요.</p></div
            ></div
          ><p class="notice"
            >조건 일치 광고는 상위 5개 추천 중 최대 1개. 조건에 맞지 않으면 일반 추천으로 채워요.</p
          ><div class="match sponsored"
            ><img src="assets/morning-fold.png" alt=""><div
              ><span class="ad">광고</span><h3>모닝폴드 스튜디오</h3
              ><p class="muted">로고·브랜딩 · 대전 · 일정/예산 조건 일치 예시</p></div
            ><button class="btn primary" data-match>프로필 보기 ↗</button></div
          ><div class="match"
            ><svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="520" height="300" fill="#e8ad90" />
              <g transform="rotate(-11 232 160)">
                <rect
                  x="87"
                  y="33"
                  width="244"
                  height="263"
                  rx="2"
                  fill="#7c4633"
                  opacity=".24"
                  transform="translate(12 12)"
                />
                <rect x="87" y="33" width="244" height="263" rx="2" fill="#f8e6ce" />
                <path d="M121 207c65-54 92 54 171-20v50H121z" fill="#f17651" />
                <circle cx="256" cy="105" r="33" fill="#f17651" />
                <text
                  x="117"
                  y="113"
                  fill="#2e3731"
                  font-family="Georgia,serif"
                  font-size="45"
                  font-style="italic"
                >
                  Sunday
                </text>
                <text
                  x="117"
                  y="157"
                  fill="#2e3731"
                  font-family="Georgia,serif"
                  font-size="45"
                  font-style="italic"
                >
                  Market.
                </text>
              </g>
              <g transform="rotate(13 380 202)">
                <rect
                  x="328"
                  y="145"
                  width="108"
                  height="132"
                  fill="#ab573e"
                  opacity=".3"
                  transform="translate(7 8)"
                />
                <rect x="328" y="145" width="108" height="132" fill="#ab4c38" />
                <circle cx="381" cy="192" r="22" fill="#f5bc6e" />
                <path d="M351 231h59m-59 9h59m-59 9h42" stroke="#f5bc6e" stroke-width="2" />
              </g></svg
            ><div><h3>페이퍼데이 디자인</h3><p class="muted">편집·인쇄 · 일반 추천 예시</p></div
            ><button class="btn" data-match>프로필 보기 ↗</button></div
          ><div class="match"
            ><svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="520" height="300" fill="#c3c9e0" />
              <circle cx="320" cy="140" r="112" fill="#a9b3d6" />
              <g transform="rotate(-9 250 150)">
                <rect
                  x="148"
                  y="16"
                  width="158"
                  height="272"
                  rx="20"
                  fill="#49557e"
                  opacity=".32"
                  transform="translate(9 10)"
                />
                <rect x="148" y="16" width="158" height="272" rx="20" fill="#242b43" />
                <rect x="154" y="22" width="146" height="260" rx="16" fill="#f4f3eb" />
                <text
                  x="169"
                  y="62"
                  fill="#313951"
                  font-family="Georgia,serif"
                  font-size="23"
                  font-weight="bold"
                >
                  Field.
                </text>
                <rect x="168" y="75" width="118" height="87" rx="6" fill="#7b89b5" />
                <circle cx="226" cy="116" r="28" fill="#dce2c5" />
                <path d="M215 122q20-28 37-7-12 27-37 7Z" fill="#778869" />
                <rect x="168" y="178" width="54" height="49" rx="4" fill="#d6dfc2" />
                <rect x="230" y="178" width="56" height="49" rx="4" fill="#e6cfb2" />
                <path d="M169 241h47m15 0h48m-110 11h30m32 0h36" stroke="#65718e" stroke-width="3" />
              </g>
              <g transform="rotate(12 376 191)">
                <rect x="331" y="139" width="90" height="113" rx="11" fill="#eee8d9" />
                <circle cx="376" cy="179" r="22" fill="#8394bd" />
                <path d="M347 217h58m-48 8h38" stroke="#596789" stroke-width="3" />
              </g></svg
            ><div><h3>필드 인터페이스</h3><p class="muted">웹 UI·UX · 일반 추천 예시</p></div
            ><button class="btn" data-match>프로필 보기 ↗</button></div
          ><p id="match-status" class="status" role="status"></p></div></section></main
    ><footer class="footer"
      ><div class="wrap"
        ><img src="assets/itdi-wordmark.png" alt="잇디"><span
          >디자인 검토용 시안 · 실제 계정, 결제 및 광고 집행 미연동</span
        ></div
      ></footer
    >
    <dialog id="modal" aria-labelledby="modal-title"
      ><form method="dialog"
        ><h2 id="modal-title" style="margin: 0 0 7px; font-size: 21px">광고·구독 상세</h2
        ><p class="muted" id="modal-description"></p
        ><div class="form-grid block" id="modal-fields"
          ><div class="field"
            ><label for="art">홍보 대상</label
            ><select id="art"
              ><option>모닝폴드 카페 브랜딩</option
              ><option>선데이 마켓 그래픽</option></select
            ></div
          ><div class="field"
            ><label for="ad-region">지역</label
            ><select id="ad-region"
              ><option>전국</option
              ><option>대전</option
              ><option>서울</option></select
            ></div
          ><div class="field"><label for="ad-date">시작 희망일</label><input id="ad-date" type="date"></div
          ><div class="field"
            ><label for="ad-field">분야</label
            ><select id="ad-field"
              ><option>로고·브랜딩</option
              ><option>편집·인쇄</option
              ><option>웹 UI·UX</option></select
            ></div
          ></div
        ><p class="notice"
          >실제 판매 전 노출 범위, 보장 수량, 환급 조건 및 소재 심사 결과를 별도 안내하는 화면입니다.</p
        ><div class="modal-actions"
          ><button class="btn" value="cancel">닫기</button
          ><button class="btn primary" value="confirm">확인</button></div
        ></form
      ></dialog
    >`;
