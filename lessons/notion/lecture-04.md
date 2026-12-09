# 04강 관제 시스템 통합

## 학습 목표

- 위치 관제와 작업 집계의 데이터 경로를 각각 추적합니다.
- 입력·응답·화면을 대조해 오류가 생긴 단계를 찾습니다.

## 목차

들어가며 · 위치 메시지와 작업 집계는 서로 다른 경로를 거칩니다 · 요청·응답·화면을 대조해 오류 범위를 좁힙니다 · 미니 퀴즈 · 실습 · 관련 자료 · 질문사항

## 들어가며

로봇의 위치는 움직이는데 작업 실적은 갱신되지 않습니다. 위치를 보내는 연결이 정상이어도 집계 요청은 실패할 수 있습니다. 앞 강의에서 따로 검증한 화면과 서버를 연결해 두 경로를 따라갑니다.

## 1. 위치 메시지와 작업 집계는 서로 다른 경로를 거칩니다

이제 앞 단원에서 만든 명세와 각각 검증한 구현을 연결합니다. 관제 앱은 labs에서, 집계 앱은 fullstack에서 실행합니다. 집계 API가 /odom을 읽는 구조가 아닙니다. 한 앱의 성공 화면이 다른 경로의 연결까지 증명하지 않으므로 경로마다 별도 인수 기준을 둡니다.

- **관제 경로**　/odom 또는 모의 좌표 → Node.js → WebSocket → React → 장면의 로봇
- **집계 경로**　화면 선택 → HTTP → FastAPI → JSON → 결과 문구
- **구분**　위치는 연속 관측값입니다. 작업 실적은 jobs.json의 기록을 선택 조건으로 집계한 값입니다.

![React 공식 문서 그림 | 응답 저장, 렌더, DOM 반영의 순서를 확인하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/react.png)

React 공식 문서 그림 | 응답 저장, 렌더, DOM 반영의 순서를 확인하세요.

## 2. 요청·응답·화면을 대조해 오류 범위를 좁힙니다

고정 입력으로 성공한 단위가 실제 연결에서도 같은 출력을 내는지 검사합니다. 관제 화면의 ROS 입력에는 배터리가 없으므로 미수신으로 표시하는 것이 정상입니다. 숫자 0을 보내면 실제 값 0으로 표시되어야 합니다. 집계 화면에서는 R1과 R2의 결과가 같으므로 요청 URL도 기록하세요.

- **관제 검사**　ROS의 (1, 2)는 장면의 (1, −2)에 놓입니다. 마지막 수신 후 1.5초가 지나면 다음 점검 때 지연 문구가 뜹니다.
- **집계 검사**　R1 선택 → 요청에 robot=R1 → JSON 4/5 → DOM 결과 4/5
- **분리 진단**　요청이 틀리면 이벤트 처리, JSON이 틀리면 집계, JSON만 맞으면 화면 상태부터 확인합니다.

![배포 형태의 화면 | 빌드 성공과 R1 결과 표시를 각각 검증하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/next.png)

배포 형태의 화면 | 빌드 성공과 R1 결과 표시를 각각 검증하세요.

## 미니 퀴즈

R1을 선택했습니다. 요청 URL에는 robot=R1이 있고, JSON에는 total 5와 successes 4가 있습니다. 화면에 전체 집계인 8/10이 계속 보인다면 어디를 먼저 살펴볼까요?

**풀이**　응답은 R1의 집계와 일치합니다. 응답을 summary에 저장하는 코드와 화면이 읽는 successes, total 값을 확인합니다.

## 실습

좌표 변환, 게이트웨이 중단, R1 집계 조회를 차례로 수행합니다. 각 실험에서 바꾼 입력과 기대한 결과, 실제 화면을 한 줄씩 짝지어 기록합니다.

**관제 실행**　labs에서 세 터미널을 열고 npm run gateway, npm run web, npm run desktop을 실행하세요. 모의 상태에서 먼저 확인한 뒤 ROS 2 Lyrical 셸에서 /odom의 frame_id와 발행 상태를 기록합니다.

**집계 실행**　labs 웹 서버를 종료하고 API 서버를 실행하세요. fullstack/web에서 npm ci 후 NEXT_PUBLIC_API_ORIGIN=http://localhost:8000 npm run dev를 실행하고 http://localhost:3000을 여세요.

## 관련 자료

**강의 범위**　통합 PPT 30–55쪽　·　**제출물**　좌표·끊김·집계 인수 시험 기록

[통합 PPT 열기](https://github.com/SpartaPA/ch3-robotops-fullstack/blob/main/lessons/CH3_Digital_Twin_RobotOps.pptx)

**연구와 적용**　[Macenski 외, ROS 2 아키텍처](https://arxiv.org/abs/2211.07752). 관측을 발행자와 구독자로 나눴을 때 한쪽을 모의 데이터로 교체할 수 있는 이유를 설명하세요.

## 질문사항

실습 중 예상과 다른 결과가 나왔다면, 사용한 입력과 관찰한 결과를 함께 적어 주세요.
