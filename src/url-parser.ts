// URL 파싱 유틸리티

export interface ParsedUrl {
  pathname: string;
  query: Record<string, string | string[]>;
  hash: string;
  search: string;
}

/**
 * URL을 파싱하여 경로, 쿼리 파라미터, 해시를 분리합니다.
 * 
 * @param url - 파싱할 URL (전체 URL 또는 경로만)
 * @returns 파싱된 URL 정보
 * 
 * @example
 * ```typescript
 * parseUrl('/users?page=1&sort=name#section')
 * // Returns: {
 * //   pathname: '/users',
 * //   query: { page: '1', sort: 'name' },
 * //   hash: 'section',
 * //   search: '?page=1&sort=name'
 * // }
 * ```
 */
export function parseUrl(url: string): ParsedUrl {
  try {
    // URL 객체를 사용하여 파싱 (상대 경로인 경우 더미 호스트 추가)
    const parsedUrl = new URL(url, 'http://localhost');
    
    return {
      pathname: parsedUrl.pathname,
      query: parseQueryString(parsedUrl.search),
      hash: parsedUrl.hash.slice(1), // # 제거
      search: parsedUrl.search
    };
  } catch (error) {
    // URL 파싱 실패 시 수동 파싱
    return parseUrlManually(url);
  }
}

/**
 * 쿼리 스트링을 파싱하여 객체로 변환합니다.
 * 
 * @param search - 쿼리 스트링 (?key=value&key2=value2)
 * @returns 파싱된 쿼리 객체
 */
function parseQueryString(search: string): Record<string, string | string[]> {
  const query: Record<string, string | string[]> = {};
  
  if (!search || search === '?') {
    return query;
  }
  
  // '?' 제거
  const queryString = search.startsWith('?') ? search.slice(1) : search;
  
  queryString.split('&').forEach(param => {
    if (!param) return;
    
    const [key, value = ''] = param.split('=');
    const decodedKey = decodeURIComponent(key);
    const decodedValue = decodeURIComponent(value);
    
    if (query[decodedKey]) {
      // 동일한 키가 여러 개인 경우 배열로 처리
      if (Array.isArray(query[decodedKey])) {
        (query[decodedKey] as string[]).push(decodedValue);
      } else {
        query[decodedKey] = [query[decodedKey] as string, decodedValue];
      }
    } else {
      query[decodedKey] = decodedValue;
    }
  });
  
  return query;
}

/**
 * URL 객체를 사용할 수 없는 경우의 수동 파싱
 */
function parseUrlManually(url: string): ParsedUrl {
  // 해시 분리
  const [urlWithoutHash, hash = ''] = url.split('#');
  
  // 쿼리 스트링 분리
  const [pathname, search = ''] = urlWithoutHash.split('?');
  
  return {
    pathname: pathname || '/',
    query: parseQueryString(search ? `?${search}` : ''),
    hash,
    search: search ? `?${search}` : ''
  };
}

/**
 * 경로를 정규화합니다 (중복 슬래시 제거, 상대 경로 처리 등)
 */
export function normalizePath(path: string): string {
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