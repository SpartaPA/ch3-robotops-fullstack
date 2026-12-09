# 06강 컨테이너와 클라우드 배포

**강의 범위**　통합 PPT 73–83쪽　·　**제출물**　검사·배포·되돌림 커밋 기록

## 배포된 서비스에서 같은 계약 검증하기

각 단계의 성공 조건은 다릅니다. 실행 중인 컨테이너가 올바른 응답을 보장하지 않고, CI 통과가 배포 완료를 보장하지 않습니다. 같은 커밋의 공개 서비스에서 학생이 직접 재현한 URL, 응답, 화면과 되돌림 결과를 제출하세요.

- **컨테이너**　console이 Up인지 확인한 뒤 /healthz, /api/summary?robot=R1, /를 요청한다.
- **CI**　PR에서 컨테이너를 빌드하고 제목 문구와 R1 응답을 검사한다.
- **CD**　화면 제목 끝에 (v2)를 붙인다. main 검사와 배포의 커밋 ID, 공개 화면을 대조한다.

![Docker 실행 화면 | 컨테이너 상태와 HTTP 응답을 구분해 확인하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/docker.png)

Docker 실행 화면 | 컨테이너 상태와 HTTP 응답을 구분해 확인하세요.

![GitHub Actions 실제 로그 | R1의 두 집계값을 비교하는 단계를 찾으세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/actions.png)

GitHub Actions 실제 로그 | R1의 두 집계값을 비교하는 단계를 찾으세요.

![Render 공식 예시 화면 | 개인 서비스의 실제 배포 결과는 본인 화면에서 확인하세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/render.png)

Render 공식 예시 화면 | 개인 서비스의 실제 배포 결과는 본인 화면에서 확인하세요.

## 실습과 읽을 자료

**로컬 검사**　개발 서버를 종료한 뒤 저장소 루트에서 docker compose up -d --build를 실행하세요. localhost:8000에서 R1을 선택하고 검사를 마치면 docker compose down으로 종료하세요.

**실패 재현**　포크의 PR에서 R1 성공 작업 한 건을 failed로 바꾸세요. CI가 성공 4건을 기대하는데 실제 값이 3건이면 실패합니다. 원래 데이터를 복구하고 같은 PR에서 검사가 통과하는지 보세요.

**배포와 복구**　Render Blueprint에 포크의 main을 연결하세요. (v2)를 붙이는 PR을 병합한 뒤 배포 커밋을 확인하고, (v2)를 지우는 PR로 복구하세요.

[실제 CI 실행 기록](https://github.com/SpartaPA/ch3-robotops-fullstack/actions/runs/48252017374) · [Render 공식 배포 문서](https://render.com/docs/deploys)
