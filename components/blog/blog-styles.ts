// 블로그 화면 전용 스타일
export const BLOG_CSS = `
.dtb-dot {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

/* 데스크톱·태블릿은 피그마 프레임(1440px) 비율로 맞춥니다. 모바일은 글자가 작아지지 않게 그대로 둡니다.
   JS로 재면 첫 화면이 크게 보였다가 줄어들어 CSS로 계산합니다. tan(atan2(a, b))는 a / b를 단위 없는 수로 만듭니다. */
@media (min-width: 851px) {
  .dtb-dot {
    --dtb-zoom: min(1, tan(atan2(100vw, 1440px)));
    zoom: var(--dtb-zoom);
  }
}

.dtb-dot .dtb-wrap {
  max-width: 1204px;
  margin: auto;
  padding: 0 20px;
}

.dtb-dot .dtb-wide {
  max-width: 1272px;
}

.dtb-dot .dtb-sub {
  border-bottom: 1px solid var(--border-default);
  align-items: center;
  gap: 12px;
  margin-top: 49px;
  padding-bottom: 12px;
  display: flex;
}

.dtb-dot .dtb-wide .dtb-sub {
  margin-top: 34px;
  padding-bottom: 19px;
}

.dtb-dot .dtb-sub nav {
  gap: 24px;
  margin-left: auto;
  font-size: 14px;
  font-weight: 700;
  display: flex;
}

.dtb-dot .dtb-sub nav a:not(:first-child) {
  color: var(--text-sub);
}

.dtb-dot .dtb-back, .dtb-dot .dtb-line {
  color: var(--text-default);
  background: #fff;
  border: 1px solid #c4c1b8;
  border-radius: 6px;
  padding: 5px 13px;
  font-size: 14px;
  font-weight: 500;
}

.dtb-dot .dtb-purple {
  background: var(--point-purple);
  color: #fff;
  border: 0;
  border-radius: 6px;
  padding: 9px 18px;
  font-size: 14px;
}

.dtb-dot .dtb-navy {
  background: var(--raw-navy-line);
  color: #fff;
  border: 0;
  border-radius: 8px;
  padding: 11px 20px;
}

.dtb-dot .dtb-right {
  justify-content: flex-end;
  gap: 10px;
  margin-top: 4px;
  display: flex;
}

.dtb-dot .dtb-hero {
  text-align: center;
  min-height: 790px;
}

.dtb-dot .dtb-hero h1 {
  white-space: pre-line;
  margin-top: 70px;
  font-size: 48px;
  font-weight: 500;
  line-height: 80px;
}

.dtb-dot .dtb-hero p {
  white-space: pre-line;
  color: var(--text-sub);
  margin-top: 80px;
  font-size: 18px;
  line-height: 37px;
}

.dtb-dot .dtb-hero p:first-line {
  color: var(--text-default);
  font-weight: 700;
}

.dtb-dot .dtb-big {
  margin: 0 -6px 18px;
  font-size: 48px;
}

.dtb-dot .dtb-card {
  border: 1px solid var(--border-default);
  border-radius: 12px;
  margin: 0 0 74px;
  padding: 32px;
  box-shadow: 0 4px 12px #0000000a;
}

.dtb-dot .dtb-profile {
  border-radius: 6px;
  gap: 32px;
  display: flex;
}

.dtb-dot .dtb-profile > img {
  object-fit: cover;
  border-radius: 8px;
  width: 292px;
  height: 365px;
}

.dtb-dot .dtb-info {
  flex: 1;
}

.dtb-dot .dtb-info small {
  color: var(--text-sub);
  font-size: 14px;
}

.dtb-dot .dtb-two {
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  display: grid;
}

.dtb-dot .dtb-profile .dtb-two {
  border-bottom: 1px solid #d8d4c4;
  margin-top: 30px;
  padding-bottom: 22px;
}

.dtb-dot .dtb-profile h3 {
  margin: 24px 0 8px;
}

.dtb-dot .dtb-hist {
  font-size: 14px;
  font-weight: 500;
  line-height: 30px;
}

.dtb-dot .dtb-hist small {
  margin-right: 10px;
  font-size: 12px;
}

.dtb-dot .dtb-chips {
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 40px;
  display: flex;
}

.dtb-dot .dtb-chips a {
  border: 1px solid var(--point-purple);
  color: var(--text-sub);
  border-radius: 99px;
  gap: 6px;
  padding: 4px 16px;
  font-size: 12px;
  display: flex;
}

.dtb-dot .dtb-chips svg {
  font-size: 16px;
}

.dtb-dot .dtb-skill {
  border-bottom: 1px dashed var(--border-default);
  grid-template-columns: 265px 1fr;
  padding: 22px 0;
  font-size: 18px;
  font-weight: 500;
  display: grid;
}

.dtb-dot .dtb-skill:last-child {
  border: 0;
}

.dtb-dot .dtb-skill div {
  flex-wrap: wrap;
  gap: 16px 24px;
  max-width: 480px;
  font-size: 14px;
  font-weight: 400;
  display: flex;
}

.dtb-dot .dtb-skill span {
  gap: 6px;
  display: flex;
}

.dtb-dot .dtb-skill svg {
  color: #4d6b12;
}

.dtb-dot .dtb-ph {
  border-bottom: 1px solid var(--border-default);
  justify-content: space-between;
  align-items: end;
  padding-bottom: 10px;
  display: flex;
}

.dtb-dot .dtb-carousel {
  justify-content: center;
  align-items: center;
  gap: 17px;
  height: 420px;
  display: flex;
  overflow: hidden;
}

.dtb-dot .dtb-slide {
  background: var(--bg-sub);
  border: 2px solid var(--border-default);
  text-align: center;
  border-radius: 10px;
  flex: none;
  place-content: center;
  width: 112px;
  height: 192px;
  font-size: 12px;
  display: grid;
  overflow: hidden;
}

.dtb-dot .dtb-s1 {
  width: 162px;
  height: 225px;
}

.dtb-dot .dtb-s0 {
  width: 288px;
  height: 320px;
}

.dtb-dot .dtb-contact {
  background: var(--bg-charcoal);
  color: #fff;
  border-radius: 8px;
  align-items: center;
  gap: 10px;
  margin: 90px 18px 130px;
  padding: 33px;
  display: flex;
}

.dtb-dot .dtb-contact div {
  margin-right: auto;
}

.dtb-dot .dtb-contact p {
  font-size: 14px;
}

.dtb-dot .dtb-contact span {
  background: var(--point-purple);
  border-radius: 6px;
  width: 285px;
  padding: 9px 10px;
  font: 12px monospace;
}

.dtb-dot .dtb-toast {
  color: #fff;
  white-space: nowrap;
  background: #0f172a;
  border-radius: 99px;
  padding: 8px 22px;
  font-size: 13px;
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
}

.dtb-dot .dtb-banner {
  background: var(--bg-charcoal);
  color: #fff;
  justify-content: center;
  align-items: center;
  gap: 100px;
  height: 58px;
  font-weight: 700;
  display: flex;
}

.dtb-dot .dtb-title {
  justify-content: space-between;
  align-items: start;
  margin-top: 16px;
  display: flex;
}

.dtb-dot .dtb-title h1 {
  font-size: 48px;
}

.dtb-dot .dtb-count {
  text-align: right;
  color: var(--text-muted);
  margin: 35px 0 0;
  font-size: 13px;
}

.dtb-dot .dtb-head {
  justify-content: space-between;
  margin: 0 0 20px;
  display: flex;
}

.dtb-dot .dtb-head a {
  color: var(--text-muted);
  font-size: 13px;
}

.dtb-dot .dtb-grid {
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  margin-bottom: 60px;
  display: grid;
}

.dtb-dot .dtb-work {
  aspect-ratio: 1;
  background: var(--bg-sub);
  border: 1px solid var(--border-default);
  padding: 40px 32px;
  position: relative;
}

.dtb-dot .dtb-work .dtb-hov {
  opacity: 0;
}

.dtb-dot .dtb-work:hover .dtb-hov, .dtb-dot .dtb-work:focus-within .dtb-hov {
  opacity: 1;
}

.dtb-dot .dtb-work p {
  margin-top: 22px;
  font-size: 14px;
}

.dtb-dot .dtb-priv {
  font-size: 14px;
  position: absolute;
  top: 24px;
  right: 22px;
}

.dtb-dot .dtb-acts {
  align-items: center;
  gap: 10px;
  display: flex;
  position: absolute;
  bottom: 22px;
  right: 26px;
}

.dtb-dot .dtb-acts button {
  background: none;
  border: 0;
  padding: 0;
  font-size: 14px;
}

.dtb-dot .dtb-acts .dtb-del {
  color: var(--point-error);
}

.dtb-dot .dtb-acts .dtb-star {
  color: #000;
  background: #fff;
  border: 1px solid #c4c1b8;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-size: 18px;
}

.dtb-dot .dtb-acts .dtb-on {
  color: #f0cc16;
}

.dtb-dot .dtb-pages {
  justify-content: center;
  gap: 12px;
  margin: 60px 0 90px;
  display: flex;
}

.dtb-dot .dtb-pages button {
  color: var(--text-muted);
  background: none;
  border: 0;
}

.dtb-dot .dtb-pages .dtb-cur {
  color: #000;
  font-weight: 700;
}

.dtb-dot .dtb-box {
  border: 1px solid var(--text-muted);
  border-radius: 8px;
  margin-bottom: 32px;
  padding: 28px;
}

.dtb-dot .dtb-box label, .dtb-dot .dtb-lab {
  margin: 14px 0 4px;
  font-size: 14px;
  font-weight: 700;
  display: block;
}

.dtb-dot .dtb-box input, .dtb-dot .dtb-box textarea {
  box-sizing: border-box;
  background: var(--bg-sub);
  border: 1px solid var(--border-default);
  width: 100%;
  font: 14px var(--font-kr);
  border-radius: 6px;
  padding: 6px 10px;
}

.dtb-dot .dtb-box .dtb-lg {
  padding: 8px 18px;
  font-size: 20px;
  font-weight: 700;
}

.dtb-dot .dtb-box textarea {
  resize: none;
  height: 120px;
  padding: 12px 18px;
}

.dtb-dot .dtb-box .dtb-bad {
  border-color: var(--point-error);
}

.dtb-dot .dtb-err {
  color: var(--point-error);
  margin-top: 6px;
  font-size: 14px;
}

.dtb-dot .dtb-edit {
  gap: 28px;
  display: flex;
}

.dtb-dot .dtb-upload {
  background: var(--bg-sub);
  text-align: center;
  cursor: pointer;
  border: 1px dashed #aaa;
  border-radius: 6px;
  flex-direction: column;
  flex: none;
  justify-content: center;
  align-items: center;
  width: 332px;
  height: 415px;
  font-size: 14px;
  display: flex;
}

.dtb-dot .dtb-row {
  gap: 6px;
  margin: 6px 0;
  display: flex;
}

.dtb-dot .dtb-box .dtb-row input:first-child {
  flex: none;
  width: 96px;
}

.dtb-dot .dtb-row button {
  background: none;
  border: 0;
}

.dtb-dot .dtb-add {
  background: var(--bg-strong);
  color: #fff;
  border: 0;
  border-radius: 6px;
  padding: 6px 12px;
}

.dtb-dot .dtb-add:disabled {
  background: var(--bg-sub);
  color: #bbb;
}

.dtb-dot .dtb-sk {
  grid-template-columns: 260px 1fr;
  align-items: start;
  gap: 36px;
  margin: 18px 0;
  font-size: 14px;
  display: grid;
}

.dtb-dot .dtb-sk p {
  margin-top: 6px;
}

.dtb-dot .dtb-tag {
  border: 1px solid var(--text-muted);
  border-radius: 99px;
  align-self: center;
  padding: 3px 10px;
  font-size: 13px;
}

.dtb-dot {
  color: var(--text-default);
  font-family: var(--font-kr);
  background: #fff;
}

.dtb-dot svg {
  flex: none;
  width: 18px;
  height: 18px;
}

.dtb-dot h2 {
  font-size: 24px;
  font-weight: 700;
}

.dtb-dot h3 {
  font-size: 18px;
  font-weight: 700;
}

.dtb-dot b {
  font-weight: 700;
}

.dtb-dot .dtb-big {
  font-size: 48px;
}

.dtb-dot .dtb-hero h1 {
  font-weight: 500;
}

.dtb-dot .dtb-title h1 {
  font-weight: 700;
}

@media (max-width: 850px) {
  .dtb-dot .dtb-profile, .dtb-dot .dtb-edit {
    flex-direction: column;
  }

  .dtb-dot .dtb-grid, .dtb-dot .dtb-two, .dtb-dot .dtb-skill, .dtb-dot .dtb-sk {
    grid-template-columns: 1fr;
  }

  .dtb-dot .dtb-contact {
    flex-direction: column;
  }

  .dtb-dot .dtb-upload {
    width: 100%;
  }
}

.dtb-dot button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }
.dtb-dot .dtb-box .dtb-upload { display: flex; margin: 0; }

.dtb-dot .dtb-box .dtb-lg { font-size: 17px; padding: 8px 14px; }
.dtb-dot .dtb-contact { position: relative; }
.dtb-dot .dtb-contact .dtb-toast { position: absolute; top: -64px; bottom: auto; margin: 0; }
.dtb-dot .dtb-slide:not(.dtb-s0) { align-content: end; justify-content: stretch; gap: 6px; padding: 0 8px 8px; }
.dtb-dot .dtb-slide i { display: block; height: 7px; border-radius: 4px; background: #c4c8cf; width: 85%; }
.dtb-dot .dtb-slide i + i { width: 62%; }
.dtb-dot form .dtb-sub + .dtb-right { margin-right: -16px; }

/* 피그마 1440px 프레임 위치에 맞춤 */
.dtb-dot .dtb-wrap:not(.dtb-wide) .dtb-sub { margin-top: 0; height: 96px; box-sizing: border-box; padding: 44px 0 0; align-items: flex-start; }
.dtb-dot .dtb-wrap:has(.dtb-hero) { max-width: none; width: 1204px; padding: 0; margin: 0 0 0 123px; }
.dtb-dot .dtb-wrap:has(.dtb-hero) .dtb-sub { padding-top: 55px; }
.dtb-dot .dtb-wrap:has(.dtb-hero) .dtb-sub .dtb-back { margin-top: -5px; }
.dtb-dot .dtb-sub nav { padding-right: 8px; }
.dtb-dot .dtb-wrap:has(.dtb-hero) > .dtb-right { position: absolute; right: 113px; top: 101px; }
.dtb-dot { position: relative; }
.dtb-dot .dtb-hero { height: 891px; min-height: 0; box-sizing: border-box; padding-top: 107px; }
.dtb-dot .dtb-hero h1 { margin: 0; letter-spacing: -0.01em; }
.dtb-dot .dtb-hero p { margin-top: 101px; font-size: 18px; }
.dtb-dot h2.dtb-big { height: 56px; line-height: 56px; margin: 0 0 22px 45px; }
.dtb-dot .dtb-card { width: 1110px; box-sizing: border-box; margin: 0 0 76px 52px; }
.dtb-dot .dtb-profile { height: 432px; padding: 32px; }
.dtb-dot .dtb-profile .dtb-info h2 { font-size: 30px; }
.dtb-dot .dtb-profile .dtb-two { margin-top: 22px; }
.dtb-dot .dtb-chips { margin-top: 44px; }
.dtb-dot .dtb-card:not(.dtb-profile) { height: 543px; margin-bottom: 193px; border-radius: 16px; }
.dtb-dot .dtb-card:not(.dtb-profile) > h2 { font-size: 30px; line-height: 36px; color: #3f4436; margin-bottom: 14px; }
.dtb-dot .dtb-skill { padding: 20px 0; }
.dtb-dot .dtb-skill > div { max-width: 440px; row-gap: 17px; line-height: 21px; }
.dtb-dot .dtb-ph { width: 1114px; margin-left: 52px; height: 77px; box-sizing: border-box; align-items: flex-end; }
.dtb-dot .dtb-ph h2.dtb-big { margin: 0 0 12px; }
.dtb-dot .dtb-ph .dtb-line { width: 222px; height: 36px; box-sizing: border-box; font-size: 16px; }
.dtb-dot .dtb-carousel { height: 320px; margin: 35px 0 0 34px; gap: 16px; }
.dtb-dot .dtb-contact { width: 1074px; height: 136px; box-sizing: border-box; margin: 366px 0 136px 70px; padding: 0 30px 0 33px; }
.dtb-dot .dtb-contact h2 { font-size: 30px; line-height: 34px; }
.dtb-dot .dtb-contact span { width: 305px; box-sizing: border-box; height: 38px; }
.dtb-dot .dtb-contact button { width: 151px; height: 38px; }
.dtb-dot .dtb-contact .dtb-toast { top: -87px; left: calc(50% - 16px); }
/* 링크 칩: 카드 안쪽, 사진 아래끝에 맞춤 */
.dtb-dot .dtb-profile .dtb-info { display: flex; flex-direction: column; }
.dtb-dot .dtb-profile .dtb-chips { margin-top: auto; padding-top: 16px; }
/* 프로젝트 캐러셀: 드래그로 좌우 회전 */
.dtb-dot .dtb-carousel { position: relative; overflow: hidden; cursor: grab; touch-action: pan-y; user-select: none; }
.dtb-dot .dtb-carousel:active { cursor: grabbing; }
.dtb-dot .dtb-carousel .dtb-slide { position: absolute; left: 50%; top: 50%; transition: transform .45s ease, width .45s ease, height .45s ease, opacity .45s ease; }
.dtb-dot .dtb-skill span svg, .dtb-dot .dtb-skill span em { color: #4d6b12; }
.dtb-dot .dtb-skill span em { font: 700 7px/18px var(--font-kr); width: 18px; text-align: center; }
.dtb-dot .dtb-skill:nth-of-type(n) span:is([title="JavaScript"],[title="HTML"],[title="Git"],[title="Figma"],[title="Figma Make"],[title="Claude Code"]) :is(svg,em) { color: #a73a00; }
.dtb-dot .dtb-skill span:is([title="CSS"],[title="styled-components"],[title="Vite"]) :is(svg,em) { color: #6c2a6c; }
.dtb-dot .dtb-skill span:is([title="Next.js"],[title="REST API"],[title="Playwright"],[title="GitHub"]) svg { color: #363435; }
/* JS·HTML·CSS 작은 글씨: 브라우저 최소 글자 크기(보통 12px) 때문에 깨지므로 크게 만든 뒤 절반으로 줄임 */
.dtb-dot .dtb-skill div span em { display: block; flex: none; width: 36px; height: 36px; margin: -9px; font: 700 14px/36px var(--font-kr); letter-spacing: -0.02em; white-space: nowrap; text-align: center; transform: scale(.5); }
/* 실제 내용 길이에 맞춰 늘어나도록 고정 높이를 풉니다 */
.dtb-dot .dtb-hero { min-height: 480px; padding-bottom: 60px; overflow-wrap: anywhere; }
.dtb-dot .dtb-profile { height: auto; min-height: 432px; }
.dtb-dot .dtb-card:not(.dtb-profile) { height: auto; margin-bottom: 120px; }
.dtb-dot .dtb-profile .dtb-info { flex: 1; min-width: 0; }
.dtb-dot .dtb-contact { width: auto; height: auto; min-height: 136px; margin: 120px 0 136px; padding: 24px 30px; }
.dtb-dot .dtb-cover { position: relative; height: 200px; overflow: hidden; border-radius: 12px; margin-top: 20px; }
/* 배경 아이콘: 밝은 사진에서도 보이도록 아이콘이 있을 때만 오른쪽 아래 모서리를 어둡게 합니다 */
.dtb-dot .dtb-cover:has(svg)::after { content: ''; position: absolute; inset: 0; background: radial-gradient(210px 135px at 100% 100%, rgb(0 0 0 / .66), rgb(0 0 0 / .56) 30%, rgb(0 0 0 / .3) 58%, rgb(0 0 0 / .1) 80%, transparent); pointer-events: none; }
.dtb-dot .dtb-cover svg { position: absolute; right: 24px; bottom: 24px; z-index: 1; width: 24px; height: 24px; color: #fff; }
.dtb-dot .dtb-slide img, .dtb-dot .dtb-work > img { object-fit: cover; }
.dtb-dot .dtb-slide { color: inherit; }
.dtb-dot .dtb-slide b { position: absolute; inset: auto 0 0; padding: 10px; background: rgb(255 255 255 / .88); font-size: 14px; }
.dtb-dot .dtb-empty { padding: 60px 0; text-align: center; color: var(--text-muted); font-size: 14px; }
.dtb-dot .dtb-work { overflow: hidden; }
.dtb-dot .dtb-work > .dtb-noimg { position: absolute; inset: 0; width: 40px; height: 40px; margin: auto; color: var(--text-muted); }
.dtb-dot .dtb-work .dtb-link { position: absolute; inset: 0; }
.dtb-dot .dtb-work .dtb-shade { position: absolute; inset: 0; padding: 40px 32px; background: rgb(255 255 255 / .88); overflow-wrap: anywhere; pointer-events: none; }
.dtb-dot .dtb-stat { display: flex; align-items: center; gap: 4px; margin-top: 8px; font-size: 12px; }
.dtb-dot .dtb-stat svg { width: 14px; height: 14px; }
.dtb-dot .dtb-stat .dtb-liked { fill: var(--point-error); color: var(--point-error); }
.dtb-dot .dtb-priv { padding: 2px 8px; border-radius: 6px; background: #fff; }
.dtb-dot .dtb-acts a { font-size: 14px; }
.dtb-dot .dtb-slot { display: grid; place-items: center; aspect-ratio: 1; border: 1px dashed var(--border-default); color: var(--text-muted); font-size: 14px; }
.dtb-dot .dtb-tabs { display: flex; flex-wrap: wrap; gap: 20px; margin: 20px 0 32px; font-size: 14px; color: var(--text-muted); }
.dtb-dot .dtb-tabs a[aria-current="page"], .dtb-dot .dtb-pages a[aria-current="page"] { color: #000; font-weight: 700; }
.dtb-dot .dtb-pages a { color: var(--text-muted); }
.dtb-dot .dtb-upload { position: relative; overflow: hidden; }
.dtb-dot .dtb-upload img { object-fit: cover; }
/* 스크롤해도 공통 헤더(z-index 40) 아래에 방문자 안내 줄과 메뉴 줄이 차례로 붙습니다.
   화면 전체가 zoom으로 줄어들므로 헤더 높이는 zoom으로 나눠 맞춥니다. */
.dtb-dot { --dtb-top: calc(var(--dtb-header-height, 81px) / var(--dtb-zoom, 1)); --dtb-banner: 0px; --dtb-nav-gap: 40px; }
.dtb-dot:has(.dtb-banner) { --dtb-banner: 58px; }
.dtb-dot .dtb-banner { position: sticky; top: var(--dtb-top); z-index: 30; }
/* 메뉴 줄 위쪽 여백(--dtb-nav-gap)은 헤더 뒤로 숨깁니다 */
.dtb-dot .dtb-wrap:has(.dtb-hero) .dtb-sub { position: sticky; top: calc(var(--dtb-top) + var(--dtb-banner) - var(--dtb-nav-gap)); z-index: 20; background: #fff; }
/* 메뉴로 이동했을 때 제목이 고정된 줄에 가려지지 않게 합니다 (97px은 공통 scroll-padding-top) */
.dtb-dot :is(#intro, #profile, #projects, #contact) { scroll-margin-top: calc(var(--dtb-top) - 97px / var(--dtb-zoom, 1) + var(--dtb-banner) + 72px); }
/* 주인 화면은 버튼이 메뉴 줄 아래에 떠 있어서, 배경사진을 버튼 아래에서 시작합니다 */
.dtb-dot .dtb-right + .dtb-cover { margin-top: 60px; }
@media (max-width: 850px) {
  /* 피그마 프레임에 맞춘 고정 폭과 위치를 풉니다 */
  .dtb-dot .dtb-wrap:has(.dtb-hero) { width: auto; margin: 0; padding: 0 20px; }
  .dtb-dot .dtb-wrap:has(.dtb-hero) > .dtb-right { position: static; margin-top: 12px; }
  .dtb-dot .dtb-card, .dtb-dot .dtb-ph { width: 100%; margin-left: 0; margin-right: 0; }
  .dtb-dot h2.dtb-big { height: auto; margin-left: 0; font-size: 32px; line-height: 40px; }
  .dtb-dot .dtb-profile { height: auto; }
  .dtb-dot .dtb-cover { height: 120px; }
  .dtb-dot .dtb-hero { height: auto; min-height: 0; padding: 48px 0 56px; }
  .dtb-dot .dtb-hero h1 { font-size: 28px; line-height: 40px; word-break: keep-all; overflow-wrap: anywhere; }
  .dtb-dot form .dtb-sub + .dtb-right { margin-right: 0; }
  .dtb-dot .dtb-hero p { margin-top: 24px; font-size: 16px; line-height: 28px; overflow-wrap: anywhere; }
  .dtb-dot .dtb-sub, .dtb-dot .dtb-title, .dtb-dot .dtb-ph, .dtb-dot .dtb-head, .dtb-dot .dtb-banner { flex-wrap: wrap; gap: 12px; }
  .dtb-dot .dtb-wrap:not(.dtb-wide) .dtb-sub { height: auto; padding: 20px 0 12px; }
  .dtb-dot { --dtb-nav-gap: 10px; }
  .dtb-dot:has(.dtb-banner) { --dtb-banner: 48px; }
  .dtb-dot .dtb-banner { flex-wrap: nowrap; height: 48px; padding: 0 12px; font-size: 13px; }
  .dtb-dot .dtb-banner .dtb-purple { flex: none; padding: 6px 10px; font-size: 13px; }
  .dtb-dot .dtb-right + .dtb-cover { margin-top: 16px; }
  .dtb-dot .dtb-sub nav { gap: 14px; }
  .dtb-dot .dtb-profile { padding: 20px; }
  .dtb-dot .dtb-profile > img { width: 100%; height: auto; }
  .dtb-dot .dtb-card:not(.dtb-profile) { margin-bottom: 60px; }
  .dtb-dot .dtb-skill, .dtb-dot .dtb-sk { gap: 12px; }
  .dtb-dot .dtb-carousel { margin-left: 0; }
  .dtb-dot .dtb-contact { align-items: stretch; margin: 60px 0; padding: 24px 20px; }
  .dtb-dot .dtb-contact div { margin-right: 0; }
  .dtb-dot .dtb-contact span, .dtb-dot .dtb-contact button { width: 100%; overflow-wrap: anywhere; height: auto; min-height: 38px; }
}
/* 터치 화면에는 마우스 올리기가 없어 제목과 버튼을 항상 보여줍니다 */
@media (hover: none) {
  .dtb-dot .dtb-work .dtb-hov { opacity: 1; }
  .dtb-dot .dtb-work .dtb-shade { inset: auto 0 0; padding: 12px 12px 56px; }
  .dtb-dot .dtb-work .dtb-shade p { display: none; }
}
`;
