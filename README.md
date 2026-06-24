# 회계의 기초 — 강의 랜딩페이지

회계직무를 처음 시작하는 신입사원을 위한 "회계의 기초" 1시간 온라인 클래스 랜딩페이지입니다.

- 강사: 심세화
- 강의 시간: 1시간
- 수강료: 30,000원

## 구성

- `index.html` — 랜딩페이지 (단일 파일, 외부 의존성 없음 / Google Fonts만 사용)
- `apps-script/Code.gs` — 수강 신청 데이터를 Google Sheets에 저장하는 Apps Script

## 수강 신청 → Google Sheets 연동

신청 폼은 Google Apps Script 웹앱으로 데이터를 전송해 스프레드시트에 한 줄씩 기록합니다.
`index.html` 내 `GAS_URL` 상수에 배포된 Apps Script 웹앱 URL을 넣어 연결합니다.

## 배포

정적 사이트로, Vercel에 GitHub 저장소를 Import 하면 자동 배포됩니다.
