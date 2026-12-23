/*
 * 우리 가족 홈페이지 설정 파일
 * ------------------------------------------------
 * 지금은 각자 브라우저(localStorage)에만 저장하는 "local" 모드입니다.
 * 다음 단계에서 Firebase(Firestore + Storage) 또는 Supabase를 붙일 때
 * 이 파일의 mode 와 아래 값만 채우면 되도록 자리를 나눠 두었습니다.
 *
 * 주의: 이 파일은 누구나 볼 수 있는 공개 저장소에 올라갑니다.
 *       생일·전화번호·이메일 같은 개인정보나 비밀 키를 여기에 적지 마세요.
 *       (Firebase/Supabase의 공개용 설정값은 보안 규칙과 함께 쓸 때만 넣습니다.)
 */
window.FAMILY_SITE_CONFIG = {
  // "local" | "firebase" | "supabase"
  // 현재 버전은 "local"만 동작합니다. (다음 단계에서 firebase/supabase 연결 예정)
  mode: "local",

  // 홈페이지 첫 화면 기본값 (방문자가 문패 고치기로 바꾸면 그 브라우저에 저장됨)
  site: {
    title: "장성수네 가족 홈",
    motto: "함께 웃고, 서로 챙기는 따뜻한 우리 집",
    defaultTab: "all"
  },

  // 브라우저 저장(localStorage) 설정
  storage: {
    prefix: "fam_",
    photoMaxWidth: 720,   // 사진을 이 너비로 줄여서 저장 (용량 절약)
    photoQuality: 0.72
  },

  // ----- 다음 단계: Firebase (Firestore + Storage) -----
  firebase: {
    enabled: false,
    config: {
      apiKey: "",
      authDomain: "",
      projectId: "",
      storageBucket: "",
      messagingSenderId: "",
      appId: ""
    },
    // Firestore 컬렉션 이름 / Storage 폴더 이름
    collections: {
      members: "members",
      events: "events",
      notices: "notices",
      notes: "notes",
      photos: "photos",
      history: "history"
    },
    photosFolder: "family-photos"
  },

  // ----- 다음 단계: Supabase -----
  supabase: {
    enabled: false,
    url: "",
    anonKey: "",
    table: "family_home_items",
    // 테이블을 종류별로 나눌 때 쓸 이름
    tables: {
      members: "members",
      events: "events",
      notices: "notices",
      notes: "notes",
      photos: "photos",
      history: "history"
    }
  }
};
