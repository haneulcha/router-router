// 라우트 매칭 로직

export interface Route {
  path: string;
  component?: () => any;
  name?: string;
}

export interface MatchResult {
  matched: boolean;
  route?: Route;
  exactMatch: boolean;
}

/**
 * 1단계: 기본 라우트 매처
 * 정확한 경로 매칭만 지원 (동적 파라미터는 3단계에서 구현)
 */
export class RouteMatcher {
  private routes: Route[] = [];

  /**
   * 라우트를 등록합니다.
   */
  addRoute(route: Route): void {
    // 경로 정규화
    const normalizedPath = this.normalizePath(route.path);
    this.routes.push({
      ...route,
      path: normalizedPath
    });
  }

  /**
   * 여러 라우트를 한번에 등록합니다.
   */
  addRoutes(routes: Route[]): void {
    routes.forEach(route => this.addRoute(route));
  }

  /**
   * 주어진 경로와 일치하는 라우트를 찾습니다.
   * 
   * @param pathname - 매칭할 경로
   * @returns 매칭 결과
   */
  match(pathname: string): MatchResult {
    const normalizedPath = this.normalizePath(pathname);

    // 정확히 일치하는 라우트 찾기
    const exactMatch = this.routes.find(route => route.path === normalizedPath);
    
    if (exactMatch) {
      return {
        matched: true,
        route: exactMatch,
        exactMatch: true
      };
    }

    // 1단계에서는 정확한 매칭만 지원
    return {
      matched: false,
      exactMatch: false
    };
  }

  /**
   * 등록된 모든 라우트를 반환합니다.
   */
  getRoutes(): Route[] {
    return [...this.routes];
  }

  /**
   * 모든 라우트를 제거합니다.
   */
  clear(): void {
    this.routes = [];
  }

  /**
   * 경로를 정규화합니다.
   */
  private normalizePath(path: string): string {
    if (!path || path === '/') {
      return '/';
    }
    
    // 시작 슬래시 확보
    if (!path.startsWith('/')) {
      path = '/' + path;
    }
    
    // 중복 슬래시 제거
    path = path.replace(/\/+/g, '/');
    
    // 끝의 슬래시 제거 (루트가 아닌 경우)
    if (path.length > 1 && path.endsWith('/')) {
      path = path.slice(0, -1);
    }
    
    return path;
  }
}

/**
 * 라우트 매칭 유틸리티 함수들
 */
export class RouteUtils {
  /**
   * 두 경로가 정확히 일치하는지 확인합니다.
   */
  static isExactMatch(pattern: string, pathname: string): boolean {
    const matcher = new RouteMatcher();
    matcher.addRoute({ path: pattern });
    const result = matcher.match(pathname);
    return result.matched && result.exactMatch;
  }

  /**
   * 경로 패턴이 유효한지 검증합니다.
   */
  static isValidPath(path: string): boolean {
    if (!path || typeof path !== 'string') {
      return false;
    }

    // 기본적인 경로 형식 검증
    try {
      // URL 생성자를 사용하여 유효성 검증
      new URL(path, 'http://localhost');
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 경로를 세그먼트로 분리합니다.
   */
  static getPathSegments(path: string): string[] {
    const normalized = path.startsWith('/') ? path.slice(1) : path;
    return normalized ? normalized.split('/') : [];
  }
}