# 03강 백엔드 개발

**강의 범위**　통합 PPT 20–29쪽　·　**제출물**　집계 응답 3개와 상태 메시지 계약

## API 계약부터 정의하기

백엔드의 책임은 입력과 데이터로부터 예측 가능한 응답을 만드는 것입니다. 로봇 이름이 비어 있으면 전체 행을 집계합니다. 목록에 없는 이름도 유효한 검색 조건이므로 이 예제는 정상 응답과 빈 집계를 반환합니다. 성공률은 분모가 0인 경우의 표시 정책이 추가로 필요합니다.

- **입력**　GET /api/summary와 선택적 robot 문자열
- **집계**　R1 작업 행만 선택하고 result가 ok인 행을 센다.
- **응답**　R1 → total 5, successes 4. 미등록 ID → 두 값 모두 0.

![수업 API의 실제 응답 | Code 200과 total 5, successes 4를 함께 읽으세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/swagger.png)

수업 API의 실제 응답 | Code 200과 total 5, successes 4를 함께 읽으세요.

## 화면 없이 API 검증하기

Uvicorn은 포트에서 HTTP 요청을 받아 앱에 전달합니다. FastAPI는 경로와 메서드에 맞는 함수를 호출하고 반환값을 JSON으로 직렬화합니다. 학생이 만든 프런트엔드를 끈 상태에서 API를 검사하세요. HTTP 200만으로는 집계가 옳은지 알 수 없으므로 응답 본문까지 대조합니다.

- **준비**　저장소 루트에서 가상환경을 활성화하고 fullstack/api/requirements.txt를 설치한다.
- **실행**　uvicorn fullstack.api.main:app --reload 후 localhost:8000/docs를 연다.
- **통과 기준**　Swagger에서 robot을 빈 값, R1, R9로 바꿔 총 작업 수 10, 5, 0을 재현한다.

## 조회와 스트리밍의 수명 비교

조회 응답은 현재 선택과 짝을 이루고, 상태 스트림은 동일 연결에서 여러 메시지를 전달합니다. 위치 예제는 연결별 seq로 역순·중복을 가려냅니다. 재연결 뒤에는 게이트웨이의 번호가 작아질 수 있어 이전 연결과 기준을 분리합니다. 두 인터페이스는 서로 다른 실습 서비스를 담당합니다.

- **HTTP 조회**　선택한 로봇의 집계가 필요할 때 요청 한 건과 응답 한 건을 주고받는다.
- **상태 구독**　게이트웨이가 새 위치를 받을 때 열린 WebSocket 연결에 다음 메시지를 보낸다.
- **설계 과제**　작업 통계와 위치 관측 각각에 맞는 방식을 정하고 재접속 때 필요한 상태를 적는다.

## 실습과 읽을 자료

**실행 순서**

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r fullstack/api/requirements.txt
uvicorn fullstack.api.main:app --reload
```

**응답 예측**　빈 값은 8/10, R1은 4/5, R9는 0/0건입니다. 0/0은 작업 수와 성공 건수가 각각 0이라는 뜻이며 성공률은 정의할 수 없습니다.

[FastAPI 쿼리 매개변수](https://fastapi.tiangolo.com/tutorial/query-params/)
