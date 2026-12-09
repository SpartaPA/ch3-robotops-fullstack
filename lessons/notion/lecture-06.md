# 06강 컨테이너와 클라우드 배포

## 학습 목표

- 컨테이너 실행, CI 검사, 공개 서비스 배포를 각각 어떻게 확인하는지 설명합니다.
- 커밋 ID와 공개 응답을 대조해 배포와 복구를 확인합니다.

## 목차

들어가며 · 배포된 서비스에서도 같은 응답을 확인합니다 · 미니 퀴즈 · 실습 · 관련 자료 · 질문사항

## 들어가며

GitHub에는 초록색 체크가 떴는데 학생이 연 공개 주소에는 어제의 제목이 보입니다. 어느 버전이 실제로 서비스 중인지 확인하려면 무엇을 대조해야 할까요? 같은 커밋을 로컬 실행부터 배포까지 추적합니다.

## 1. 배포된 서비스에서도 같은 응답을 확인합니다

각 단계의 성공 조건은 다릅니다. 실행 중인 컨테이너가 올바른 응답을 보장하지 않고, CI 통과가 배포 완료를 보장하지 않습니다. 같은 커밋의 공개 서비스에서 학생이 직접 재현한 URL, 응답, 화면과 되돌림 결과를 제출하세요.

- **컨테이너**　console이 Up인지 확인한 뒤 /healthz, /api/summary?robot=R1, /를 요청합니다.
- **CI**　PR에서 컨테이너를 빌드하고 제목 문구와 R1 응답을 검사합니다.
- **CD**　화면 제목 끝에 (v2)를 붙입니다. main 검사와 배포의 커밋 ID, 공개 화면을 대조합니다.

![Docker 실행 화면 | 컨테이너 상태와 HTTP 응답을 구분해 확인하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/docker.png)

Docker 실행 화면 | 컨테이너 상태와 HTTP 응답을 구분해 확인하세요.

![GitHub Actions 실제 로그 | R1의 두 집계값을 비교하는 단계를 찾으세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/actions.png)

GitHub Actions 실제 로그 | R1의 두 집계값을 비교하는 단계를 찾으세요.

![Render 공식 예시 화면 | 개인 서비스의 실제 배포 결과는 본인 화면에서 확인하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/render.png)

Render 공식 예시 화면 | 개인 서비스의 실제 배포 결과는 본인 화면에서 확인하세요.

## 배포 실험 · 코드 변경 한 건을 실행 중인 서비스까지 추적하기

### 파일이 실행 환경으로 옮겨 가는 과정

저장소 루트의 compose.yaml은 어떤 빌드 설정을 사용할지와 호스트에 공개할 포트를 정합니다. fullstack/Dockerfile은 이미지 제작 순서입니다. 첫 단계의 Node 환경은 잠금 파일로 패키지를 설치하고 Next.js 화면을 정적 파일로 빌드합니다. 두 번째 단계의 Python 환경은 FastAPI와 작업 데이터를 설치하고 앞 단계의 out을 site로 복사합니다. 실행할 때는 Uvicorn 한 프로세스가 API와 정적 화면을 같은 출처에서 제공합니다.

| 산출물 | 생성 시점 | 관찰 위치 |
|---|---|---|
| 정적 HTML·JS | npm run build | Node 빌드 단계의 /web/out |
| 실행 이미지 | docker compose build | docker compose images |
| 컨테이너 | docker compose up | docker compose ps 및 logs |
| 사용자 응답 | 실제 HTTP 요청 | 응답 코드, HTML 제목, JSON 숫자 |

**예측 문제**　브라우저의 텍스트를 바꾼 뒤 기존 컨테이너를 재시작만 하면 새 화면이 보일까요? 이 예제는 빌드 결과를 이미지 안에 복사합니다. 소스를 다시 빌드하고 새 이미지로 컨테이너를 교체해야 변경이 반영됩니다. 이미지와 실행 인스턴스를 구분하면 ‘내 컴퓨터에서는 바뀌었는데 배포본은 그대로’인 현상을 설명할 수 있습니다.

### 포트와 기동 상태를 구분합니다

컨테이너 안의 프로세스가 수신하는 포트와 호스트가 공개하는 포트는 서로 다른 경계입니다. Uvicorn은 컨테이너의 네트워크 인터페이스에서 요청을 받습니다. 로컬에서는 Compose가 포트를 연결하고, 클라우드에서는 플랫폼이 제공한 PORT에 프로세스가 바인딩됩니다. 브라우저에서 localhost는 브라우저가 실행 중인 컴퓨터를 가리킵니다. 학생 PC에서 공개 서비스에 접근할 때는 배포 주소를 써야 합니다.

```bash
docker compose up -d --build
docker compose ps
docker compose logs --tail=30
curl -fsS http://localhost:8000/healthz
curl -fsS 'http://localhost:8000/api/summary?robot=R1'
```

healthz가 ok이면 경로가 응답한다는 증거입니다. 이어서 R1의 total 5와 successes 4를 확인하고, 브라우저에서는 R1 선택 후 표시가 일치하는지 대조하세요. 프로세스 기동, API 의미, 화면 상호작용은 각각 다른 시험입니다.

### CI 로그에서 실패의 범위를 좁힙니다

GitHub Actions의 수업 워크플로는 코드를 체크아웃하고 Compose로 빌드·기동한 뒤 상태 확인, HTML 제목 확인, R1 응답 비교를 실행합니다. 첫 요청에는 재시도가 있어 기동 직후의 짧은 대기를 흡수합니다. R1 비교는 JSON을 파싱한 뒤 두 정수를 검사하므로 공백이나 키 순서가 달라도 동작합니다. 마지막 정리는 성공과 실패 양쪽에서 실행됩니다.

**포크에서 비교 실험**　R1의 성공 한 건만 실패로 바꾼 PR을 만드세요. 빌드는 여전히 성공할 수 있고 healthz도 응답합니다. 기존 계약이 4건을 기대하므로 마지막 비교에서 실패해야 합니다. 로그에서 처음 실패한 단계와 실제 응답을 적으세요. 오류가 데이터인지 코드인지 판정하기 전에 해당 데이터 변경이 요구사항에 맞는지도 확인해야 합니다.

### CD에서는 무엇이 추가로 검증될까요?

이 저장소의 render.yaml은 Docker 빌드 문맥, Dockerfile 경로, 상태 확인 경로와 checksPass 조건을 선언합니다. Blueprint로 연결한 서비스에서 해당 설정이 적용되는지 확인하세요. PR 검사 통과, main에 병합된 커밋, Render 배포 이벤트에 표시된 커밋을 순서대로 기록합니다. 배포 이벤트가 성공하면 공개 주소의 /healthz와 R1 응답을 다시 조회합니다. CI의 로컬 컨테이너와 클라우드의 실행 인스턴스는 서로 다른 환경입니다.

### 장애 분류와 되돌림 실험

| 관찰 | 다음 확인 | 판단 근거 |
|---|---|---|
| 빌드 중 npm ci 실패 | package.json과 잠금 파일 | 실행 전에 의존성 설치가 중단되었습니다. |
| 컨테이너가 곧바로 종료 | 시작 명령과 첫 예외 로그 | 포트 공개 전 프로세스가 종료될 수 있습니다. |
| healthz는 성공, R1 집계 오류 | 이미지 안의 jobs.json과 필터 | 서버 도달 이후의 데이터 문제를 검사합니다. |
| 배포 성공, 화면 문구가 예전 값 | 배포 SHA와 브라우저가 받은 HTML | 다른 커밋 또는 캐시 응답인지 구분합니다. |

연습용 포크에서 화면 제목에 식별 가능한 변경을 넣고 배포하세요. 변경을 되돌리는 커밋을 만든 뒤 다시 배포해 제목이 복구되는지 확인합니다. **제출물**은 변경과 복구의 커밋 ID, CI 실행 기록, 두 배포의 공개 응답, 첫 실패 지점을 설명하는 짧은 기록입니다. 실습 종료 후 로컬 자원은 docker compose down으로 정리하세요.

## 미니 퀴즈

컨테이너가 Up이고 GitHub 검사도 통과했습니다. 이 두 기록만으로 공개 주소에서 새 버전이 실행 중임을 확인할 수 있을까요?

**풀이**　Render에서 완료된 배포의 커밋 ID를 main의 검사 대상과 대조하고, 공개 주소에서 변경한 제목과 R1의 집계값을 직접 확인합니다.

## 실습

로컬 컨테이너에서 R1 응답을 확인한 뒤 PR에서 검사 실패와 복구를 재현합니다. 배포 전후의 커밋 ID, 공개 화면, 되돌림 결과를 함께 기록합니다.

**로컬 검사**　개발 서버를 종료한 뒤 저장소 루트에서 docker compose up -d --build를 실행하세요. localhost:8000에서 R1을 선택하고 검사를 마치면 docker compose down으로 종료하세요.

**실패 재현**　포크의 PR에서 R1 성공 작업 한 건을 failed로 바꾸세요. CI가 성공 4건을 기대하는데 실제 값이 3건이면 실패합니다. 원래 데이터를 복구하고 같은 PR에서 검사가 통과하는지 보세요.

**배포와 복구**　Render Blueprint에 포크의 main을 연결하세요. (v2)를 붙이는 PR을 병합한 뒤 배포 커밋을 확인하고, (v2)를 지우는 PR로 복구하세요.

## 관련 자료

**강의 범위**　통합 PPT 73–83쪽　·　**제출물**　검사·배포·되돌림 커밋 기록

[통합 PPT 열기](https://github.com/SpartaPA/ch3-robotops-fullstack/blob/main/lessons/CH3_Digital_Twin_RobotOps.pptx)

[실제 CI 실행 기록](https://github.com/SpartaPA/ch3-robotops-fullstack/actions/runs/48252017374) · [Render 공식 배포 문서](https://render.com/docs/deploys)

## 질문사항

실습 중 예상과 다른 결과가 나왔다면, 사용한 입력과 관찰한 결과를 함께 적어 주세요.
