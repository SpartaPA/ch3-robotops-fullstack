# CH3 로봇 관제 풀스택 실습

[통합 강의 PPT 다운로드](https://github.com/SpartaPA/ch3-robotops-fullstack/raw/refs/heads/main/lessons/CH3_Digital_Twin_RobotOps.pptx)

모듈 ④는 1–4강, 모듈 ⑤는 5–6강입니다. 프런트엔드와 백엔드를 각각 검증한 뒤 4강에서 처음 연결합니다.

| 강의 | PPT | 결과물 |
|---|---|---|
| [01강 디지털 트윈 모델링](lessons/notion/lecture-01.md) | 2–11쪽 | 자산 상태 명세와 위치 오차 계산 |
| [02강 프런트엔드 개발](lessons/notion/lecture-02.md) | 12–27쪽 | 로컬 상태 화면과 좌표 슬라이더 |
| [03강 백엔드 개발](lessons/notion/lecture-03.md) | 28–41쪽 | 집계 응답 3개와 상태 메시지 계약 |
| [04강 관제 시스템 통합](lessons/notion/lecture-04.md) | 42–71쪽 | 좌표·끊김·집계 인수 시험 기록 |
| [05강 RobotOps 운영 분석](lessons/notion/lecture-05.md) | 72–92쪽 | 운영 지표 요약표와 복구 사건 기록 |
| [06강 컨테이너와 클라우드 배포](lessons/notion/lecture-06.md) | 93–107쪽 | 검사·배포·되돌림 커밋 기록 |

부록은 108쪽부터 시작합니다. 아래 실행 예제는 통합 실습용입니다. 2강은 labs의 /practice와 /scene, 3강은 API의 /docs만 엽니다.

| 경로 | 수업 활동 |
| --- | --- |
| labs | 폴더에서 npm install 후 세 터미널로 npm run gateway, npm run web, npm run desktop 실행. node ops/report.js로 운영 지표 집계 |
| fullstack/web | React 선택 상태, Next.js App Router, 요청 취소 및 오류 표시 |
| fullstack/api | FastAPI 쿼리와 JSON 응답, 모의 작업 10건 |
| compose.yaml · fullstack/Dockerfile | Node 빌드 단계와 Python 실행 단계를 한 이미지로 구성 |
| .github/workflows/ci.yml · render.yaml | PR 통합 검사와 main 검사 통과 후 Render 배포 |

## 실행

저장소 루트에서 실행합니다.

~~~sh
docker compose up --build -d
curl http://localhost:8000/healthz
curl 'http://localhost:8000/api/summary?robot=R1'
~~~

브라우저에서 http://localhost:8000 을 열고 R1을 선택합니다. 전체 화면은 완료 8/10, R1 화면은 4/5입니다. 개발 모드에서는 터미널을 두 개 엽니다.

~~~sh
python3 -m venv .venv
source .venv/bin/activate
pip install -r fullstack/api/requirements.txt
uvicorn fullstack.api.main:app --reload
~~~

~~~sh
cd fullstack/web
npm ci
NEXT_PUBLIC_API_ORIGIN=http://localhost:8000 npm run dev
~~~

개발 화면은 http://localhost:3000 입니다. 두 실행 방식이 같은 8000 포트를 사용하므로 전환 전에 docker compose down 또는 Ctrl+C로 기존 서버를 종료하세요.

## 클라우드와 CI/CD

1. 저장소를 포크하고 GitHub Actions를 활성화합니다.
2. Render의 New → Blueprint에서 포크의 main을 선택합니다. 서비스명·요금제를 확인하고 적용합니다.
3. 브랜치를 만들어 화면 제목 ‘운반 작업 결과’ 끝에 (v2)를 붙이고 PR을 엽니다. CI가 기존 제목 문구를 찾으므로 이 부분은 유지합니다. Actions가 컨테이너 빌드, 정적 HTML, R1 집계 결과를 확인합니다.
4. 병합 후 main의 검사가 통과하면 Render가 배포합니다. Render와 GitHub의 SHA가 같은지, 서비스 URL에서 제목과 집계가 보이는지 확인합니다.
5. 되돌림 PR을 병합해 복구하고 실습 서비스는 정리합니다.

사진 및 영상의 출처는 각 교안의 사례 장표에 있습니다. [Render Blueprint 명세](https://render.com/docs/blueprint-spec) · [GitHub Actions](https://docs.github.com/actions)

[강의별 핵심 단어집](lessons/notion/glossary.md)
