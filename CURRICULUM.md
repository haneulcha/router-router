# 라우터 라이브러리 학습 커리큘럼

라우터의 핵심 원리를 단계별로 학습하고 구현하는 커리큘럼입니다.

## 📚 학습 목표

웹 라우터의 동작 원리를 이해하고, 타입 안전한 라우터 라이브러리를 직접 구현합니다.
tanstack-router, granite 등의 오픈소스 라우터를 참고하여 현대적인 패턴을 학습합니다.

## 🎯 학습 단계

### 1단계: 기본 URL 파싱 및 매칭 구현 ⭐
**목표**: URL을 파싱하고 경로를 매칭하는 기본 기능 구현

**구현할 기능**:
- URL을 파싱하여 경로(pathname)와 쿼리 파라미터 분리
- 단순한 경로 매칭 알고리즘 구현
- 기본적인 라우트 정의 및 매칭

**예시**:
```typescript
// URL: "https://example.com/users?page=1&sort=name"
// → pathname: "/users", query: { page: "1", sort: "name" }

// 라우트 매칭: "/users" → "/users" (정확히 일치)
```

**학습 포인트**:
- URL 구조 이해
- 정규식 기반 매칭
- 기본적인 라우터 아키텍처

---

### 2단계: History API 기반 네비게이션 구현
**목표**: 브라우저의 History API를 활용한 SPA 네비게이션 구현

**구현할 기능**:
- `pushState`, `replaceState`를 이용한 프로그래매틱 네비게이션
- `popstate` 이벤트 처리 (뒤로가기/앞으로가기)
- 네비게이션 이벤트 리스너 시스템

**예시**:
```typescript
router.navigate('/users/123'); // pushState 사용
router.replace('/users/456');  // replaceState 사용

// 브라우저 뒤로가기 시 popstate 이벤트 처리
```

**학습 포인트**:
- History API 동작 원리
- 이벤트 기반 아키텍처
- 브라우저 네비게이션 제어

---

### 3단계: Route 파라미터 추출 기능
**목표**: 동적 경로에서 파라미터를 추출하는 기능 구현

**구현할 기능**:
- 동적 경로 패턴 매칭: `/users/:id`, `/posts/:slug/comments/:commentId`
- 경로 파라미터 추출 및 타입 변환
- 와일드카드 매칭 지원: `/files/*`

**예시**:
```typescript
// 경로 패턴: "/users/:id"
// 실제 URL: "/users/123"
// → 매칭 성공, params: { id: "123" }

// 경로 패턴: "/files/*"
// 실제 URL: "/files/documents/report.pdf"
// → 매칭 성공, wildcard: "documents/report.pdf"
```

**학습 포인트**:
- 패턴 매칭 알고리즘
- 정규식 고급 활용
- 파라미터 파싱 및 검증

---

### 4단계: 중첩 라우팅 구현
**목표**: 부모-자식 관계의 중첩된 라우트 구조 구현

**구현할 기능**:
- 계층적 라우트 구조 정의
- 부모 라우트와 자식 라우트 매칭
- 레이아웃 컴포넌트 지원

**예시**:
```typescript
// 라우트 구조:
// /dashboard (부모)
//   ├── /dashboard/analytics (자식)
//   ├── /dashboard/settings (자식)
//   └── /dashboard/users/:id (자식)

// URL: "/dashboard/users/123"
// → 부모: /dashboard, 자식: /users/:id 모두 매칭
```

**학습 포인트**:
- 트리 구조 설계
- 중첩된 매칭 알고리즘
- 컴포넌트 계층 구조

---

### 5단계: 타입 안전성 강화
**목표**: TypeScript를 활용한 타입 안전한 라우터 구현

**구현할 기능**:
- 경로별 파라미터 타입 정의
- 타입 추론을 통한 컴파일 타임 검증
- 제네릭을 활용한 유연한 타입 시스템

**예시**:
```typescript
// 타입 안전한 라우트 정의
const routes = {
  home: '/',
  user: '/users/:id',
  post: '/posts/:slug/comments/:commentId'
} as const;

// 타입 추론으로 자동 완성 및 검증
router.navigate('user', { id: '123' }); // ✓ 정상
router.navigate('user', { name: 'john' }); // ✗ 타입 에러
```

**학습 포인트**:
- TypeScript 고급 타입 시스템
- 템플릿 리터럴 타입
- 타입 추론 및 검증

---

## 📝 각 단계별 산출물

각 단계를 완료할 때마다 다음을 작성합니다:

1. **구현 코드**: 해당 단계의 핵심 기능
2. **테스트 코드**: 기능 검증을 위한 단위 테스트
3. **사용 예제**: 실제 사용법을 보여주는 예제
4. **학습 노트**: 구현 과정에서 배운 핵심 개념과 트레이드오프

## 🚀 시작하기

1단계부터 차례대로 진행하며, 각 단계를 완전히 이해하고 구현한 후 다음 단계로 넘어갑니다.

현재 상태: **1단계 준비 완료** ✅