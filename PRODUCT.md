# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **제조사 IT·DX 담당자 (주 사용자):** 스마트팩토리, 데이터 연계, WMS, 설비·환경·안전 관제 도입을 검토하는 실무자와 팀장. 솔루션이 자기 현장에 맞는지, 이 회사가 해낼 수 있는지 판단하려고 사이트를 본다.
- **대형 SI·컨설팅사:** 함께 프로젝트를 수행하거나 일을 맡길 협력사를 찾는 PM과 구매 담당자. 실적과 협력 이력을 확인한다.
- **제조사 경영진:** 투자 결정을 앞두고 회사의 신뢰도, 업력, 실적을 확인한다.
- **채용 지원자:** 입사를 검토하며 회사를 알아보는 개발자와 컨설턴트.

## Product Purpose

주식회사 리슬(RHISTLE)의 공식 회사 웹사이트(www.rhistle.com). 회사와 자체 솔루션 3종을 소개하고 방문자를 상담으로 연결한다. 성공은 **문의하기 폼 제출**이다. 소개서 PDF 다운로드와 전화·메일 연락은 그다음 경로다.

## Positioning

리슬은 다음 네 가지를 한 회사 안에서 함께 갖춘다.

1. **자체 솔루션 3종:** CoreCode(로우코드 기반 통합 데이터 인터페이스), Nexumm LX(창고 관리 시스템 WMS), Nexumm VX(설비·환경·안전 통합 관제와 디지털 트윈)를 직접 만들고 공급한다.
2. **현장 설비부터 IT까지:** OT/IT/AT를 컨설팅부터 시스템 구축까지 통합해서 수행한다.
3. **대형 SI와의 실적:** LG CNS 협력업체(2022), LS티라유텍 전략적 제휴(2023) 등 대형 SI와 함께한 이력과, 400+ 솔루션 구축, 50+ 고객사, 220+ 프로젝트 완료 실적이 있다.
4. **제조 업종 전문성:** 반도체·디스플레이, 2차전지, 바이오·제약·식품 등 업종별 현장 경험이 있다.

## Operating Context

- 방문자는 대부분 업무 중에 데스크톱으로 사이트를 보고, 소개서를 내려받아 내부 보고에 쓴다. 모바일 방문도 지원해야 한다.
- 한국어가 기본이고 영어를 지원한다(next-intl, `ko`/`en`).
- 문의는 서버 액션으로 메일이 발송된다(카테고리, 이름, 회사, 연락처, 이메일, 내용).
- 회사 연락처: 02-3018-5114, contact@rhistle.com, 서울 서초구 바우뫼로 160 현산빌딩 2층.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS 4, shadcn/ui(Base UI, base-rhea).
- `src/components/ui/*`와 `src/app/globals.css`는 사용자가 직접 관리한다. 디자인 작업에서 수정하지 않는다.
- 다크 모드는 지원하지 않는다(테마 전환 제거, 라이트 테마 고정).
- 페이지: 홈, 회사소개, 문의하기, CoreCode, Nexumm LX, Nexumm VX. 블로그는 외부 링크다.

## Brand Commitments

- 회사명: 주식회사 리슬 / RHISTLE. 사명의 뜻은 "리(利)롭게, 슬기롭게"이며, 2025년에 상호를 변경했다.
- 로고타입: "RHISTLE"을 Audiowide 서체로 표기한다.
- **브랜드 블루 #1428a0은 사이트에 쓰지 않는다.** 강조색은 globals.css의 `primary` 토큰을 따르고, 중립색은 shadcn zinc다. (2026-12-03 결정)
- 제품명: CoreCode(CoreCode Suite), Nexumm(Next Momentum & Matrix) Platform, Nexumm LX, Nexumm VX.

## Evidence on Hand

- 연혁 2005~2025: `messages/*.json`의 `history`
- 실적 수치(400+ / 50+ / 220+): `home.stats`
- 성공 사례 3건(스마트팩토리 컨설팅, WMS 구축 등): `home.business`. 고객사명은 익명(예: "A 제조사")이다.
- 파트너·협력사 로고 8개: `public/image`(현대오토에버, LG CNS, 포스코ICT, 삼성SDS, SK C&C, LS티라유텍, KPMG, PwC)
- 인증 마크 3개: GS, INNOBIZ, KIBO
- 소개서 PDF 4종(회사, CoreCode, Nexumm LX, Nexumm VX): `public/pdf`
- 홈 히어로 영상 `public/hero.mp4`, 페이지 대표 사진(company, contact, corecode, nexumm), CoreCode 다이어그램 3장
- **없는 것:** 고객 추천사, 실제 제품 화면 캡처(LX·VX), 실명 사례 상세, 가격 정보. 이런 내용은 지어내지 않는다.

## Product Principles

1. **검증된 사실이 설득한다.** 연혁, 수치, 협력 이력, 업종 경험을 앞세우고 과장된 수식어는 쓰지 않는다.
2. **현장의 언어로 말한다.** 방문자는 설비, 데이터, 물류를 다루는 실무자다. 무엇을 연결하고 해결하는지 구체적으로 보여 준다.
3. **모든 페이지는 문의로 이어진다.** 어느 페이지에서든 상담 요청 경로가 분명해야 한다.
4. **세 솔루션은 하나의 회사 이야기다.** 데이터 연계(CoreCode), 물류(LX), 관제(VX)가 현장부터 IT까지 통합하는 역량으로 묶여 보이게 한다.

## Accessibility & Inclusion

- WCAG 2.2 AA를 목표로 한다(대비 4.5:1, 키보드 조작, 모션 축소 설정 존중, 터치 대상 44px).
- 한국어 본문은 `break-keep`으로 단어 단위 줄바꿈한다.
