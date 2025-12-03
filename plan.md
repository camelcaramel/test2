고교학점제 분반 및 시간표 자동화 웹 서비스 개발 기획서

1. 개요

프로젝트명: High School Credit System Scheduler (HCS-Scheduler)

목표: 엑셀 데이터를 기반으로 고교학점제 선택 과목 분반을 자동화하고, 충돌 없는 최적의 시간표를 생성하는 웹 애플리케이션 개발.

핵심 가치: 복잡한 N:1 매칭(학생:과목)의 자동화, 수작업 오류 방지, 직관적인 수정 인터페이스 제공.

2. 기술 스택 (Tech Stack)

Frontend: React (v18+), TypeScript

Build Tool: Vite (빠른 개발 환경)

Styling: Tailwind CSS (유연한 UI 구성)

Data Processing:

xlsx (SheetJS): 엑셀 파일 읽기/쓰기

web-worker: 대량의 데이터 연산 시 UI 블로킹 방지

State Management: Zustand (직관적인 전역 상태 관리)

UI/UX:

dnd-kit 또는 react-beautiful-dnd: 학생/강의 이동 (Drag & Drop)

tanstack-table: 데이터 그리드 및 필터링

lucide-react: 아이콘

3. 주요 기능 명세

3.1. 데이터 입력 (Excel Import)

수강신청 데이터 구조 (Matrix 형태):

고정 컬럼: 순번, 반, 번호, 이름 (1~4열).

가변 컬럼: 5열부터 끝열까지는 모두 '과목명'으로 간주.

선택 표기: 해당 과목을 수강하는 학생의 셀에 'O' 표기 (미수강 시 공란).

기초 데이터: 교사 명단(담당 과목), 교실 현황(수용 인원), 과목별 단위수.

검증 로직:

필수값(반, 번호, 이름) 누락 체크.

학생별 최소/최대 이수 학점(과목 수) 검증 로직 추가 (예: 학생이 실수로 과목을 너무 적게/많이 'O' 표시한 경우 경고).

3.2. 분반 편성 알고리즘 (Core Engine)

영상 분석 내용("고정 해제 -> 이동 설정 -> 배정")을 코드로 구현.

과목별 수요 집계: 각 과목 열(Column)에서 'O'의 개수를 카운트하여 총 수강 인원 파악.

분반 수 산출: Math.ceil(총인원 / 적정인원) 로직 적용 (단, 사용자 수정 가능).

자동 배정 로직:

1단계 (균등 배분): 성별(데이터 존재 시), 성적을 고려하여 N개의 반으로 균등 분할.

2단계 (제약 조건): 특정 교사/교실의 수용 한계 체크.

3.3. 시간표 스케줄링 & 시각화

시간표 그리드: 요일(월~금) x 교시(1~7교시) 매트릭스 UI.

충돌 감지:

학생: 동일 시간에 2개 과목 배치 불가.

교사: 동일 시간에 2개 분반 수업 불가.

교실: 동일 시간에 2개 수업 중복 불가.

드래그 앤 드롭 수정: 자동 배정된 블록을 마우스로 옮길 때 충돌 여부를 실시간으로 색상(Red/Green)으로 표시.

3.4. 결과 내보내기 (Export)

학생용 시간표: 개인별 시간표 엑셀/PDF 출력.

교사용 시간표: 교사별 수업 일정.

전체 시간표: 학교 전체 이동수업 현황판.

4. 개발 단계별 플랜 (Milestone)

Phase 1: 프로젝트 세팅 및 데이터 파싱 (업데이트됨)

React + TypeScript + Vite 환경 구성.

매트릭스 파싱 로직 구현:

엑셀의 첫 번째 행(Header)을 읽어 과목명 리스트를 추출 (Index 4 ~ End).

각 행(Row)을 순회하며 'O'가 표시된 컬럼의 헤더(과목명)를 수집.

이를 Student 객체의 choices 배열로 변환.

목표: 엑셀(O/X 형태)을 올리면 내부적으로 정규화된 JSON 데이터로 변환되어 테이블에 표시됨.

Phase 2: 핵심 알고리즘 구현 (분반 자동화)

과목별 신청 인원을 분석하여 필요한 분반(Class) 객체 생성.

학생들을 각 분반에 할당하는 알고리즘 함수 (allocateStudents) 작성.

목표: "수학I" 과목을 듣는 60명을 A반(30명), B반(30명)으로 나누고 명단을 UI에 표시.

Phase 3: 시간표 매칭 및 UI 구현

생성된 분반들을 시간표 슬롯(TimeSlot)에 배치하는 로직 작성.

React Context나 Zustand를 이용해 시간표 데이터를 전역 관리.

드래그 앤 드롭 라이브러리를 연동하여 수동 조정 기능 개발.

목표: 화면에서 시간표를 눈으로 보고 수정할 수 있어야 함.

Phase 4: 최적화 및 내보내기

알고리즘 최적화 (성별 균형, 공강 최소화 등).

최종 결과 데이터를 다시 엑셀 포맷으로 변환하여 다운로드 기능 구현.

5. 데이터 구조 설계 (TypeScript Interface)

// [신규] 엑셀 Raw Data 처리를 위한 타입
interface ExcelRawRow {
  순번: number;
  반: number;
  번호: number;
  이름: string;
  [subjectName: string]: string | number; // 'O' 또는 undefined
}

// 정규화된 학생 데이터
interface Student {
  id: string; // 학번 (반+번호 조합)
  name: string;
  classNum: number; // 반
  studentNum: number; // 번호
  choices: string[]; // 파싱된 선택 과목명 리스트 (예: ["미적분I", "영어II"])
}

// 개설 강좌(분반)
interface CourseSection {
  id: string; // 고유 ID
  subjectName: string; // 과목명
  teacherId: string; // 담당 교사
  roomId: string; // 강의실
  students: string[]; // 배정된 학생 ID 리스트
  timeSlots: TimeSlot[]; // 배정된 시간 (요일, 교시)
}

// 시간표 슬롯
interface TimeSlot {
  day: 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI';
  period: number; // 1~7교시
}


6. 개발 시 고려사항

Client-Side Processing: 서버 없이 브라우저에서 엑셀을 처리하므로, 데이터가 너무 많을 경우(학생 1000명 이상) 웹 워커(Web Worker)를 사용하여 UI 멈춤 현상을 방지해야 합니다.

데이터 유연성: 엑셀의 과목명(헤더)이 바뀔 경우를 대비해, 하드코딩하지 않고 동적으로 헤더를 읽어 처리해야 합니다.