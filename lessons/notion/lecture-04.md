# 04강 관제 시스템 통합

**강의 범위**　통합 PPT 30–55쪽　·　**제출물**　좌표·끊김·집계 인수 시험 기록

## 모델 명세와 화면을 연결하기

이제 앞 단원에서 만든 명세와 각각 검증한 구현을 연결합니다. 관제 앱은 labs에서, 집계 앱은 fullstack에서 실행합니다. 집계 API가 /odom을 읽는 구조가 아닙니다. 한 앱의 성공 화면이 다른 경로의 연결까지 증명하지 않으므로 경로마다 별도 인수 기준을 둡니다.

- **관제 경로**　/odom 또는 모의 좌표 → Node.js → WebSocket → React → 장면의 로봇
- **집계 경로**　화면 선택 → HTTP → FastAPI → JSON → 결과 문구
- **구분**　위치는 연속 관측값이다. 작업 실적은 jobs.json의 기록을 선택 조건으로 집계한 값이다.

![React 공식 문서 그림 | 응답 저장, 렌더, DOM 반영의 순서를 확인하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/react.png)

React 공식 문서 그림 | 응답 저장, 렌더, DOM 반영의 순서를 확인하세요.

## 연결 오류가 생긴 지점 찾기

고정 입력으로 성공한 단위가 실제 연결에서도 같은 출력을 내는지 검사합니다. 관제 화면의 ROS 입력에는 배터리가 없으므로 미수신으로 표시하는 것이 정상입니다. 숫자 0을 보내면 실제 값 0으로 표시되어야 합니다. 집계 화면에서는 R1과 R2의 결과가 같으므로 요청 URL도 기록하세요.

- **관제 검사**　ROS (x,y)=(1,2) → 장면 (x,z)=(1,−2). 게이트웨이를 멈추면 1.5초 후 지연 표시.
- **집계 검사**　R1 선택 → 요청에 robot=R1 → JSON 4/5 → DOM 결과 4/5
- **분리 진단**　요청이 틀리면 이벤트 처리, JSON이 틀리면 집계, JSON만 맞으면 화면 상태부터 확인한다.

![배포 형태의 화면 | 빌드 성공과 R1 결과 표시를 각각 검증하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/next.png)

배포 형태의 화면 | 빌드 성공과 R1 결과 표시를 각각 검증하세요.

## 실습과 읽을 자료

**관제 실행**　labs에서 세 터미널을 열고 npm run gateway, npm run web, npm run desktop을 실행하세요. 모의 상태에서 먼저 확인한 뒤 ROS 2 Lyrical 셸에서 /odom의 frame_id와 발행 상태를 기록합니다.

**집계 실행**　labs 웹 서버를 종료하고 API 서버를 실행하세요. fullstack/web에서 npm ci 후 NEXT_PUBLIC_API_ORIGIN=http://localhost:8000 npm run dev를 실행하고 http://localhost:3000을 여세요.

**연구와 적용**　[Macenski 외, ROS 2 아키텍처](https://arxiv.org/abs/2211.07752). 관측을 발행자와 구독자로 나눴을 때 한쪽을 모의 데이터로 교체할 수 있는 이유를 설명하세요.
