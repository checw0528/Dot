# dot-web 코딩 컨벤션

Dec 21, 2026 · @채원

## 이 문서 사용법

이 문서는 Dot(포트폴리오 블로그) 프로젝트의 코드 작성 규칙입니다. 프로젝트 소개, 실행 방법, 담당자는 README를 보고, '코드를 어떻게 쓰는가'는 이 문서를 따릅니다. 문서에 없는 상황은 팀 채널에서 정한 뒤 이 문서에 추가합니다.

규칙에는 두 단계가 있습니다.

- **필수**: 지키지 않으면 PR이 머지되지 않습니다.
- **권장**: 가능하면 지키고, 어길 때는 PR에 이유를 적습니다. 표시가 없으면 필수입니다.

### 가장 중요한 8가지

1. 포맷(띄어쓰기, 따옴표, 줄바꿈)은 사람이 고민하지 않습니다. 저장하면 Prettier가 자동으로 맞춥니다.
2. 내 코드는 `components/담당기능/`(예: `components/post/`) 안에 두고, 다른 담당자 폴더와 공통 파일은 수정 전에 먼저 알립니다.
3. 컴포넌트 파일과 이름은 `PascalCase`, 나머지 파일·폴더는 `kebab-case`, 변수·함수는 `camelCase`입니다.
4. `any` 타입은 쓰지 않습니다.
5. 컴포넌트는 기본이 서버 컴포넌트입니다. 클릭·입력 같은 상호작용이 필요할 때만 `'use client'`를 붙입니다.
6. 사용자가 보낸 데이터는 서버에서 반드시 zod로 검증합니다.
7. Supabase 클라이언트는 `lib/supabase/`에 있는 함수로만 만듭니다.
8. 커밋 메시지는 `feat: 게시글 작성 기능 추가`처럼 `유형: 작업 내용` 형식으로 씁니다.

## 1. 도구 설정 (처음 한 번)

포맷과 기본 실수는 도구가 잡게 하고, 사람은 로직에만 집중합니다. 아래 파일들을 저장소 루트에 두고 모두 같은 설정을 씁니다.

### Prettier: `.prettierrc`

```json
{
  "semi": true,
  "singleQuote": true,
  "jsxSingleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./app/globals.css",
  "tailwindFunctions": ["cn", "clsx"]
}
```

- 세미콜론 사용, 문자열은 작은따옴표, JSX 속성은 큰따옴표, 들여쓰기 2칸, 한 줄 최대 100자입니다.
- `prettier-plugin-tailwindcss`가 Tailwind 클래스 순서를 자동 정렬합니다. Tailwind 4에서는 `tailwindStylesheet`에 CSS 파일 경로를 꼭 적어야 합니다.

### ESLint: `eslint.config.mjs`

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
    },
  },
  globalIgnores(['.next/**', 'node_modules/**', 'types/database.types.ts']),
]);
```

### `package.json` 스크립트 추가

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint .",
  "lint:fix": "eslint . --fix",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "typecheck": "tsc --noEmit"
}
```

PR을 올리기 전에 `npm run lint`, `npm run typecheck`, `npm run format:check`가 모두 통과해야 합니다.

### VS Code: `.vscode/settings.json` (저장소에 커밋)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "typescript.tsdk": "node_modules/typescript/lib",
  "files.eol": "\n"
}
```

필수 확장: **Prettier**, **ESLint**, **Tailwind CSS IntelliSense**. `.vscode/extensions.json`에 적어 두면 VS Code가 설치를 권해 줍니다.

### `tsconfig.json` 핵심 옵션

- `"strict": true`는 끄지 않습니다.
- 경로 별칭은 `"paths": { "@/*": ["./*"] }` 하나만 씁니다.

### Node.js 버전 통일: `.nvmrc`

README대로 모든 팀원이 같은 Node.js 버전을 씁니다. 루트에 `.nvmrc` 파일을 만들어 버전을 적고(예: `24`), 각자 `nvm use`로 맞춥니다. 나중에 GitHub Actions도 이 파일을 읽어 같은 버전으로 실행합니다.

- `package-lock.json`은 항상 커밋하고, 패키지는 `npm`으로만 설치합니다 (yarn, pnpm 섞어 쓰지 않기).
- 다른 사람의 커밋을 받은 뒤 `package.json`이 바뀌었으면 `npm install`을 다시 실행합니다.

## 2. 폴더 구조와 담당 영역

README의 구조를 따릅니다. `src/` 폴더 없이 프로젝트 최상위에 코드를 두고, `components/`는 사람 이름이 아니라 **기능 이름**으로 나눕니다. 누가 어느 폴더를 맡는지는 `.github/CODEOWNERS`에 적습니다.

```text
Dot/ (레포 루트)
├─ app/                           # 라우팅 (주소는 기능명세 77번 기준, 아래 '라우트 목록' 표)
│  ├─ layout.tsx                  # [공통] Header(내비게이션) 포함
│  ├─ globals.css                 # [공통] 색상·폰트 등 CSS 변수
│  ├─ not-found.tsx               # [공통] 404 (없는 주소·탈퇴한 사용자 블로그)
│  ├─ error.tsx                   # [공통] 500 서버 오류
│  ├─ page.tsx                    # / → /feed로 리다이렉트
│  ├─ feed/                       # 메인 피드 (탐색·검색·정렬·필터) - 김이안
│  ├─ category/[slug]/            # 카테고리별 목록 - 김이안
│  ├─ posts/                      # 게시글 (포트폴리오/프로젝트/대외활동 통합) - 김한샘
│  │  ├─ new/                     # 글쓰기 (임시저장 포함)
│  │  └─ [postId]/                # 게시글 상세
│  │     └─ edit/                 # 게시글 수정
│  ├─ users/[nickname]/           # 개인 블로그 - 김한샘
│  │  └─ portfolio/               # 포트폴리오 갤러리 (작업 유형은 ?type=)
│  ├─ (auth)/
│  │  ├─ login/                   # 로그인 - 원채원
│  │  ├─ signup/                  # 회원가입 - 원채원
│  │  ├─ forgot-password/         # 비밀번호 찾기 - 원채원
│  │  └─ reset-password/          # 새 비밀번호 설정 - 원채원
│  ├─ auth/callback/route.ts      # 비밀번호 재설정 메일 링크 처리 - 원채원
│  ├─ terms/                      # 이용약관 - 원채원
│  ├─ privacy/                    # 개인정보처리방침 - 원채원
│  ├─ account/suspended/          # 이용 정지 안내 - 원채원
│  ├─ mypage/                     # 마이페이지 홈 - 원채원
│  │  ├─ profile/                 # 프로필 설정·닉네임 변경·프로필 꾸미기 - 원채원
│  │  ├─ activity/                # 내 활동 내역 (?tab=posts|likes|comments) - 원채원
│  │  ├─ password/                # 비밀번호 변경 - 원채원
│  │  ├─ withdraw/                # 회원탈퇴 - 원채원
│  │  ├─ growth/                  # 성장 기록 (Before & After·활동 타임라인) - 김이안
│  │  └─ schedule/                # 취업 준비 일정 캘린더 - 원채원
│  ├─ admin/                      # 관리자 대시보드 - 원채원
│  │  ├─ search/                  # 관리자 통합 검색
│  │  ├─ users/                   # 회원 목록
│  │  │  └─ [userId]/             # 회원 상세 (성장 기록·일정 열람·수정)
│  │  ├─ posts/                   # 게시글 관리
│  │  ├─ comments/                # 댓글 관리
│  │  └─ categories/              # 카테고리·작업 유형·사용 도구 관리
│  └─ api/                        # [공통] 서버 전용 Route Handler - 채찬욱
│     ├─ images/[imageId]/route.ts # 게시글 이미지 표시 (권한 확인 후 signed URL)
│     ├─ post-images/             # 비공개 버킷 업로드·삭제
│     └─ account/withdraw/route.ts # 회원 탈퇴 (RPC + Storage 정리 + auth.users 삭제)
├─ components/                    # 기능 이름으로 나눔 (담당자는 CODEOWNERS)
│  ├─ common/                     # [공통] Header, Button, Input, Modal, PostCard, Forbidden(403), editor/
│  ├─ auth/                       # 원채원
│  ├─ mypage/                     # 원채원
│  ├─ admin/                      # 원채원
│  ├─ main/                       # 김이안
│  ├─ category/                   # 김이안
│  ├─ growth/                     # 김이안
│  ├─ schedule/                   # 원채원
│  ├─ blog/                       # 김한샘
│  ├─ post/                       # 김한샘 (에디터 폼·대표 고정·도구·태그 등)
│  ├─ comment/                    # 김한샘
│  ├─ like/                       # 김한샘 (LikeButton 등 공용 import 허용)
│  └─ notification/               # 알림 (헤더 알림 창·배지) - 채찬욱
├─ styles/                        # [공통] 추가 공통 스타일 (예: editor.css)
├─ lib/                           # [공통] 담당: 채찬욱
│  ├─ supabase/
│  │  ├─ client.ts                # 브라우저용 클라이언트 (anon/publishable 키)
│  │  ├─ server.ts                # 서버 컴포넌트·Action용 클라이언트 (쿠키 세션)
│  │  └─ admin.ts                 # 서버 전용 Admin 클라이언트 (service_role 키, 클라이언트 import 금지)
│  ├─ routes.ts                   # 모든 주소를 모아 둔 파일 (nickname 인코딩 규칙 포함)
│  ├─ utils.ts                    # cn() 등 작은 유틸
│  ├─ date.ts                     # 날짜 표시·KST 포맷 함수
│  └─ constants.ts                # 공용 상수 (배너 아이콘, 일정 4종 등)
├─ types/                         # [공통] 담당: 채찬욱
│  └─ database.types.ts           # Supabase CLI 자동 생성 (직접 수정 금지)
├─ public/                        # [공통] 이미지, 아이콘 등 정적 파일
├─ .github/CODEOWNERS             # [공통] 폴더별 담당자
├─ .env.example                   # [공통] 환경 변수 키 템플릿 (실제 키 제외)
├─ proxy.ts                       # [공통] 세션 쿠키 갱신·보호 경로·이용 정지 리다이렉트 (채찬욱 구현 / 원채원 경로 합의)
├─ next.config.ts                 # [공통] Supabase 이미지 도메인·캐시 설정
├─ tsconfig.json                  # [공통] "@/*": ["./*"]
└─ package.json
```

### 기능 폴더 안은 이렇게 채웁니다

담당자마다 모양이 달라지지 않도록, 모든 기능 폴더는 같은 파일 이름을 씁니다. 필요 없는 파일은 만들지 않아도 됩니다.

```text
components/post/
├── PostCard.tsx          # 컴포넌트 (PascalCase)
├── PostEditor.tsx
├── actions.ts            # Server Actions: 저장·수정·삭제
├── queries.ts            # 조회 함수
├── schemas.ts            # zod 스키마
└── types.ts              # 이 기능에서만 쓰는 타입
```

### 규칙

- `app/`의 `page.tsx`는 **얇게** 유지합니다. 데이터를 불러와 기능 폴더의 컴포넌트에 넘기는 일만 하고, 화면 코드는 `components/`에 씁니다.
- 라우트 폴더(`app/` 아래)는 아래 '라우트 목록'을 따릅니다. 표에 없는 새 주소가 필요하면 팀에 먼저 알립니다.
- **2명 이상이 쓰는 UI는 `components/common/`⁠**에 둡니다 (예: Header, PostCard). 이미 있는 공통 컴포넌트는 새로 만들지 않고, 복사해서 내 폴더에 하나 더 만들지도 않습니다.
- 기능 폴더에 있어도 다른 기능에서 import를 허용한 컴포넌트가 있습니다 (예: `components/like/`의 `LikeButton`). 이런 컴포넌트는 위 구조의 주석에 표시합니다.
- 다른 기능 폴더의 컴포넌트는 **가져다 쓰는 것**은 괜찮지만, **수정**은 담당자에게 먼저 말합니다.
- `[공통]` 표시 파일과 `package.json`, `package-lock.json`, `.gitignore`, `.env.example`, `.github/CODEOWNERS`, `next.config.ts`, `tsconfig.json`은 수정 전에 팀에 공유합니다.
- DB 관련 코드는 `components/`가 아니라 `lib/supabase/`와 `types/`에 둡니다. DB 테이블 변경은 채찬욱이 관리하고, 변경되면 `types/database.types.ts`를 다시 생성해 공유합니다.
- `app/api/`에는 브라우저에서 할 수 없는 **서버 전용 처리**만 둡니다 (비공개 버킷 이미지, 회원 탈퇴). 일반적인 저장·수정·삭제는 Server Action으로 처리합니다.
- `src/` 폴더를 만들지 않습니다. 최상위 `app/`과 `src/app/`이 함께 있으면 Next.js가 `src/app/`을 통째로 무시합니다.
- import는 항상 `@/` 별칭으로 씁니다: `import { PostCard } from '@/components/common/PostCard';` (`../../../` 금지). 같은 기능 폴더 안에서만 `./`를 씁니다.
- `index.ts`로 다시 내보내는 배럴 파일은 만들지 않습니다. 파일을 직접 가져옵니다.

### 담당자 기록: `.github/CODEOWNERS`

폴더별 담당자를 적어 두면, 그 폴더를 고친 PR에 담당자가 자동으로 리뷰어로 지정됩니다. `@아이디` 자리에 각자의 GitHub 아이디를 넣습니다.

```text
# 기능 폴더
/components/auth/       @원채원-hingpew
/components/mypage/     @원채원-hingpew
/components/admin/      @원채원-hingpew
/components/main/       @김이안-kimian98
/components/category/   @김이안-kimian98
/components/growth/     @김이안-kimian98
/components/schedule/   @원채원-hingpew
/components/blog/       @김한샘-rlagkstoa04
/components/post/       @김한샘-rlagkstoa04
/components/comment/    @김한샘-rlagkstoa04
/components/like/       @김한샘-rlagkstoa04
/components/notification/ @채찬욱-checw0528

# 공통 설정·DB·서버
/app/api/               @채찬욱-checw0528
/lib/                   @채찬욱-checw0528
/types/                 @채찬욱-checw0528
/proxy.ts               @채찬욱-checw0528 @원채원-hingpew
/next.config.ts         @채찬욱-checw0528
/tsconfig.json          @채찬욱-checw0528
/package.json           @채찬욱-checw0528
```

### 라우트 목록

사이트의 모든 주소는 이 표가 기준입니다. 표에 없는 주소를 새로 만들 때는 팀에 먼저 알리고 이 표에 추가합니다. `app/` 안에는 사람 이름 폴더를 만들지 않습니다 (주소에 그대로 보이기 때문).

| 주소 | 화면 | 명세 | 담당 | 접근 |
| --- | --- | --- | --- | --- |
| `/` | `/feed`로 이동 (리다이렉트) | 1, 77 | 공통 | 누구나 |
| `/feed` | 메인 피드 (인기 캐러셀, 검색, 정렬·필터, 페이지네이션, 마감 임박 일정 배너) | 1\~8, 66 | 김이안 | 누구나 |
| `/category/[slug]` | 카테고리별 목록 (예: `/category/it`) | 5, 7, 8 | 김이안 | 누구나 |
| `/posts/new` | 글쓰기 (임시저장, 임시저장 글 불러오기) | 22\~30, 99 | 김한샘 | 로그인 |
| `/posts/[postId]` | 게시글 상세 (좋아요, 댓글·답글, 조회수) | 10\~16, 40\~45 | 김한샘 | 공개 글은 누구나, 비공개·임시저장은 작성자·관리자 |
| `/posts/[postId]/edit` | 게시글 수정 | 31 | 김한샘 | 작성자·관리자 |
| `/users/[nickname]` | 개인 블로그 (소개 섹션, 대표 작업물 캐러셀) | 18\~21 | 김한샘 | 누구나 |
| `/users/[nickname]/portfolio` | 포트폴리오 갤러리 (작업 유형은 `?type=`) | 21, 38 | 김한샘 | 누구나 |
| `/login` | 로그인 | 48, 50 | 원채원 | 로그아웃 상태만 |
| `/signup` | 회원가입 | 47 | 원채원 | 로그아웃 상태만 |
| `/forgot-password` | 비밀번호 찾기 (재설정 메일 보내기·다시 보내기) | 49 | 원채원 | 누구나 |
| `/auth/callback` | 재설정 메일 링크 처리 후 `/reset-password`로 이동 (화면 없음) | 49 | 원채원 | 누구나 |
| `/reset-password` | 새 비밀번호 설정 | 49 | 원채원 | 재설정 링크로 들어온 사용자 |
| `/terms` | 이용약관 전문 | 47 | 원채원 | 누구나 |
| `/privacy` | 개인정보처리방침 전문 | 47 | 원채원 | 누구나 |
| `/account/suspended` | 이용 정지 안내 (사유·기간·해제 예정일) | 48, 52 | 원채원 | 정지된 계정 |
| `/mypage` | 마이페이지 홈 (이번 달 작업물 수, 각 화면 이동) | 90 | 원채원 | 본인 |
| `/mypage/profile` | 프로필 설정, 닉네임 변경, 프로필 꾸미기 | 91\~93 | 원채원 | 본인 |
| `/mypage/activity` | 내 활동 내역 (`?tab=posts` 내 게시글, `?tab=likes` 좋아요한 게시물, `?tab=comments` 내가 쓴 댓글) | 8, 9, 90, 94\~96 | 원채원 | 본인 |
| `/mypage/password` | 비밀번호 변경 | 100 | 원채원 | 본인 |
| `/mypage/withdraw` | 회원탈퇴 (안내 사항, 비밀번호 재입력, 동의 후 탈퇴) | 51 | 원채원 | 본인 |
| `/mypage/growth` | 성장 기록 (Before & After, 활동 타임라인) | 54\~60 | 김이안 | 본인 |
| `/mypage/schedule` | 취업 준비 일정 캘린더 (D-Day, 완료 처리) | 61\~67 | 원채원 | 본인 |
| `/admin` | 관리자 대시보드 | 69 | 원채원 | 관리자 |
| `/admin/search` | 관리자 통합 검색 | 70 | 원채원 | 관리자 |
| `/admin/users` | 회원 목록 (권한 변경, 이용 정지·해제) | 72 | 원채원 | 관리자 |
| `/admin/users/[userId]` | 회원 상세 (프로필, 성장 기록·일정 열람·수정) | 54, 61, 72 | 원채원 | 관리자 |
| `/admin/posts` | 게시글 관리 | 73 | 원채원 | 관리자 |
| `/admin/comments` | 댓글 관리 | 74 | 원채원 | 관리자 |
| `/admin/categories` | 카테고리·작업 유형·사용 도구 관리 | 75 | 원채원 | 관리자 |
| `/api/images/[imageId]` | 게시글 이미지 표시 (권한 확인 후 signed URL, 화면 없음) | 32, 36, 78 | 채찬욱 | 공개 글은 누구나, 비공개·임시저장은 작성자·관리자 |
| `/api/post-images` | 게시글 이미지 업로드·삭제 (화면 없음) | 32, 33 | 채찬욱 | 작성자·관리자 |
| `/api/account/withdraw` | 회원 탈퇴 처리 (화면 없음) | 51 | 채찬욱 | 본인 |

**오류 화면** (별도 주소 없이, 들어간 주소에서 그대로 보여줍니다. 알림(97번)은 헤더의 알림 창으로 열기 때문에 주소가 없습니다. 알림 생성은 DB 트리거로, 일정 마감 알림(67번)은 예약 작업(pg\_cron 또는 Edge Function)으로 만들며 담당은 채찬욱입니다.)

| 상황 | 화면 | 명세 | 파일 |
| --- | --- | --- | --- |
| 없는 주소, 탈퇴한 사용자·바뀐 닉네임의 블로그 | 404 | 18, 51, 88, 92 | `app/not-found.tsx` |
| 권한이 없는 글 (비공개·임시저장), 관리자 주소에 일반 회원 | 403, '메인 피드로 나가기' 버튼 | 16, 88 | `components/common/Forbidden.tsx` |
| 서버 오류 | 500 | 88 | `app/error.tsx` |

**정한 이유**

- 주소는 기능명세 77번(검색엔진 친화적인 URL)을 따르고, 폴더 구조는 DB 설계와 교차 검증한 기준안(채찬욱)을 따릅니다. 새 주소가 필요하면 기능명세 77번과 이 표를 함께 고칩니다.
- 포트폴리오, 프로젝트, 대외활동은 모두 게시글 하나(`/posts`)로 통합합니다. 종류는 게시글의 작업 유형 값으로 구분합니다.
- 동적 폴더 이름은 무엇이 들어가는지 알 수 있게 씁니다(`[postId]`, `[nickname]`). 기능명세의 `/posts/[id]`, `/users/[닉네임]`과 실제 주소는 같습니다.
- 개인 블로그 주소에는 닉네임이 그대로 들어갑니다(한글·영어 모두 가능). 링크는 `lib/routes.ts`에서 인코딩해 만듭니다. 닉네임을 바꾸면 블로그 주소도 바뀌고 예전 주소는 404가 됩니다(92번).
- 목록의 정렬·필터·검색어·페이지·탭은 URL 쿼리(`?sort=`, `?q=`, `?page=`, `?type=`, `?tab=` 등)로 관리해 새로고침과 뒤로가기에도 유지합니다(7, 8, 84번).
- 성장 기록과 일정은 본인과 관리자만 봅니다. 관리자는 `/admin/users/[userId]`에서 봅니다. 화면뿐 아니라 DB RLS로도 막습니다(54, 61번).
- 403은 따로 이동하지 않고 그 주소에서 안내 화면을 보여주며, 게시글 제목은 화면과 브라우저 탭 어디에도 넣지 않습니다(16번). 비공개·임시저장 글은 메타데이터(OG)에도 제목·이미지를 넣지 않습니다(78번).
- 로그인이 필요한 주소에 비회원이 들어오면 `/login`으로 보내고 로그인 후 원래 주소로 돌아갑니다(48, 53번). 이용 정지 계정은 `/account/suspended`로 보냅니다(52번). 이 처리는 `proxy.ts`에서 한 번에 합니다. 채찬욱이 구현하고, 막을 경로는 원채원과 합의합니다.

### 주소는 `lib/routes.ts`에서만 가져다 씁니다

코드에 `'/posts/' + id`처럼 주소를 직접 쓰지 않습니다. 주소가 바뀌어도 이 파일 하나만 고치면 됩니다.

```ts
// lib/routes.ts
const nick = (nickname: string) => encodeURIComponent(nickname); // 한글 닉네임도 주소에 넣을 수 있게

export const ROUTES = {
  home: '/',
  feed: '/feed',
  category: (slug: string) => `/category/${slug}`,

  post: (postId: string) => `/posts/${postId}`,
  postNew: '/posts/new',
  postEdit: (postId: string) => `/posts/${postId}/edit`,
  blog: (nickname: string) => `/users/${nick(nickname)}`,
  portfolio: (nickname: string, type?: string) =>
    `/users/${nick(nickname)}/portfolio${type ? `?type=${type}` : ''}`,

  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  terms: '/terms',
  privacy: '/privacy',
  suspended: '/account/suspended',

  mypage: '/mypage',
  profile: '/mypage/profile',
  activity: (tab: 'posts' | 'likes' | 'comments' = 'posts') => `/mypage/activity?tab=${tab}`,
  password: '/mypage/password',
  withdraw: '/mypage/withdraw',
  growth: '/mypage/growth',
  schedule: '/mypage/schedule',

  admin: '/admin',
  adminSearch: '/admin/search',
  adminUsers: '/admin/users',
  adminUser: (userId: string) => `/admin/users/${userId}`,
  adminPosts: '/admin/posts',
  adminComments: '/admin/comments',
  adminCategories: '/admin/categories',

  image: (imageId: string) => `/api/images/${imageId}`,
} as const;

// 사용 예: <Link href={ROUTES.blog(profile.nickname)}>
```

### 뼈대 만들기 순서

1. 채찬욱이 위 표의 폴더와 빈 `page.tsx`, `lib/routes.ts`를 한 번에 만들어 `chore: 라우트 뼈대 생성` PR로 `main`에 합칩니다.
2. 모든 팀원이 `git pull origin main`으로 받습니다.
3. 각자 자기 주소의 `page.tsx`에서 `components/담당기능/`의 컴포넌트를 가져다 연결합니다.

```tsx
// 처음 만들 빈 page.tsx 예시: app/posts/[postId]/page.tsx
export default function PostDetailPage() {
  return <div>게시글 상세 (김한샘 작업 예정)</div>;
}
```

## 3. 네이밍 규칙

이름만 보고 무엇인지 알 수 있어야 합니다. 줄임말보다 조금 길어도 뜻이 분명한 이름을 고릅니다.

| 대상 | 규칙 | 좋은 예 | 나쁜 예 |
| --- | --- | --- | --- |
| 컴포넌트 파일·이름 | PascalCase | `PostCard.tsx`, `PostCard` | `postCard.tsx`, `post_card` |
| 그 외 파일·폴더 | kebab-case | `date-utils.ts`, `post-detail/` | `dateUtils.ts`, `Post_Detail/` |
| 훅 파일·이름 | `use` + camelCase | `useDebounce.ts`, `useDebounce` | `debounce-hook.ts` |
| 변수·함수 | camelCase | `postList`, `getPostById` | `post_list`, `GetPost` |
| boolean | `is` / `has` / `can` / `should` 로 시작 | `isLoading`, `hasError` | `loading`, `errorFlag` |
| 이벤트 핸들러 | 함수는 `handle~`, props는 `on~` | `handleSubmit`, `onSubmit` | `submitFn`, `clickHandler` |
| 타입·인터페이스 | PascalCase, 접두사 없음 | `Post`, `PostCardProps` | `IPost`, `TPost`, `postType` |
| 상수 | UPPER\_SNAKE\_CASE | `MAX_TITLE_LENGTH` | `maxTitleLength` |
| 배열 | 복수형 또는 `~List` | `posts`, `commentList` | `postArr`, `data` |
| 라우트 동적 폴더 | `[camelCase]` | `[postId]` | `[id]`, `[post_id]` |
| DB 테이블·컬럼 | snake\_case (Supabase 기본) | `created_at`, `user_id` | `createdAt` |

### 함수 이름은 동사로 시작합니다

| 동사 | 뜻 | 예 |
| --- | --- | --- |
| `get` | 값을 가져온다 (조회) | `getPosts`, `getCurrentUser` |
| `create` / `update` / `delete` | 데이터를 만든다 / 고친다 / 지운다 | `createPost`, `deleteComment` |
| `format` | 화면용으로 모양을 바꾼다 | `formatDate` |
| `validate` / `parse` | 검증한다 / 검증하며 변환한다 | `parsePostForm` |
| `to` | 다른 형태로 바꾼다 | `toSlug` |

### 금지하는 이름

- 뜻 없는 이름: `data`, `info`, `temp`, `a`, `test1` (단, 반복문의 `i`, `map`의 짧은 콜백 인자는 허용)
- 한글 로마자 표기: `gesimul`, `sayongja` → `post`, `user`
- 팀 안에서 같은 개념에 다른 단어 쓰기: 게시글은 항상 `post`, 사용자는 항상 `user`. 새 용어가 필요하면 아래 용어집에 먼저 추가합니다.

### 용어집 (팀에서 계속 채워 가기)

| 한국어 | 코드에서 쓰는 단어 | 예 |
| --- | --- | --- |
| 게시글 | `post` | `PostCard`, `getPosts` |
| 포트폴리오 프로젝트 | `project` | `ProjectList`, `createProject` |
| 사용자 · 회원 | `user` | `getCurrentUser` |
| 프로필 · 계정 설정 | `profile` | `ProfileForm`, `updateProfile` |
| 댓글 | `comment` | `CommentList` |
| 좋아요 | `like` | `toggleLike`, `likeCount` |
| 카테고리 | `category` | `CategoryTabs` |
| 성장 기록 | `growth` | `GrowthTimeline` |
| 일정 | `schedule` | `ScheduleCalendar` |
| 관리자 | `admin` | `AdminUserTable` |

## 4. TypeScript 규칙

타입은 '나중에 보는 팀원을 위한 설명서'입니다. 컴파일러를 속이지 않고, 추론되는 곳은 TypeScript에 맡깁니다.

1. **`any` 금지.** 타입을 모르면 `unknown`을 쓰고 좋혀서(타입 검사) 씁니다.
2. **`as` 타입 단언과 `!` 최소화.** 꼭 필요하면 바로 위에 이유를 주석으로 남깁니다.
3. **객체 모양은 `type`으로 통일합니다.** `interface`와 섞어 쓰지 않습니다.
4. **함수의 매개변수는 타입을 꼭 적고**, 반환 타입은 추론에 맡깁니다. 단, 여러 곳에서 쓰는 `lib/` 함수는 반환 타입도 적습니다.
5. **정해진 값 몇 개는 `enum` 대신 문자열 유니언**으로 씁니다.
6. **타입만 가져올 때는 `import type`⁠**을 씁니다 (ESLint가 자동으로 고쳐 줍니다).
7. **DB 타입은 직접 쓰지 않고 자동 생성**합니다. 테이블이 바뀌면 `npx supabase gen types typescript --project-id <id> > types/database.types.ts`를 다시 실행합니다.
8. **zod 스키마가 있으면 타입을 따로 쓰지 않고 추출**합니다: `type PostInput = z.infer<typeof postSchema>`

```ts
// ❌ 나쁜 예
enum Status { Draft, Published }
interface IPost { id: any; status: Status }
function getTitle(post) {
  return post!.title as string;
}

// ✅ 좋은 예
import type { Tables } from '@/types/database.types';

type PostStatus = 'draft' | 'published';
type Post = Tables<'posts'>;

function getTitle(post: Post) {
  return post.title;
}
```

## 5. React · Next.js 컴포넌트 규칙

컴포넌트는 서버 컴포넌트가 기본이고, 한 파일에는 한 컴포넌트만 둡니다.

### 서버 컴포넌트 vs 클라이언트 컴포넌트

| 필요한 것 | 서버 컴포넌트 (기본) | 클라이언트 컴포넌트 (`'use client'`) |
| --- | --- | --- |
| DB·Supabase에서 데이터 조회 | ✅ | ❌ (Server Action으로) |
| `useState`, `useEffect` 등 훅 | ❌ | ✅ |
| `onClick`, `onChange` 등 이벤트 | ❌ | ✅ |
| Tiptap 에디터, 브라우저 API(`window`) | ❌ | ✅ |
| 비밀 키·환경 변수 사용 | ✅ | ❌ (`NEXT_PUBLIC_` 만 가능) |

- `'use client'`는 가능한 한 **작은 말단 컴포넌트**에만 붙입니다. 페이지 전체에 붙이지 않습니다.
- Next.js 16에서 `params`와 `searchParams`는 Promise입니다. 반드시 `await`합니다.

### 컴포넌트 작성 모양 (이 순서를 그대로 따르기)

```tsx
'use client';

// 1. import: 외부 라이브러리 → @/ 내부 모듈 → 같은 폴더 파일 → 타입
import { useState } from 'react';
import { Heart } from 'lucide-react';

import { cn } from '@/lib/utils';

import { toggleLike } from '../actions';

import type { Post } from '../types';

// 2. props 타입: 컴포넌트 이름 + Props
type PostCardProps = {
  post: Post;
  isCompact?: boolean;
  onSelect?: (postId: string) => void;
};

// 3. 컴포넌트: function 선언문 + named export
export function PostCard({ post, isCompact = false, onSelect }: PostCardProps) {
  // 4. 훅은 맨 위에
  const [isLiked, setIsLiked] = useState(false);

  // 5. 이벤트 핸들러
  const handleLikeClick = async () => {
    setIsLiked((prev) => !prev);
    await toggleLike(post.id);
  };

  // 6. 조기 반환
  if (!post.title) return null;

  // 7. JSX
  return (
    <article className={cn('rounded-lg border p-4', isCompact && 'p-2')}>
      <h2 onClick={() => onSelect?.(post.id)}>{post.title}</h2>
      <button type="button" onClick={handleLikeClick} aria-label="좋아요">
        <Heart className={cn('size-4', isLiked && 'fill-red-500')} />
      </button>
    </article>
  );
}
```

### 규칙 목록

- **named export**를 씁니다 (`export function PostCard`). `export default`는 Next.js가 요구하는 `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx` 등에서만 씁니다.
- props는 **매개변수에서 바로 구조분해**하고, 기본값도 거기서 정합니다.
- 컴포넌트 파일이 **150줄을 넘으면** 작은 컴포넌트로 나눌 수 있는지 검토합니다 (권장).
- 리스트를 그릴 때 `key`는 DB id를 씁니다. 배열 인덱스(`index`)는 쓰지 않습니다.
- 데이터 조회를 위해 `useEffect` + `fetch`를 쓰지 않습니다. 서버 컴포넌트에서 불러와 props로 넘깁니다.
- props를 그대로 state에 복사하지 않습니다. 계산할 수 있는 값은 렌더 중에 계산합니다.
- React 19에서는 `forwardRef` 대신 `ref`를 일반 prop으로 받습니다.
- `<img>` 대신 `next/image`의 `<Image>`, `<a>` 대신 `next/link`의 `<Link>`를 씁니다 (외부 링크 제외).
- 버튼에는 항상 `type`을 적고, 아이콘만 있는 버튼에는 `aria-label`을 달아줍니다.
- 커스텀 훅은 두 곳 이상에서 같은 상태 로직이 반복될 때 만듭니다.

## 6. 스타일링 (Tailwind CSS 4)

스타일은 Tailwind 클래스로만 작성하고, 조건부 클래스는 `cn()`으로 합칩니다.

### `cn()` 유틸: `lib/utils.ts`

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

```tsx
// ❌ 문자열 이어 붙이기·삼항연산자 남발
<div className={'p-4 ' + (isActive ? 'bg-blue-500' : '') + ' ' + className} />

// ✅ cn 사용 (나중에 온 클래스가 이깁니다)
<div className={cn('p-4', isActive && 'bg-blue-500', className)} />
```

### 규칙

- 색상·폰트·글자 크기·간격은 README대로 `globals.css`에 CSS 변수로 정의합니다. Tailwind 4에서는 `@theme` 안에 적은 변수가 곧 클래스가 됩니다 (`--color-primary` → `bg-primary`, `text-primary`).
- `tailwind.config.js` 파일은 만들지 않습니다 (Tailwind 4는 CSS에서 설정).
- `bg-[#3b82f6]`, `w-[317px]` 같은 임의값은 되도록 쓰지 않습니다. 두 번 이상 쓰면 팀에 알리고 `globals.css`의 `@theme`에 등록합니다.
- `styles/`에는 Tailwind 클래스로 하기 어려운 공통 CSS만 둡니다 (예: Tiptap 에디터 내부 스타일 `styles/editor.css`). 페이지별 스타일은 해당 컴포넌트의 클래스로 씁니다.
- `style={{ }}` 인라인 스타일은 값이 실행 중에 계산될 때만 씁니다.
- 클래스 순서는 Prettier 플러그인이 정렬하므로 사람이 맞출 필요가 없습니다.
- 반복되는 버튼·입력창 같은 요소는 `@apply`로 묶지 말고 `components/common/`에 컴포넌트로 만듭니다. 만들기 전에 이미 있는지 먼저 확인합니다.
- 공통 컴포넌트는 `className` prop을 받아 `cn()`으로 합쳐, 쓰는 쪽에서 여백 등을 조금 바꿀 수 있게 합니다.
- 모바일 먼저 작성하고 큰 화면은 `md:`, `lg:`로 덛붙입니다.
- 게시글 본문처럼 HTML로 그리는 긴 글에는 `prose` 클래스(@tailwindcss/typography)를 씁니다.

```css
/* app/globals.css */
@import 'tailwindcss';
@plugin '@tailwindcss/typography';

@theme {
  --color-primary: #2563eb;
  --color-muted: #6b7280;
}
```

## 7. 데이터 처리 (Supabase · Server Actions · zod)

조회는 서버 컴포넌트에서, 저장·수정·삭제는 Server Action에서 하고, 들어오는 값은 항상 zod로 검증합니다.

### Supabase 클라이언트는 두 파일에서만 만듭니다

```ts
// lib/supabase/server.ts — 서버 컴포넌트, Server Action에서 사용
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

import type { Database } from '@/types/database.types';

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, // 환경 변수는 배포 설정에서 보장
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 서버 컴포넌트에서는 쿠키를 쓸 수 없음. proxy.ts가 세션을 갱신하므로 무시
          }
        },
      },
    },
  );
}
```

`lib/supabase/client.ts`에는 `createBrowserClient`로 브라우저용을 만듭니다. 컴포넌트 안에서 `createClient`를 직접 호출해 새로 만들지 않습니다.

`lib/supabase/admin.ts`는 service\_role 키로 RLS를 건너뛰는 **서버 전용** 클라이언트입니다. 회원 탈퇴처럼 꼭 필요한 곳(`app/api/`)에서만 쓰고, `'use client'` 파일에서는 절대 import하지 않습니다. server-only 패키지를 설치하고 파일 맨 위에 `import 'server-only';`를 넣어 두면 실수로 브라우저 코드에 들어갈 때 빌드가 멈춥니다.

게시글 이미지는 비공개 버킷에 저장합니다. 화면에 보여줄 때는 `/api/images/[imageId]` 주소를 쓰고, 이 주소가 열람 권한을 확인한 뒤 signed URL을 그때그때 만들어 줍니다(기능명세 32번). Tiptap 본문에는 만료되는 URL이 아니라 이미지 id를 저장합니다. 업로드와 삭제는 `/api/post-images`를 호출하고, Storage 파일은 SQL이 아니라 Storage API로 지웁니다.

### zod 스키마: `components/post/schemas.ts`

```ts
import { z } from 'zod';

export const postSchema = z.object({
  title: z.string().trim().min(1, { error: '제목을 입력해 주세요.' }).max(100),
  content: z.string().min(1, { error: '내용을 입력해 주세요.' }),
});

export type PostInput = z.infer<typeof postSchema>;
```

### Server Action: `components/post/actions.ts`

아래는 김한샘의 게시글 작성 예시이지만, 누가 만들든 모든 Server Action은 같은 모양의 결과(`ActionResult`)를 돌려줍니다. 화면은 `ok`만 보고 성공·실패를 판단합니다.

```ts
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { createClient } from '@/lib/supabase/server';

import { postSchema } from './schemas';

export type ActionResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

export async function createPost(_prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  // 1. 로그인 확인
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: '로그인이 필요합니다.' };

  // 2. 입력 검증
  const parsed = postSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      ok: false,
      message: '입력값을 확인해 주세요.',
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // 3. 저장
  const { error } = await supabase.from('posts').insert({ ...parsed.data, user_id: user.id });
  if (error) {
    console.error('[createPost]', error);
    return { ok: false, message: '게시글을 저장하지 못했습니다.' };
  }

  // 4. 화면 갱신
  revalidatePath('/posts');
  return { ok: true };
}
```

폼 쪽에서는 React 19의 `useActionState(createPost, null)`로 결과와 로딩 상태를 받습니다.

### 규칙

- Supabase의 `error`는 **항상 확인**합니다. `const { data } = ...`처럼 `error`를 버리지 않습니다.
- 사용자에게는 원본 에러 내용 대신 이해할 수 있는 한국어 문장을 보여주고, 원본은 `console.error('[함수이름]', error)`로 남깁니다.
- 로그인 확인은 `getSession()`이 아니라 `getUser()`로 합니다 (서버에서 검증됨).
- 모든 테이블에 **RLS(Row Level Security)를 켭니다**. 코드의 권한 확인과 별개로 DB가 한 번 더 막아 줍니다.
- `service_role` 키는 브라우저로 가는 코드에 절대 쓰지 않고, `NEXT_PUBLIC_`을 붙이지 않습니다.
- `.env.local`은 커밋하지 않고, 필요한 변수 이름만 `.env.example`에 적어 커밋합니다.
- 조회에서는 `select('*')` 대신 필요한 컬럼만 고릅니다 (권장).

## 8. 라이브러리별 사용 규칙

같은 일을 하는 라이브러리는 하나만 씁니다. 새 패키지를 추가하려면 PR 설명에 이유를 적고 팀 동의를 받습니다.

### Tiptap 에디터

- 에디터 설정은 `components/common/editor/` 한 곳에 모으고(담당: 김한샘. 게시글과 포트폴리오 등록에서 같이 씁니다), 다른 곳에서는 `<RichTextEditor />` 컴포넌트만 가져다 씁니다.
- `useEditor`에는 `immediatelyRender: false`를 넣습니다. 빼면 Next.js 서버 렌더링에서 오류가 납니다.
- Tiptap 3의 `StarterKit`에는 Link가 이미 들어 있습니다. 링크 옵션은 `StarterKit.configure({ link: { ... } })`로 바꾸고, Link 확장을 또 추가하지 않습니다.
- 본문은 `editor.getJSON()`으로 꺼내 DB의 `jsonb` 컬럼에 저장합니다 (팀에서 HTML 저장으로 정하면 이 줄을 수정).
- 사용자가 쓴 HTML을 `dangerouslySetInnerHTML`로 그대로 넣지 않습니다. 보여줄 때도 Tiptap(읽기 전용 에디터)이나 정화(sanitize) 과정을 거칩니다.
- 이미지는 Supabase Storage에 올리고, 에디터에는 URL만 넣습니다 (base64 금지).

### 날짜: date-fns

- DB에는 `timestamptz`(UTC)로 저장하고, 화면에 보여줄 때만 한국어로 바꿉니다.
- 날짜 표시 함수는 `lib/date.ts`에 모아 두고, 컴포넌트에서 `format()`을 직접 부르지 않습니다.
- `new Date().toLocaleString()`이나 다른 날짜 라이브러리(moment, dayjs)는 쓰지 않습니다. 서버는 UTC 기준으로 돌기 때문에, 화면에 보여줄 날짜는 반드시 \`lib/date.ts\`의 KST(한국 시간) 포맷 함수를 거칩니다.

```ts
// lib/date.ts
import { format, formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

export function formatDate(date: string | Date) {
  return format(new Date(date), 'yyyy.MM.dd', { locale: ko }); // 2026.12.21
}

export function formatRelative(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ko }); // 3분 전
}
```

### 아이콘: lucide-react

- 아이콘은 이름으로 하나씩 가져옵니다: `import { Heart, Trash2 } from 'lucide-react';`
- 크기·색은 Tailwind 클래스(`className="size-4 text-muted"`)로 정합니다.
- 다른 아이콘 패키지나 이모지를 아이콘 대신 쓰지 않습니다.

## 9. Git 브랜치 · 커밋 규칙

README대로 팀원마다 개인 브랜치 하나에서 작업하고, PR로 `main`에 합칩니다. `main`에는 직접 커밋하거나 푸시하지 않습니다.

### 브랜치

| 브랜치 | 담당자 | 담당 기능 |
| --- | --- | --- |
| `main` | 채찬욱 (GitHub 관리자) | 최종 통합 코드. 보호 브랜치로 설정 |
| `feature/wonchaewon` | 원채원 | 회원가입/로그인, 마이페이지(프로필 설정, 활동 내역, 비밀번호 변경, 회원탈퇴), 취업 일정, 이용 정지 안내, 관리자 |
| `feature/chaechanwook` | 채찬욱 | 데이터베이스, 공통 설정, 서버 API, proxy.ts, 알림 |
| `feature/kimian` | 김이안 | 메인 피드, 카테고리, 성장 기록 |
| `feature/kimhansaem` | 김한샘 | 개인 블로그, 게시글(포트폴리오/프로젝트/대외활동), 댓글, 좋아요 |

### 하루 작업 순서 (명령어 그대로 따라 하기)

```bash
# 1. 작업 시작 전: 최신 main을 내 브랜치에 반영
git switch feature/kimhansaem
git pull origin main

# 2. 작업하면서 작은 단위로 커밋
git add .
git commit -m "feat: 게시글 작성 폼 추가"

# 3. 하루 끝 (또는 기능 하나가 끝났을 때): GitHub에 올리기
git push origin feature/kimhansaem
```

- **최소 하루 한 번**, 그리고 다른 사람의 PR이 합쳐진 뒤에는 꼭 `git pull origin main`을 합니다. 오래 미룰수록 충돌이 커집니다.
- 개인 브랜치는 삭제하지 않고 계속 씁니다. 그래서 PR은 '내 작업 전부'가 아니라 **기능 하나가 끝날 때마다** 올립니다.
- 충돌이 나면 혼자 지우지 말고, 충돌한 파일의 담당자와 같이 해결합니다.
- `git push --force`는 쓰지 않습니다.

### 커밋 메시지

형식은 README와 같은 `유형: 작업 내용`입니다. 작업 내용은 한국어로 50자 이내, 마침표 없이 씁니다.

| 유형 | 언제 | 예 |
| --- | --- | --- |
| `feat` | 새로운 기능 추가 | `feat: 로그인 기능 구현` |
| `fix` | 오류 및 버그 수정 | `fix: 로그인 후 이전 페이지로 이동하지 않는 문제 수정` |
| `style` | CSS 및 UI 수정 | `style: 게시글 카드 간격 조정` |
| `refactor` | 동작은 그대로, 코드 구조 개선 | `refactor: 로그인 컴포넌트 분리` |
| `docs` | 문서 수정 | `docs: README 실행 방법 추가` |
| `test` | 테스트 코드 작성 및 수정 | `test: 회원가입 스키마 테스트 추가` |
| `chore` | 패키지 및 개발 환경 설정 | `chore: prettier tailwind 플러그인 설정` |

```text
feat: 게시글 이미지 업로드 추가

- Supabase Storage posts 버킷에 업로드
- 5MB 초과 시 에러 메시지 표시
```

- 한 커밋에는 한 가지 변경만 담습니다. "로그인 기능 구현 및 버튼 디자인 수정"처럼 두 가지면 커밋을 나눕니다.
- `수정`, `작업중`, `asdf` 같은 메시지는 쓰지 않습니다.
- `npm run dev`가 안 되는 상태로 푸시하지 않습니다.
- `.env.local`, `node_modules`, `.next`는 `.gitignore`에 넣고 커밋하지 않습니다.

## 10. PR · 코드리뷰 규칙

PR은 기능 하나가 끝날 때마다 올리고, GitHub 관리자(채찬욱)가 검토한 뒤 병합합니다. 채찬욱의 PR은 다른 팀원 1명이 검토합니다.

### PR 규칙

- PR 제목은 커밋 메시지와 같은 형식입니다: `feat: 마이페이지 프로필 수정 기능 구현`
- 올리기 전에 `git pull origin main`으로 충돌을 먼저 해결하고, `npm run lint`, `npm run typecheck`, `npm run build`가 통과하는지 확인합니다.
- 변경량은 **300줄 이내**를 권장합니다. 더 커지면 기능을 나눠서 올립니다.
- 화면이 바뀌면 스크린샷을 붙입니다.
- 다른 팀원 폴더나 공통 파일을 고쳤다면 PR 본문에 따로 적고, CODEOWNERS에 따라 그 담당자가 자동으로 리뷰어가 됩니다.
- 병합 방식은 **Create a merge commit**입니다. 개인 브랜치를 계속 쓰기 때문에, Squash 병합을 하면 다음 PR마다 같은 충돌이 반복됩니다.
- 리뷰는 요청받은 다음 작업일 안에 합니다.
- 병합되면 모든 팀원이 `git pull origin main`을 하고, 관리자는 `npm run dev`로 전체가 정상 작동하는지 확인합니다.

### PR 템플릿: `.github/pull_request_template.md`

```markdown
## 무엇을 했나요
- 

## 스크린샷 (화면 변경 시)

## 담당 영역 밖 수정 파일 (없으면 "없음")
- 

## 직접 해 본 수동 테스트
- [ ] 정상 동작 (예: 게시글 작성 후 목록에 보임)
- [ ] 잘못된 입력 (예: 제목 빈칸 → 에러 메시지)
- [ ] 로그인 안 한 상태

## 체크리스트
- [ ] main 최신 내용 반영, 충돌 없음
- [ ] npm run lint / typecheck / build 통과
- [ ] 코딩 컨벤션 문서 확인

## 리뷰어에게
(특히 봐줘야 할 부분, 고민한 점)
```

### 리뷰어 체크리스트

- [ ] 이름만 보고 변수·함수가 무엇을 하는지 알 수 있는가
- [ ] 파일이 맞는 기능 폴더 또는 공통 폴더에 있는가
- [ ] `common/`에 이미 있는 컴포넌트를 중복으로 만들지 않았는가
- [ ] `'use client'`가 꼭 필요한 곳에만 있는가
- [ ] 사용자 입력을 서버에서 zod로 검증하는가
- [ ] Supabase `error`를 확인하고, 사용자에게 알기 쉬운 메시지를 보여주는가
- [ ] `any`, 안 쓰는 코드, `console.log`가 남아 있지 않은가
- [ ] 비밀 키가 코드나 커밋에 들어가지 않았는가

### 리뷰 코멘트 예절

- 사람이 아니라 코드에 대해 말합니다. "이건 틀렸어요"보다 "여기서 `error`가 오면 어떻게 되나요?"처럼 묻습니다.
- 코멘트 앞에 말머리를 붙여 무게를 알려 줍니다.

| 말머리 | 뜻 |
| --- | --- |
| `[필수]` | 고쳐야 병합할 수 있음 (버그, 보안, 컨벤션 필수 항목) |
| `[제안]` | 고치면 좋지만 작성자가 판단 |
| `[질문]` | 이해가 안 돼서 물어봄 |
| `[칭찬]` | 잘한 부분 (적극 권장) |

## 11. 테스트 규칙

README의 단계대로 지금은 수동 테스트를 기준으로 하고, Vitest와 Playwright는 도입할 때 아래 규칙을 따릅니다.

| 단계 | 언제 | 파일 위치·이름 | 실행 명령어 |
| --- | --- | --- | --- |
| 수동 테스트 | 지금부터 | PR 템플릿의 "직접 해 본 수동 테스트" 칸 | `npm run dev` |
| Vitest | 추후 도입 | 테스트할 파일 바로 옆 `파일이름.test.ts` (예: `schemas.test.ts`) | `npm run test` |
| Playwright | 통합 단계 | 루트의 `e2e/흐름이름.spec.ts` (예: `e2e/post-write.spec.ts`) | `npm run test:e2e` |

- 수동 테스트는 정상 경우 하나만 보지 말고, 빈 값·너무 긴 값·로그아웃 상태 같은 예외 상황을 꼭 해 봅니다.
- Vitest는 zod 스키마, `lib/date.ts` 같은 화면 없는 함수부터 작성합니다.
- 테스트 이름은 한국어로 무엇을 확인하는지 씁니다: `it('제목이 비어 있으면 실패한다', ...)`
- 테스트 도구를 추가하는 사람이 `package.json` 스크립트와 이 표를 함께 업데이트합니다.
- GitHub Actions CI를 도입하면 PR마다 `lint`, `typecheck`, `test`, `build`를 자동으로 돌리고, `.nvmrc`의 Node.js 버전을 씁니다.

이 문서의 규칙을 바꾸고 싶으면 문서에 댓글로 제안하고, 팀이 동의하면 반영합니다.
