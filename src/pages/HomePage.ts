// 홈 페이지 컴포넌트

export function HomePage(): string {
  return `
    <div>
      <h2>🏠 홈 페이지</h2>
      <div class="card">
        <h3>커스텀 라우터 데모 앱에 오신 것을 환영합니다!</h3>
        <p>이 앱은 단계별로 구현되는 커스텀 라우터의 작동을 보여줍니다.</p>
        
        <h4>🎯 현재 구현된 기능 (1단계):</h4>
        <ul>
          <li>✅ 기본 URL 파싱</li>
          <li>✅ 정확한 경로 매칭</li>
          <li>✅ 라우트 등록 및 관리</li>
          <li>✅ SPA 네비게이션</li>
        </ul>

        <h4>🚀 다음 단계 예정:</h4>
        <ul>
          <li>⏳ History API 통합</li>
          <li>⏳ 동적 파라미터 지원</li>
          <li>⏳ 중첩 라우팅</li>
          <li>⏳ 타입 안전성</li>
        </ul>
      </div>

      <div class="card">
        <h3>🧪 테스트해보기</h3>
        <p>상단 네비게이션 링크를 클릭하여 라우터가 어떻게 작동하는지 확인해보세요!</p>
        <div style="margin-top: 1rem;">
          <button class="btn" onclick="testNavigation('/about')">소개 페이지로 이동</button>
          <button class="btn" onclick="testNavigation('/users')">사용자 페이지로 이동</button>
          <button class="btn" onclick="testNavigation('/invalid')">존재하지 않는 페이지</button>
        </div>
      </div>
    </div>
  `;
}

// 전역 함수로 노출
(window as any).testNavigation = (path: string) => {
  // 라우터의 navigate 함수를 호출 (app.ts에서 정의됨)
  if ((window as any).router?.navigate) {
    (window as any).router.navigate(path);
  } else {
    alert('라우터가 아직 초기화되지 않았습니다.');
  }
};