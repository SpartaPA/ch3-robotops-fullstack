# 02강 프런트엔드 개발

**강의 범위**　통합 PPT 8–19쪽　·　**제출물**　로컬 상태 화면과 좌표 슬라이더

## 브라우저 안에서 선택 상태 바꾸기

이 페이지는 세 집계값을 자바스크립트 객체에 보관합니다. select 이벤트가 선택 문자열을 바꾸면 React가 다음 UI를 계산하고 DOM을 갱신합니다. 두 로봇의 숫자가 같아도 이름은 달라집니다. Network에서 api/summary로 필터링하여 화면 반응과 HTTP 요청이 독립적인 현상임을 확인하세요.

- **실행**　저장소의 labs에서 npm install 후 npm run web을 실행한다.
- **관찰**　http://127.0.0.1:3000/practice에서 전체 → R1 → R2를 선택한다.
- **통과 기준**　화면이 전체 8/10 → R1 4/5 → R2 4/5로 바뀐다. 선택에 따른 API 요청은 0건이다.

![Chrome 개발자 도구 | 화면 요소와 Elements의 노드를 대조하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/dom.png)

Chrome 개발자 도구 | 화면 요소와 Elements의 노드를 대조하세요.

## WebGL이 픽셀을 그리는 과정

WebGL은 브라우저가 GPU의 그래픽 파이프라인을 이용하는 API입니다. 정점 셰이더는 꼭짓점의 위치를 계산하고, 래스터화 단계가 삼각형을 프래그먼트로 바꿉니다. 프래그먼트 셰이더가 색을 계산하며 깊이 테스트는 앞뒤 가림을 결정합니다. 카메라만 옮겼을 때 화면상의 위치가 달라져도 물체의 모델 좌표는 같습니다.

- **입력**　정점은 물체의 점, 인덱스는 어떤 점을 이어 삼각형을 만들지 나타낸다.
- **변환**　꼭짓점을 모델 좌표에서 카메라가 보는 공간으로 옮기고 화면에 투영한다.
- **출력**　삼각형이 덮는 픽셀 후보에서 색과 깊이를 계산해 canvas에 그린다.

![/practice 실행 화면 | R2의 집계값은 코드에 저장한 로컬 입력입니다.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/frontend-state.png)

/practice 실행 화면 | R2의 집계값은 코드에 저장한 로컬 입력입니다.

## Three.js로 장면과 카메라 구분하기

Three.js는 장면, 카메라, 재질과 렌더러를 객체로 다루는 라이브러리입니다. 예제는 같은 Mesh의 position을 바꾸고 renderer.render(scene, camera)를 호출합니다. 먼저 입력값을 고정하고 카메라만 바꾼 화면을 비교한 뒤, 카메라를 고정하고 입력값만 바꾸세요. 이 실습에는 센서 입력이나 API 서버가 필요하지 않습니다.

- **장면**　Mesh는 기하 형상과 재질을 묶는다. Scene에 Mesh를 추가한다.
- **실행**　같은 개발 서버의 /scene에서 슬라이더를 −2m에서 +2m로 옮긴다.
- **통과 기준**　카메라와 격자는 고정되고 상자만 이동한다. 좌표의 입력은 슬라이더 하나다.

![/scene 실행 화면 | 슬라이더를 옮겨 상자의 x좌표만 바꾸세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/frontend-scene.png)

/scene 실행 화면 | 슬라이더를 옮겨 상자의 x좌표만 바꾸세요.

## 실습과 읽을 자료

**두 결과 비교**　전체 → R1을 고르면 이름과 집계값이 모두 바뀝니다. R1 → R2에서는 이름만 바뀝니다. Elements에서 바뀐 텍스트를 찾고 Network에서 집계 API 요청이 발생하는지 확인하세요.

[React 렌더와 커밋](https://react.dev/learn/render-and-commit) · [Three.js 기본 구조](https://threejs.org/manual/en/fundamentals.html)
