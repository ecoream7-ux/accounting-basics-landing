/**
 * 회계의 기초 - 수강 신청 수집용 Google Apps Script
 *
 * 랜딩페이지의 신청 폼에서 보낸 데이터를 현재 스프레드시트에 한 줄씩 추가합니다.
 * (별도 백엔드 서버 없이 동작)
 *
 * 사용법은 README 의 단계별 안내를 참고하세요.
 */

// 데이터가 기록될 시트 이름
const SHEET_NAME = '신청내역';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet_();

    sheet.appendRow([
      new Date(),            // 서버 기록 시각
      data.name || '',       // 신청자 이름
      data.contact || '',    // 연락처
      data.course || '',     // 강의명
      data.price || '',      // 수강료
      data.appliedAt || ''   // 사용자 화면 기준 신청 일시
    ]);

    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  }
}

// 연결 확인용 (브라우저로 웹앱 URL 을 열면 보이는 응답)
function doGet() {
  return json_({ result: 'ok', message: '수강 신청 수집기가 정상 동작 중입니다.' });
}

// 시트를 가져오고, 없으면 헤더와 함께 새로 만듭니다.
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['기록 시각', '이름', '연락처', '강의명', '수강료', '신청 일시']);
    sheet.getRange('A1:F1').setFontWeight('bold');
  }
  return sheet;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
