// 1단계 실시간 데모

import { parseUrl, normalizePath } from './url-parser';
import { RouteMatcher, RouteUtils } from './route-matcher';

// 전역 변수로 라우터 인스턴스 생성
const routeMatcher = new RouteMatcher();

// 기본 라우트들 등록
routeMatcher.addRoutes([
  { path: '/', name: 'home' },
  { path: '/users', name: 'users' },
  { path: '/users/profile', name: 'profile' },
  { path: '/posts', name: 'posts' },
  { path: '/about', name: 'about' },
  { path: '/contact', name: 'contact' }
]);

/**
 * URL 파싱 테스트 함수
 */
function testUrlParsing(): void {
  const urlInput = document.getElementById('urlInput') as HTMLInputElement;
  const parseResult = document.getElementById('parseResult') as HTMLElement;
  
  if (!urlInput || !parseResult) return;
  
  const url = urlInput.value.trim();
  
  if (!url) {
    parseResult.innerHTML = '<span class="error">URL을 입력해주세요.</span>';
    return;
  }
  
  try {
    const parsed = parseUrl(url);
    const normalized = normalizePath(parsed.pathname);
    
    const result = `📊 URL 파싱 결과:

원본 URL: ${url}
경로 (pathname): ${parsed.pathname}
정규화된 경로: ${normalized}
쿼리 파라미터: ${JSON.stringify(parsed.query, null, 2)}
해시: ${parsed.hash || '(없음)'}
검색 문자열: ${parsed.search || '(없음)'}

✅ 파싱 성공!`;
    
    parseResult.innerHTML = `<span class="success">${result}</span>`;
  } catch (error) {
    parseResult.innerHTML = `<span class="error">❌ 파싱 실패: ${error}</span>`;
  }
}

/**
 * 라우트 매칭 테스트 함수
 */
function testRouteMatching(): void {
  const routePattern = document.getElementById('routePattern') as HTMLInputElement;
  const testPath = document.getElementById('testPath') as HTMLInputElement;
  const matchResult = document.getElementById('matchResult') as HTMLElement;
  
  if (!routePattern || !testPath || !matchResult) return;
  
  const pattern = routePattern.value.trim();
  const path = testPath.value.trim();
  
  if (!pattern || !path) {
    matchResult.innerHTML = '<span class="error">패턴과 경로를 모두 입력해주세요.</span>';
    return;
  }
  
  // 라우트 유효성 검증
  const isValidPattern = RouteUtils.isValidPath(pattern);
  const isValidPath = RouteUtils.isValidPath(path);
  
  if (!isValidPattern || !isValidPath) {
    matchResult.innerHTML = `<span class="error">❌ 유효하지 않은 경로입니다.
패턴 유효성: ${isValidPattern ? '✅' : '❌'}
경로 유효성: ${isValidPath ? '✅' : '❌'}</span>`;
    return;
  }
  
  // 매칭 테스트
  const isExactMatch = RouteUtils.isExactMatch(pattern, path);
  
  // 등록된 라우트에서 매칭 테스트
  const matchResult_data = routeMatcher.match(path);
  
  const result = `🎯 라우트 매칭 결과:

패턴: ${pattern}
테스트 경로: ${path}

정확히 일치: ${isExactMatch ? '✅ 예' : '❌ 아니오'}

등록된 라우트에서 매칭:
- 매칭됨: ${matchResult_data.matched ? '✅ 예' : '❌ 아니오'}
- 정확한 매칭: ${matchResult_data.exactMatch ? '✅ 예' : '❌ 아니오'}
${matchResult_data.route ? `- 매칭된 라우트: ${matchResult_data.route.name} (${matchResult_data.route.path})` : '- 매칭된 라우트: 없음'}

현재 등록된 라우트들:
${routeMatcher.getRoutes().map(r => `  • ${r.path} (${r.name})`).join('\n')}`;

  const className = isExactMatch || matchResult_data.matched ? 'success' : 'error';
  matchResult.innerHTML = `<span class="${className}">${result}</span>`;
}

/**
 * 구현 상태 표시
 */
function showImplementationStatus(): void {
  const statusElement = document.getElementById('implementationStatus') as HTMLElement;
  
  if (!statusElement) return;
  
  const status = `🚀 1단계 구현 상태:

✅ URL 파서 구현 완료
  - parseUrl() 함수
  - 쿼리 파라미터 파싱
  - 경로 정규화

✅ 라우트 매처 구현 완료
  - RouteMatcher 클래스
  - 정확한 경로 매칭
  - 라우트 등록/관리

✅ 유틸리티 함수들
  - RouteUtils 클래스
  - 경로 검증
  - 세그먼트 분리

📋 현재 등록된 라우트: ${routeMatcher.getRoutes().length}개
${routeMatcher.getRoutes().map(r => `  • ${r.path} (${r.name})`).join('\n')}

🎯 다음 단계: History API 기반 네비게이션 구현`;

  statusElement.innerHTML = status;
}

// 전역 함수로 노출 (HTML에서 호출하기 위해)
(window as any).testUrlParsing = testUrlParsing;
(window as any).testRouteMatching = testRouteMatching;

// 페이지 로드시 상태 표시
document.addEventListener('DOMContentLoaded', () => {
  showImplementationStatus();
  
  // 엔터 키 이벤트 처리
  const urlInput = document.getElementById('urlInput') as HTMLInputElement;
  const routePattern = document.getElementById('routePattern') as HTMLInputElement;
  const testPath = document.getElementById('testPath') as HTMLInputElement;
  
  urlInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') testUrlParsing();
  });
  
  routePattern?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') testRouteMatching();
  });
  
  testPath?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') testRouteMatching();
  });
});

// 개발자 도구에서 사용할 수 있도록 전역으로 노출
(window as any).routeMatcher = routeMatcher;
(window as any).parseUrl = parseUrl;
(window as any).RouteUtils = RouteUtils;