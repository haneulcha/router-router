# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

라우터 라이브러리 개발 프로젝트 - 웹의 핵심 요소인 라우터를 직접 구현하면서 학습하는 프로젝트입니다.
기초부터 차근차근 구현하여 라우터의 원리를 이해하고, tanstack-router, granite 등을 참고합니다.

## Principles

하나의 커리큘럼을 구성하는 식으로 프로젝트를 진행하며, 학습에 중요한 분기점과 단계마다 이를 별도의 파일에 기록합니다.

## Development Commands

```bash
# 의존성 설치
npm install

# 개발 모드 (TypeScript 컴파일 watch)
npm run dev

# 빌드
npm run build

# 테스트 실행
npm test

# 테스트 watch 모드
npm run test:watch

# 린트 검사
npm run lint

# 린트 자동 수정
npm run lint:fix

# 타입 체크
npm run typecheck
```

## Project Structure

```
src/
├── index.ts          # 메인 진입점
├── types.ts          # 타입 정의
├── router.ts         # 핵심 라우터 클래스
├── route.ts          # 라우트 관련 로직
└── utils/            # 유틸리티 함수들

tests/                # 테스트 파일들
examples/             # 사용 예제들
```

## Core Features to Implement

### 기본 원리
- History API (pushState, popstate)
- URL 파싱과 매칭
- 브라우저 네비게이션 이벤트 처리

### 고급 기능들
- File-based routing (파일 시스템 기반 라우트 생성)
- Type-safe 라우팅 (TypeScript 타입 추론)
- Route parameters와 query strings
- Nested routing
- Route guards/middleware
- Code splitting과 lazy loading

## Development Guidelines

- TypeScript strict 모드 사용
- 모든 주요 기능에 대한 테스트 작성
- 타입 안전성을 최우선으로 고려
- 브라우저 호환성 확인 (ES2020+)

