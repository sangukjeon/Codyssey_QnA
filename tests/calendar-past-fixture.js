/*
 * 지난 일정 고정 자료 — tests/calendar-test.js 에서만 쓴다 (화면에는 나오지 않는다)
 * 입학연수과정 일정(11월 운영표 · 주간 시험 · Term-Project)과 12월 12일 발대식은 기간이 지나 12월 13일에,
 * 12월 16일 네트워킹 · 12월 18일 전문가 특강(과 그 신청 마감)은 12월 21일에 js/data.js 에서 지웠다.
 * (12월 행사의 담당자 닉네임은 data.js 에 'CodesseyDJ_타마마'로 잘못 적혀 있던 것을 디스코드 표기대로 고쳐 옮겼다.)
 * 운영표 · 행사 공지 · 시험과 마감을 한데 합치는 경우(같은 날 같은 일 하나로, 출처 순서, 추가 시간)는 이 자료로 계속 확인한다.
 * 지우기 전 js/data.js 에서 달력에 쓰는 칸만 그대로 옮겼다: 공지는 id · title · event, 질문은 id · q (사람 이름 없음).
 */
module.exports = {
  opsSource: 24, // '11월 운영 일정' 공지
  notices: [
    { id: 12, title: "본과정 선발 기준 및 입학연수과정 장학금" },
    { id: 20, title: "간식데이 3회차 참여자 명단 안내", event: { kind: "snack", name: "간식데이 3회차", date: "2026-11-20", time: "11:00~12:00", place: "대전이노베이션아카데미 3층 컨퍼런스룸" } },
    { id: 22, title: "11월 20일(금) 시험 참석자 명단 (오후 124명 · 저녁 85명)" },
    { id: 23, title: "Term Project 팀 배정 및 기획안 작성 안내 (11월 26일 오후 2시까지 제출)" },
    { id: 24, title: "대전이노베이션아카데미 11월 운영 일정" },
    { id: 25, title: "Term-Project 진행 및 중도 이탈 안내 (11월 23일 오전 9시 기준)" },
    { id: 27, title: "본과정 학습 시작 안내 ('학습 시작하기'를 꼭 눌러 주세요)" },
    { id: 31, title: "올인원 조인업: 본과정 발대식 및 체육대회 (12월 12일)", event: { kind: "special", name: "올인원 조인업 (발대식 · 체육대회)", date: "2026-12-12", time: "13:00~16:30", place: "KT대전인재개발원 체육관", extra: "8시간" } },
    { id: 32, title: "AI 올인원 제2회 교육생 네트워킹 (12월 16일 · 신청 12월 14일 13시까지)", event: { kind: "network", name: "제2회 교육생 네트워킹", date: "2026-12-16", time: "17:00~19:00", place: "월평동 3층 컨퍼런스룸", extra: "2시간", owner: "CodysseyDJ_타마마" } },
    { id: 33, title: "AI 올인원 제2회 전문가 특강 (12월 18일 · 신청 12월 16일 13시까지)", event: { kind: "seminar", name: "제2회 전문가 특강", date: "2026-12-18", time: "10:00~12:00", place: "월평동 3층 컨퍼런스룸", extra: "2시간", owner: "CodysseyDJ_타마마" } },
  ],
  faqs: [
    { id: 21, q: "시험은 몇 시에 보나요?" },
  ],
  // 시험 · 마감 일정 (SCHEDULE 에서 12월 13일 전 날짜)
  schedule: [
    { date: "2026-11-06", kind: "exam", title: "시험", sub: "14시 또는 19시 중 선택 · 4·5층 사용 불가", faq: 21 },
    { date: "2026-11-13", kind: "exam", title: "시험", sub: "14시 또는 19시 중 선택 · 4·5층 사용 불가", faq: 21 },
    { date: "2026-11-20", kind: "exam", title: "시험", sub: "14시 또는 19시 · 입실 13:50 / 18:50까지 · 참석자 명단에서 내 회차 확인", notice: 22 },
    { date: "2026-11-20", kind: "ops", title: "Term-Project 시작", sub: "팀 편성 · 약 1주 진행", notice: 25 },
    { date: "2026-11-23", kind: "deadline", title: "Term-Project 중도 이탈 기준", sub: "오전 9시까지 팀과 소통이 없으면 팀에서 빠집니다 · 다시 참여 불가", notice: 25 },
    { date: "2026-11-26", kind: "deadline", title: "Term-Project 제출 마감", sub: "오후 2시까지 codyssey042@gmail.com · 기한을 넘기면 장학금 대상에서 빠집니다", notice: 23 },
    { date: "2026-11-27", kind: "ops", title: "Term-Project 평가", notice: 25 },
    { date: "2026-11-27", kind: "deadline", title: "입학연수과정 종료", sub: "장학금 출입 시간(80시간)도 이날까지 셉니다", notice: 12 },
    { date: "2026-12-09", kind: "ops", title: "AI 올인원 본과정 시작", sub: "'학습 시작하기'를 눌러야 미션 시작 · 평가 요청 가능", notice: 27 },
    { date: "2026-12-14", kind: "deadline", title: "제2회 교육생 네트워킹 신청 마감", sub: "13:00까지 · LMS · 선착순 80명", owner: "CodysseyDJ_타마마", notice: 32 },
    { date: "2026-12-16", kind: "deadline", title: "제2회 전문가 특강 신청 마감", sub: "13:00까지 · LMS · 선착순 100명", owner: "CodysseyDJ_타마마", notice: 33 },
  ],
  // 11월 운영표 (OPS_SCHEDULE)
  ops: [
    { date: "2026-11-19", title: "네이티브 간담회 (AI 네이티브 과정)", kind: "ops", owner: "" },
    { date: "2026-11-26", title: "서울이노베이션아카데미 성과공유 컨퍼런스", kind: "ops", owner: "" },
    { date: "2026-11-30", title: "코디세이 AI 네이티브 수료식 (AI 네이티브 과정)", kind: "ops", owner: "" },
    { date: "2026-11-03", title: "미션데이 1차", kind: "mission", owner: "" },
    { date: "2026-11-04", title: "플랫폼 가이드 4차", kind: "seminar", owner: "" },
    { date: "2026-11-06", title: "간식데이 1차", kind: "snack", owner: "" },
    { date: "2026-11-06", title: "입학연수과정 시험 1차", kind: "exam", owner: "" },
    { date: "2026-11-10", title: "전문가 특강 1차", kind: "seminar", owner: "" },
    { date: "2026-11-13", title: "간식데이 2차", kind: "snack", owner: "" },
    { date: "2026-11-13", title: "입학연수과정 시험 2차", kind: "exam", owner: "" },
    { date: "2026-11-17", title: "미션데이 2차", kind: "mission", owner: "" },
    { date: "2026-11-18", title: "텀 프로젝트 설명회", kind: "seminar", time: "16:00~17:00", place: "3층 컨퍼런스홀", extra: 1, owner: "" },
    { date: "2026-11-18", title: "교육생 네트워킹 HELLO, ALL IN ONE!", kind: "network", time: "18:00~20:00", place: "3층 라운지", extra: 2, owner: "" },
    { date: "2026-11-20", title: "간식데이 3차", kind: "snack", owner: "" },
    { date: "2026-11-20", title: "입학연수과정 시험 3차", kind: "exam", time: "14:00 · 19:00", place: "4 · 5층", extra: 3, owner: "", notice: 22 },
  ],
};
