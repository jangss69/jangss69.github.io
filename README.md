# 우리 가족 홈페이지 (family-home)

GitHub Pages로 배포하는 가족용 웹사이트입니다.

- 주소: https://jangss69.github.io/
- 저장소: https://github.com/jangss69/jangss69.github.io
- 파일: `index.html`(화면과 기능), `config.js`(설정), `assets/`(고양이 일러스트), `README.md`(이 문서)

## 지금 되는 것 (2차 버전 · 고양이 감성 리디자인 + History · local 모드)

접속한 브라우저의 `localStorage`에 내용을 저장합니다. 서버가 없으므로 **지금은 사람마다 자기 브라우저에만** 보입니다.

1. **우리 가족 소개** — 이름·역할·생일·한마디 추가/수정/삭제 (생일을 넣으면 D-day에 자동 반영, 역할에 “우리 집 고양이”를 적으면 발자국 아이콘으로 표시)
2. **History (우리 가족 발자취)** — 날짜·제목·추억 메모·사진(선택, 1장)을 세로 타임라인에 기록. 추가/수정/삭제 지원, 첫 방문에는 예시 3개가 보임
3. **기념일·일정** — 한 번만 / 매년 반복, 다가오는 날 D-day 배너
4. **가족 공지** — 함께 기억할 일 체크리스트
5. **안부 쪽지함** — 포스트잇 색을 골라 남기는 짧은 메시지
6. **가족 앨범** — 사진을 골라 올리면 720px로 줄여 브라우저에 저장 (polaroid 모양)

화면은 **햇살 드는 거실의 고양이 그림책** 콘셉트(밀크티빛 아이보리 바탕 · 테라코타 포인트 · 세이지 그린 · 고양이 발자국 장식)이고, 휴대폰·태블릿·PC에 맞춰 자동으로 배열됩니다. 다크 모드도 따라갑니다.

### 일러스트
- `assets/hero-cat.webp` — 히어로 배너 (1200×514, 수채화 스타일 고양이 일러스트)
- `assets/cat-corner.webp` — 빈 앨범·빈 History 상태에 쓰는 잠든 고양이 그림 (720×720)

## 다음 단계: 가족 모두가 함께 쓰기

`config.js`의 `mode`를 바꾸고 아래 값을 채우면 됩니다.

- **Firebase(Firestore + Storage)**: `mode: "firebase"`, `firebase.config`에 웹 앱 설정 6개, `firebase.collections`·`photosFolder`는 그대로 두면 됩니다.
- **Supabase**: `mode: "supabase"`, `supabase.url`·`anonKey`·`table`(테이블을 나눌 때는 `tables`).

`index.html` 안의 데이터 접근은 `Store` 객체(`list` / `save` / `remove`) 하나로 모여 있어서, 그 부분만 원격 저장소 구현으로 바꾸면 됩니다. History는 `history` prefix(키 `fam_history_*`)를 씁니다.

## 개인정보 주의

이 저장소는 **공개**입니다. 생일·전화번호·이메일·비밀 키를 HTML/JS/README에 적지 마세요. 예시 구성원의 생일은 비워 두었습니다.
