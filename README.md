# APL — 서울대학교 항공우주추진연구실

**Seoul National University Aerospace Propulsion Laboratory**  
GitHub Pages 기반 공식 홈페이지

🌐 **사이트 주소:** `https://[your-org].github.io` (또는 커스텀 도메인)

---

## 콘텐츠 업데이트 방법

모든 데이터는 `_data/` 폴더의 YAML 파일로 관리됩니다.  
GitHub 웹 UI에서 직접 편집하거나, 로컬에서 편집 후 push하면 자동으로 배포됩니다.

### 1. 멤버 추가/수정 — `_data/members.yml`

```yaml
- name: 홍길동
  name_en: Gildong Hong
  degree: PhD          # PhD / MS / Alumni
  email: gdhong [at] snu.ac.kr
  topics:
    - Hypersonic aerodynamics
    - Shock tunnel experiments
  photo: https://...   # 이미지 URL (선택)
```

**Alumni의 경우:**
```yaml
- name: 홍길동
  name_en: Gildong Hong
  degree: Alumni
  role: Ph.D.
  current_position: 한화에어로스페이스
  topics:
    - SCRamjet propulsion
```

---

### 2. 논문 추가 — `_data/publications_intl.yml` / `_data/publications_dom.yml`

목록 **맨 위**에 추가 (최신순 유지):

```yaml
- year: 2026
  title: "논문 제목"
  authors: "저자1, 저자2, BJ Lee"
  journal: "저널 이름"
  detail: "(2026) 300:12345"
  doi: "https://doi.org/..."
```

---

### 3. 연구 과제 추가 — `_data/projects.yml`

```yaml
current:
  - title: "과제명"
    funder: 지원기관
    period: "2026.01–2029.12"
```

완료된 과제는 `past:` 섹션으로 이동.

---

### 4. 소식 추가 — `_data/news.yml`

```yaml
- title: "소식 제목"
  date: "2026-05-01"
  slug: "url-slug"      # 상세 페이지 만들 경우 사용 (선택)
```

상세 내용이 있는 경우, `_posts/2026-05-01-url-slug.md` 파일을 함께 작성.

---

## 파일 구조

```
apl-site/
├── _config.yml              # 사이트 설정
├── _data/
│   ├── members.yml          # PhD, MS, Alumni 전체
│   ├── projects.yml         # 현재/과거 연구 과제
│   ├── publications_intl.yml # 국제 저널 논문
│   ├── publications_dom.yml  # 국내 저널 논문
│   └── news.yml             # APL Update 목록
├── _layouts/
│   └── default.html         # 공통 레이아웃
├── _includes/
│   ├── nav.html             # 네비게이션
│   └── footer.html          # 푸터
├── assets/css/main.css      # 스타일시트
├── index.html               # 홈페이지
└── pages/
    ├── apl.html
    ├── member/
    │   ├── pi.html
    │   ├── phd.html
    │   ├── ms.html
    │   └── alumni.html
    ├── research/
    │   ├── interests.html
    │   ├── projects.html
    │   ├── facilities.html
    │   └── clusters.html
    ├── publications/
    │   ├── international.html
    │   └── domestic.html
    └── news/
        └── index.html
```

---

## GitHub Pages 배포 설정

1. Repository → **Settings** → **Pages**
2. Source: **GitHub Actions** 선택
3. `main` 브랜치에 push하면 자동 빌드·배포

### 커스텀 도메인 연결 (선택)

`CNAME` 파일을 루트에 추가:
```
apl.snu.ac.kr
```
DNS에서 `apl.snu.ac.kr` → GitHub Pages IP 설정:
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

---

## 로컬 개발 환경

```bash
gem install bundler
bundle install
bundle exec jekyll serve
# → http://localhost:4000
```
