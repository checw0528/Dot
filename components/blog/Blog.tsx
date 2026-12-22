'use client';
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { AppWindow, ArrowLeft, ArrowRight, Bot, Box, Briefcase, Camera, Check, CircleCheck, Code, Copy, Database, Eye, FileText, FlaskConical, GitCommitHorizontal, ImagePlus, LayoutGrid, Network, Palette, PenTool, SquarePen, Terminal, Triangle, Wind, X, Zap, type LucideIcon } from 'lucide-react';
// 화면 전용 스타일 (별도 CSS 파일 없음)
const CSS = `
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
`;

const INIT = {
  title: '복잡한 사용자 흐름을 단정하게 정리하는\n프로덕트 디자이너 김서연입니다:)',
  bio: '좋은 디자인은 보기 좋은 화면을 넘어, 사람의 문제를 해결하는 경험이라고 생각합니다.\n작은 불편함에서 문제를 발견하고, 사용자의 관점에서 해결 방법을 고민하는 일에\n매력을 느껴 프로덕트 디자인에 관심을 갖게 되었습니다.\n기획부터 설계, 디자인까지 다양한 과정을 경험하며 더 직관적이고 가치 있는 서비스를 만들어가는\n디자이너로 성장하고 있습니다.',
  name: '김서연', id: '@seoyeon_ux', major: '한국대학교 산업디자인학과 (4학년 재학)', job: '프로덕트 디자이너 (IT 서비스 기업)', email: 'seoyeon.ux@dotblog.kr',
};
const txt = (t: string) => (() => <em>{t}</em>) as unknown as LucideIcon;
const SKILLS: [string, [string, LucideIcon][]][] = [
  ['Frontend', [['React', Box], ['Next.js', Triangle], ['TypeScript', Code], ['JavaScript', txt('JS')], ['HTML', txt('HTML')], ['CSS', txt('CSS')], ['Tailwind CSS', Wind], ['styled-components', Palette], ['Ant Design', LayoutGrid]]],
  ['Backend · DB', [['REST API', Network], ['Supabase', Zap], ['PostgreSQL', Database]]],
  ['Test', [['Playwright', FlaskConical], ['Vitest', CircleCheck]]],
  ['Tools', [['Git', GitCommitHorizontal], ['GitHub', Terminal], ['Vite', Zap], ['Figma', PenTool], ['Figma Make', LayoutGrid], ['Claude Code', Bot]]],
];
const EDIT_SKILLS: [string, [string, LucideIcon][]][] = [...SKILLS, ['Tools', SKILLS[3][1]]];
const EDIT_LINKS = ['예: https://github.com/아이디', '예: https://linkedin.com/in/아이디', '예: https://instagram.com/아이디', '노션·이력서 URL을 입력하세요', '예: https://instagram.com/아이디'];
const CATS: Record<string, string> = { project: '프로젝트', activity: '대외활동', portfolio: '포트폴리오' };
const LINKS: [string, LucideIcon][] = [['GitHub', Code], ['LinkedIn', Briefcase], ['Instagram', Camera], ['이력서 노션', FileText]];
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Blog() {
  const [view, setView] = useState('home');
  const [data, setData] = useState(INIT);
  const [stars, setStars] = useState<string[]>([]);
  const [gone, setGone] = useState<string[]>([]);
  const [visitor, setVisitor] = useState(false);
  const [preview, setPreview] = useState(false);
  const [toast, setToast] = useState('');
  const [turn, setTurn] = useState(0);
  const [rows, setRows] = useState([1, 2, 3]);
  const [bio, setBio] = useState(0);
  const [skill, setSkill] = useState(0);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const hold = useRef(false);
  const drag = useRef<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const lastWheel = useRef(0);
  useEffect(() => {
    // 피그마 프레임(1440px) 비율 그대로 화면 너비에 맞춤
    const fit = () => setZoom(Math.min(1, document.documentElement.clientWidth / 1440));
    fit();
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  const owner = !visitor && !preview;

  // 마우스 휠로 캐러셀 돌리기 (한 번 굴릴 때 한 칸)
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastWheel.current < 350) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 4) return;
      lastWheel.current = now;
      setTurn((t) => t + (delta > 0 ? 1 : -1));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [view]);

  useEffect(() => {
    setVisitor(new URLSearchParams(location.search).has('visitor'));
    try {
      setData({ ...INIT, ...JSON.parse(localStorage.getItem('dot') || '{}') });
      setStars(JSON.parse(localStorage.getItem('stars') || '[]'));
      setGone(JSON.parse(localStorage.getItem('gone') || '[]'));
    } catch {}
    const onHash = () => { setView(location.hash.slice(1) || 'home'); setPage(1); scrollTo(0, 0); };
    onHash();
    addEventListener('hashchange', onHash);
    const timer = setInterval(() => { if (!hold.current) setTurn((t) => t + 1); }, 2500);
    return () => { removeEventListener('hashchange', onHash); clearInterval(timer); };
  }, []);

  const store = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const copy = async (email: string) => {
    await navigator.clipboard?.writeText(email);
    setToast(`✓ 이메일 주소(${email})가 복사되었어요.`);
    setTimeout(() => setToast(''), 2500);
  };
  const list = (c: string) => Array.from({ length: 9 }, (_, n) => ({ k: c + n, secret: n === 0 })).filter((w) => !gone.includes(w.k) && (owner || !w.secret));

  const back = (href: string, label: string) => <a className="dtb-back" href={href}><ArrowLeft style={{ display: 'inline' }} /> {label}</a>;
  const nav = <nav>{[['intro', '소개'], ['profile', '프로필'], ['projects', '프로젝트'], ['contact', '연락하기']].map(([id, t]) => <a key={id} onClick={() => go(id)} style={{ cursor: 'pointer' }}>{t}</a>)}</nav>;

  const home = () => {
    const keys = stars.filter((k) => !gone.includes(k) && (owner || !k.endsWith('0')));
    const n = Math.max(5, keys.length);
    return (
      <div className="dtb-wrap">
        <div className="dtb-sub">{back('/', '메인페이지')}{nav}</div>
        {owner && <div className="dtb-right"><a className="dtb-purple" href="#edit" style={{ display: 'flex', gap: 6 }}><SquarePen /> 수정</a></div>}
        <section className="dtb-hero" id="intro"><h1>{data.title}</h1><p>{data.bio}</p></section>
        <h2 className="dtb-big" id="profile">ABOUT ME</h2>
        <div className="dtb-card dtb-profile">
          <img src="/blog/profile.png" alt={data.name} />
          <div className="dtb-info">
            <h2>{data.name} <small>{data.id}</small></h2>
            <div className="dtb-two"><div><h3>학력 · 학과</h3><small>{data.major}</small></div><div><h3>희망 직무 · 지망</h3><small>{data.job}</small></div></div>
            <h3>주요 이력</h3>
            <div className="dtb-hist"><small>2026.03</small>캠퍼스 중고거래 앱 UX 리뉴얼 프로젝트 리드<br /><small>2025.11</small>2조 닷 디자인 시스템 토큰 및 컴포넌트 설계<br /><small>2025.06</small>대학생 연합 IT 동아리 디자이너 수료</div>
            <div className="dtb-chips">{LINKS.map(([t, I]) => <a key={t}><I />{t}</a>)}</div>
          </div>
        </div>
        <div className="dtb-card"><h2>SKILLS</h2>{SKILLS.map(([g, items]) => <div className="dtb-skill" key={g}>{g}<div>{items.map(([t, I]) => <span key={t} title={t}><I />{t}</span>)}</div></div>)}</div>
        <div className="dtb-ph" id="projects"><h2 className="dtb-big">PROJECTS</h2><a className="dtb-line" href="#gallery">포트폴리오 전체 보러가기 <ArrowRight style={{ display: 'inline' }} /></a></div>
        <div
          className="dtb-carousel"
          ref={carouselRef}
          onPointerEnter={() => { hold.current = true; }}
          onPointerLeave={() => { hold.current = false; drag.current = null; }}
          onPointerDown={(e: PointerEvent<HTMLDivElement>) => { drag.current = e.clientX; }}
          onPointerUp={(e: PointerEvent<HTMLDivElement>) => {
            if (drag.current === null) return;
            const dx = e.clientX - drag.current;
            drag.current = null;
            if (Math.abs(dx) > 40) setTurn((t) => t + (dx < 0 ? 1 : -1));
          }}
        >
          {Array.from({ length: n }, (_, i) => {
            let d = (((i - turn) % n) + n) % n;
            if (d > n / 2) d -= n;
            const a = Math.abs(d);
            const k = keys[i];
            const x = a === 0 ? 0 : a === 1 ? 241 : a === 2 ? 393 : 520;
            return (
              <div key={i} className={`dtb-slide dtb-s${Math.min(a, 2)}`} style={{ transform: `translate(calc(-50% + ${Math.sign(d) * x}px), -50%)`, opacity: a > 2 ? 0 : 1, pointerEvents: a > 2 ? 'none' : 'auto' }}>
                {k ? <>{CATS[k.slice(0, -1)]}<br />제목입니다</> : a === 0 ? <AppWindow /> : <><i /><i /></>}
              </div>
            );
          })}
        </div>
        <div className="dtb-contact" id="contact">
          {toast && <div className="dtb-toast">{toast}</div>}
          <div><h2>Contact</h2><p>협업 제안이나, 포트폴리오 관련 문의가 있으시다면 편하게 연락해 주세요.</p></div>
          <span>{data.email}</span><button className="dtb-line" onClick={() => copy(data.email)}><Copy /> 이메일 복사하기</button>
        </div>
      </div>
    );
  };

  const card = ({ k, secret }: { k: string; secret: boolean }) => (
    <article className="dtb-work" tabIndex={0} key={k}>
      {owner && view !== 'gallery' && secret && <span className="dtb-priv">비공개</span>}
      <div className="dtb-hov"><b>제목입니다</b><p><b>설명입니다</b></p></div>
      {owner && (
        <div className="dtb-acts">
          <span className="dtb-hov dtb-acts" style={{ position: 'static' }}>
            <button>수정</button>
            <button className="dtb-del" onClick={() => { if (confirm('삭제할까요?')) { const next = [...gone, k]; setGone(next); store('gone', next); } }}>삭제</button>
          </span>
          {view !== 'gallery' && <button aria-label="별" className={`dtb-star ${stars.includes(k) ? 'dtb-on' : ''}`} onClick={() => { const next = stars.includes(k) ? stars.filter((s) => s !== k) : [...stars, k]; setStars(next); store('stars', next); }}>★</button>}
        </div>
      )}
    </article>
  );

  const works = () => {
    const all = view === 'gallery';
    const total = all ? Object.keys(CATS).reduce((a, c) => a + Math.min(3, list(c).length), 0) : list(view).length;
    return (
      <>
        {preview && <div className="dtb-banner"><button className="dtb-purple" onClick={() => setPreview(false)}><ArrowLeft /> 내화면으로 돌아가기</button>방문자 시점으로 보고 있어요</div>}
        <div className="dtb-wrap dtb-wide">
          <div className="dtb-sub">{back('#home', '블로그 홈')}<b>{data.name}</b><small>{data.id}</small></div>
          <div className="dtb-title">
            <h1>{all ? '포트폴리오 갤러리' : CATS[view]}</h1>
            {owner && <div className="dtb-right"><button className="dtb-purple" onClick={() => setPreview(true)}><Eye /> 방문자 시점으로 보기</button><button className="dtb-navy"><SquarePen /> 포트폴리오 작성</button></div>}
          </div>
          <p className="dtb-count">총 {total}개 작품</p>
          {all ? Object.entries(CATS).map(([c, t]) => (
            <div key={c}><div className="dtb-head"><h2>{t}</h2><a href={`#${c}`}>전체 보러가기 →</a></div><div className="dtb-grid">{list(c).slice(0, 3).map(card)}</div></div>
          )) : (
            <>
              <br /><br /><div className="dtb-grid">{list(view).map(card)}</div>
              <div className="dtb-pages">
                <button onClick={() => setPage(Math.max(1, page - 1))}>‹ Previous</button>
                {[1, 2, 3, 4].map((p) => <button key={p} className={p === page ? 'dtb-cur' : ''} onClick={() => setPage(p)}>{p}</button>)}
                <button onClick={() => setPage(Math.min(4, page + 1))}>Next ›</button>
              </div>
            </>
          )}
        </div>
      </>
    );
  };

  const input = (name: keyof typeof INIT, label: string, placeholder: string, cls = '') => <label>{label}<input name={name} className={cls} placeholder={placeholder} /></label>;
  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (bio > 1000 || skill > 30) return;
    const next = { ...data };
    new FormData(e.currentTarget).forEach((v, key) => { if (key in next && String(v).trim()) next[key as keyof typeof INIT] = String(v); });
    setData(next); store('dot', next); setBio(0); setSkill(0); location.hash = 'home';
  };

  const edit = () => (
    <form className="dtb-wrap" style={{ maxWidth: 1136 }} onSubmit={save} onKeyDown={(e) => { if (e.key === 'Enter' && e.target instanceof HTMLInputElement) e.preventDefault(); }}>
      <div className="dtb-sub">{back('#home', '블로그 홈')}{nav}</div>
      <div className="dtb-right"><span className="dtb-tag">수정 모드</span><button className="dtb-purple"><Check /> 수정완료</button></div><br />
      <div className="dtb-box" id="intro">
        {input('title', '한 줄 소개 제목', '방문자에게 가장 먼저 보여줄 한 줄 소개를 적어주세요 (예: 복잡한 사용자 흐름을 단정하게 정리하는 프로덕트 디자이너입니다.)', 'dtb-lg')}
        <label>자기소개 <span style={{ float: 'right', fontWeight: 400 }}>{bio.toLocaleString()} / 1,000자</span>
          <textarea name="bio" className={bio > 1000 ? 'dtb-bad' : ''} onChange={(e) => setBio(e.target.value.length)} placeholder={'문제 해결 방식, 관심 있는 디자인/개발 분야, 실전 프로젝트에서 얻은 인사이트 등 나를 소개하는 글을 최대 1,000자까지 자유롭게\n작성해 주세요.'} />
        </label>
        {bio > 1000 && <div className="dtb-err">ⓘ 자기소개는 최대 1,000자까지 입력할 수 있어요.</div>}
      </div>
      <div className="dtb-head" id="profile"><h3>프로필 네임카드</h3><small>네임카드 · 주요 이력(최대 10개) · 링크</small></div>
      <div className="dtb-box dtb-edit">
        <label className="dtb-upload"><ImagePlus /><b>프로필 이미지 업로드</b>본인을 나타내는 사진이나 아바타를 등<br />록해 주세요<input type="file" accept="image/*" hidden /></label>
        <div style={{ flex: 1 }}>
          <div className="dtb-two">
            {input('name', '이름', '이름 또는 닉네임을 적어주세요 (예: 김서연)', 'dtb-lg')}
            {input('id', '아이디', '@아이디를 적어주세요 (예: @seoyeon_ux)')}
            {input('major', '전공 · 학과', '학교, 전공 및 학년/소속을 적어주세요')}
            {input('job', '희망 직무 · 목표', '목표 직무나 희망 분야를 적어주세요')}
          </div>
          <div className="dtb-head" style={{ margin: '28px 0 8px' }}><b>주요 이력 {rows.length} / 10개</b><button type="button" className="dtb-add" disabled={rows.length >= 10} onClick={() => setRows([...rows, Date.now()])}>+ 이력 추가 (최대 10개)</button></div>
          {rows.map((id) => <div className="dtb-row" key={id}><input placeholder="YYYY.MM" /><input placeholder="주요 활동·프로젝트명 및 역할을 적어주세요 (예: 2조 닷 디자인 시스템 구축)" /><button type="button" aria-label="삭제" onClick={() => setRows(rows.filter((r) => r !== id))}><X /></button></div>)}
          <span className="dtb-lab">연결된 링크</span>
          <div className="dtb-two">{EDIT_LINKS.map((p, i) => <div className="dtb-row" key={`${i}-${p}`}><input placeholder="링크명" /><input placeholder={p} /></div>)}</div>
        </div>
      </div>
      <div className="dtb-box" onChange={(e) => setSkill(Array.from(e.currentTarget.querySelectorAll<HTMLInputElement>('[data-skill]')).flatMap((x) => x.value.split(',')).filter((x) => x.trim()).length)}>
        <h2>SKILLS</h2>
        <div className="dtb-head"><span>스킬은 모두 합쳐 30개까지 입력할 수 있어요</span><span>아래 예시를 참고해 보유한 스킬을 쉼표(,)로 구분해 직접 입력해 주세요</span></div>
        {EDIT_SKILLS.map(([g, items], i) => (
          <div className="dtb-sk" key={`${i}-${g}`}><input placeholder="스킬 그룹을 입력해 주세요" /><div><input data-skill className={skill > 30 ? 'dtb-bad' : ''} placeholder={`보유한 ${g} 스킬을 쉼표(,)로 구분해 직접 입력해 주세요`} /><p>예시: {items.map(([t]) => t).join(', ')}</p>{i === 0 && skill > 30 && <div className="dtb-err">ⓘ 스킬은 모든 그룹을 합쳐 최대 30개까지 입력할 수 있어요.</div>}</div></div>
        ))}
      </div>
      <div className="dtb-box" id="contact">
        <div className="dtb-head"><h3>Contact</h3><small>연락하기 안내 · 이메일 수정</small></div>
        <div className="dtb-row"><input name="email" style={{ flex: 1, width: 'auto' }} placeholder="이메일 복사하기 버튼에 연결할 이메일 주소를 입력하세요 (예: seoyeon.ux@dot.kr)" /><button type="button" className="dtb-line" onClick={(e) => copy(e.currentTarget.form?.email.value || data.email)}><Copy /> 이메일 복사하기</button></div>
      </div>
    </form>
  );

  return (
    <div className="dtb-dot" style={{ zoom, maxWidth: 1440, margin: '0 auto' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {view === 'edit' && !visitor ? edit() : view === 'gallery' || CATS[view] ? works() : home()}
    </div>
  );
}
