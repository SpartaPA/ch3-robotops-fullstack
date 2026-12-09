# 02강 프런트엔드 개발

## 학습 목표

- 선택 이벤트가 React 상태를 거쳐 DOM에 반영되는 과정을 설명합니다.
- 카메라를 고정하고 입력 좌표에 따른 3D 물체의 움직임을 확인합니다.

## 목차

들어가며 · 선택한 로봇의 이름이 화면에 반영됩니다 · WebGL은 삼각형을 화면의 픽셀로 바꿉니다 · Three.js에서 장면과 카메라를 구분합니다 · 미니 퀴즈 · 실습 · 관련 자료 · 질문사항

## 들어가며

R1과 R2는 모두 다섯 건 중 네 건을 완료했습니다. 선택을 바꾸어도 숫자는 그대로입니다. 화면이 정상적으로 갱신됐는지 확인하려면 어디를 보면 될까요? 이번에는 브라우저에 저장한 데이터만 사용합니다.

## 1. 선택한 로봇의 이름이 화면에 반영됩니다

이 페이지는 세 집계값을 자바스크립트 객체에 보관합니다. select 이벤트가 선택 문자열을 바꾸면 React가 다음 UI를 계산하고 DOM을 갱신합니다. 두 로봇의 숫자가 같아도 이름은 달라집니다. Network에서 api/summary로 필터링하여 화면 반응과 HTTP 요청이 독립적인 현상임을 확인하세요.

- **실행**　저장소의 labs에서 npm install 후 npm run web을 실행합니다.
- **관찰**　http://127.0.0.1:3000/practice에서 전체 → R1 → R2를 선택합니다.
- **통과 기준**　화면이 전체 8/10 → R1 4/5 → R2 4/5로 바뀝니다. 선택에 따른 API 요청은 0건입니다.

![Chrome 개발자 도구 | 화면 요소와 Elements의 노드를 대조하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/dom.png)

Chrome 개발자 도구 | 화면 요소와 Elements의 노드를 대조하세요.

## 2. WebGL은 삼각형을 화면의 픽셀로 바꿉니다

WebGL은 브라우저가 GPU의 그래픽 파이프라인을 이용하는 API입니다. 정점 셰이더는 꼭짓점의 위치를 계산하고, 래스터화 단계가 삼각형을 프래그먼트로 바꿉니다. 프래그먼트 셰이더가 색을 계산하며 깊이 테스트는 앞뒤 가림을 결정합니다. 카메라만 옮겼을 때 화면상의 위치가 달라져도 물체의 모델 좌표는 같습니다.

- **입력**　정점은 물체의 점, 인덱스는 어떤 점을 이어 삼각형을 만들지 나타냅니다.
- **변환**　꼭짓점을 모델 좌표에서 카메라가 보는 공간으로 옮기고 화면에 투영합니다.
- **출력**　삼각형이 덮는 픽셀 후보에서 색과 깊이를 계산해 canvas에 그립니다.

![/practice 실행 화면 | R2의 집계값은 코드에 저장한 로컬 입력입니다.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/frontend-state.png)

/practice 실행 화면 | R2의 집계값은 코드에 저장한 로컬 입력입니다.

## 3. Three.js에서 장면과 카메라를 구분합니다

Three.js는 장면, 카메라, 재질과 렌더러를 객체로 다루는 라이브러리입니다. 예제는 같은 Mesh의 position을 바꾸고 renderer.render(scene, camera)를 호출합니다. 먼저 입력값을 고정하고 카메라만 바꾼 화면을 비교한 뒤, 카메라를 고정하고 입력값만 바꾸세요. 이 실습에는 센서 입력이나 API 서버가 필요하지 않습니다.

- **장면**　Mesh는 기하 형상과 재질을 묶습니다. Scene에 Mesh를 추가합니다.
- **실행**　같은 개발 서버의 /scene에서 슬라이더를 −2m에서 +2m로 옮깁니다.
- **통과 기준**　카메라와 격자는 고정되고 상자만 이동합니다. 좌표의 입력은 슬라이더 하나입니다.

![/scene 실행 화면 | 슬라이더를 옮겨 상자의 x좌표만 바꾸세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/frontend-scene.png)

/scene 실행 화면 | 슬라이더를 옮겨 상자의 x좌표만 바꾸세요.

## 미니 퀴즈

R1에서 R2로 바꾼 뒤에도 4/5가 보입니다. 이때 브라우저가 선택을 처리했는지 확인할 수 있는 두 가지 단서는 무엇일까요?

**풀이**　선택 상자의 값과 결과 문구의 로봇 이름을 확인합니다. 두 곳에 R2가 표시되면 숫자가 같아도 선택은 바뀐 것입니다.

## 실습

/practice에서 전체·R1·R2의 결과 문구를 기록합니다. /scene에서는 카메라를 고정한 채 슬라이더만 움직여 두 장면을 비교합니다.

**두 결과 비교**　전체 → R1을 고르면 이름과 집계값이 모두 바뀝니다. R1 → R2에서는 이름만 바뀝니다. Elements에서 바뀐 텍스트를 찾고 Network에서 집계 API 요청이 발생하는지 확인하세요.

## 관련 자료

**강의 범위**　통합 PPT 8–19쪽　·　**제출물**　로컬 상태 화면과 좌표 슬라이더

[통합 PPT 열기](https://github.com/SpartaPA/ch3-robotops-fullstack/blob/main/lessons/CH3_Digital_Twin_RobotOps.pptx)

[React 렌더와 커밋](https://react.dev/learn/render-and-commit) · [Three.js 기본 구조](https://threejs.org/manual/en/fundamentals.html)

## 질문사항

실습 중 예상과 다른 결과가 나왔다면, 사용한 입력과 관찰한 결과를 함께 적어 주세요.
