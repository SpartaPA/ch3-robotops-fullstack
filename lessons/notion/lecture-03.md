# 03강 백엔드 개발

## 학습 목표

- 로봇 ID를 바꾸어 API의 입력과 응답을 검증합니다.
- 한 번의 집계 조회와 연속적인 위치 구독의 차이를 설명합니다.

## 목차

들어가며 · 입력 조건에 따라 집계할 행이 달라집니다 · Swagger에서 응답 코드와 본문을 함께 확인합니다 · 작업 집계와 위치 구독은 데이터를 주고받는 방식이 다릅니다 · 미니 퀴즈 · 실습 · 관련 자료 · 질문사항

## 들어가며

작업 결과가 잘못 보이면 먼저 화면을 고쳐야 할까요? 화면을 열기 전에 서버가 어떤 답을 보내는지 확인하면 원인을 좁힐 수 있습니다. 같은 작업 목록에 세 가지 조회 조건을 적용해 봅니다.

## 1. 입력 조건에 따라 집계할 행이 달라집니다

백엔드의 책임은 입력과 데이터로부터 예측 가능한 응답을 만드는 것입니다. 로봇 이름이 비어 있으면 전체 행을 집계합니다. 목록에 없는 이름도 유효한 검색 조건이므로 이 예제는 정상 응답과 빈 집계를 반환합니다. 성공률은 분모가 0인 경우의 표시 정책이 추가로 필요합니다.

- **입력**　GET /api/summary와 선택적 robot 문자열
- **집계**　R1 작업 행만 선택하고 result가 ok인 행을 셉니다.
- **응답**　R1 → total 5, successes 4. 미등록 ID → 두 값 모두 0.

![수업 API의 실제 응답 | Code 200과 total 5, successes 4를 함께 읽으세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/swagger.png)

수업 API의 실제 응답 | Code 200과 total 5, successes 4를 함께 읽으세요.

## 2. Swagger에서 응답 코드와 본문을 함께 확인합니다

Uvicorn은 포트에서 HTTP 요청을 받아 앱에 전달합니다. FastAPI는 경로와 메서드에 맞는 함수를 호출하고 반환값을 JSON으로 직렬화합니다. 학생이 만든 프런트엔드를 끈 상태에서 API를 검사하세요. HTTP 200만으로는 집계가 옳은지 알 수 없으므로 응답 본문까지 대조합니다.

- **준비**　저장소 루트에서 가상환경을 활성화하고 fullstack/api/requirements.txt를 설치합니다.
- **실행**　uvicorn fullstack.api.main:app --reload 후 localhost:8000/docs를 엽니다.
- **통과 기준**　Swagger에서 robot을 빈 값, R1, R9로 바꿔 총 작업 수 10, 5, 0을 재현합니다.

## 3. 작업 집계와 위치 구독은 데이터를 주고받는 방식이 다릅니다

조회 응답은 현재 선택과 짝을 이루고, 상태 스트림은 동일 연결에서 여러 메시지를 전달합니다. 위치 예제는 연결별 seq로 역순·중복을 가려냅니다. 재연결 뒤에는 게이트웨이의 번호가 작아질 수 있어 이전 연결과 기준을 분리합니다. 두 인터페이스는 서로 다른 실습 서비스를 담당합니다.

- **HTTP 조회**　선택한 로봇의 집계가 필요할 때 요청 한 건과 응답 한 건을 주고받습니다.
- **상태 구독**　게이트웨이가 새 위치를 받을 때 열린 WebSocket 연결에 다음 메시지를 보냅니다.
- **설계 과제**　작업 통계와 위치 관측 각각에 맞는 방식을 정하고 재접속 때 필요한 상태를 적습니다.

## 미니 퀴즈

등록되지 않은 R9를 조회했는데 HTTP 200이 돌아왔습니다. R9에 성공한 작업이 있다는 뜻일까요?

**풀이**　200은 서버가 요청을 정상적으로 처리했다는 뜻입니다. 일치하는 행이 없어 total과 successes가 모두 0입니다.

## 실습

프런트엔드를 끈 상태에서 아래 명령으로 API를 실행합니다. /docs에서 robot을 비운 경우, R1, R9의 응답을 각각 저장하고 요청값과 작업 수를 한 표에 정리합니다.

**실행 순서**

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r fullstack/api/requirements.txt
uvicorn fullstack.api.main:app --reload
```

**응답 예측**　빈 값은 8/10, R1은 4/5, R9는 0/0건입니다. 0/0은 작업 수와 성공 건수가 각각 0이라는 뜻이며 성공률은 정의할 수 없습니다.

## 관련 자료

**강의 범위**　통합 PPT 20–29쪽　·　**제출물**　집계 응답 3개와 상태 메시지 계약

[통합 PPT 열기](https://github.com/SpartaPA/ch3-robotops-fullstack/blob/main/lessons/CH3_Digital_Twin_RobotOps.pptx)

[FastAPI 쿼리 매개변수](https://fastapi.tiangolo.com/tutorial/query-params/)

## 질문사항

실습 중 예상과 다른 결과가 나왔다면, 사용한 입력과 관찰한 결과를 함께 적어 주세요.
