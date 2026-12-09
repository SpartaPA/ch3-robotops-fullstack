# 05강 RobotOps 운영 분석

## 학습 목표

- 작업 기록으로 성공률·p95·성공당 비용을 계산합니다.
- 작업 ID로 재시도·재배정·승인 사건의 순서를 복원합니다.

## 목차

들어가며 · 운영 지표에서 개별 작업의 사건 기록으로 이동합니다 · 미니 퀴즈 · 실습 · 관련 자료 · 질문사항

## 들어가며

어제와 오늘의 성공률이 같아도 실패한 이유는 다를 수 있습니다. 열 건의 운반 작업을 먼저 숫자로 요약하고, 실패한 한 건을 골라 그 뒤에 어떤 조치가 이어졌는지 살펴봅니다.

## 1. 운영 지표에서 개별 작업의 사건 기록으로 이동합니다

성공률은 전체 작업의 경향을 요약하지만 어떤 작업이 왜 실패했는지는 설명하지 않습니다. jobs.json에서 실패 작업 ID를 찾고 audit.json에서 같은 ID를 따라가세요. 두 파일은 초기 결과와 모의 복구 과정을 각각 담으므로 복구기의 완료 사건이 초기 작업의 성공률을 소급해서 바꾸지는 않습니다.

- **지표**　성공률 8/10, 최근접 순위 p95 1000ms, 성공당 비용 20/8 = 2.5
- **사건**　T09는 재시도와 재배정, T10은 승인 보류 또는 승인 후 완료 경로를 따릅니다.
- **판정**　T08을 timeout 실패로 바꾸면 성공률 70%, timeout 2건이 됩니다.

![Amazon Proteus | 정지 장면을 보고 원인을 확정하기 전에 작업 기록을 찾으세요.](https://raw.githubusercontent.com/SpartaPA/ch3-robotops-fullstack/main/lessons/notion/proteus.png)

Amazon Proteus | 정지 장면을 보고 원인을 확정하기 전에 작업 기록을 찾으세요.

## 미니 퀴즈

T09가 재배정 후 완료됐습니다. 처음 계산한 작업 성공률 80%도 자동으로 달라질까요?

**풀이**　초기 결과는 jobs.json에, 복구 사건은 audit.json에 기록합니다. 최초 시도의 성공률과 복구 후 완료율은 집계하는 사건이 다릅니다.

## 실습

정상 입력에서 지표를 기록한 뒤 T08 한 건만 바꿔 다시 집계합니다. 성공률이 80%에서 70%로 바뀐 이유를 분자와 분모로 설명합니다.

**실행 순서**　labs에서 node ops/report.js → node ops/recovery.js를 실행하세요. audit.json을 보관하고 node ops/recovery.js --approve 결과와 비교합니다.

**지표의 분모**　성공률은 성공 건수 ÷ 전체 작업 수, 성공당 비용은 실패 비용을 포함한 총비용 ÷ 성공 건수입니다. 최근접 순위 p95는 오름차순에서 ceil(0.95 × 10)번째 값입니다.

**장애 주입**　labs/ops/jobs.json을 백업하고 T08의 result를 failed, reason을 timeout으로 바꾸세요. 집계 결과를 비교한 뒤 원본을 복원하세요.

## 관련 자료

**강의 범위**　통합 PPT 56–72쪽　·　**제출물**　운영 지표 요약표와 복구 사건 기록

[통합 PPT 열기](https://github.com/SpartaPA/ch3-robotops-fullstack/blob/main/lessons/CH3_Digital_Twin_RobotOps.pptx)

[Amazon Proteus 공식 영상](https://www.youtube.com/watch?v=AmmEbYkYfHY) · [로봇 플릿 관리 연구 리뷰](https://doi.org/10.1109/ACCESS.2025.3586564)

## 질문사항

실습 중 예상과 다른 결과가 나왔다면, 사용한 입력과 관찰한 결과를 함께 적어 주세요.
