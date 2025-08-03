// 404 페이지 컴포넌트

export function NotFoundPage(): string {
  return `
    <div class="not-found">
      <h2>404</h2>
      <h3>페이지를 찾을 수 없습니다</h3>
      
      <div class="card" style="max-width: 600px; margin: 2rem auto; text-align: left;">
        <h4>🔍 요청하신 페이지가 존재하지 않습니다</h4>
        <p>다음 중 하나의 이유로 이 페이지가 표시될 수 있습니다:</p>
        
        <ul>
          <li>잘못된 URL을 입력하셨습니다</li>
          <li>페이지가 이동되었거나 삭제되었습니다</li>
          <li>링크가 잘못되었습니다</li>
          <li>아직 구현되지 않은 기능입니다</li>
        </ul>
        
        <h4>💡 이런 경우를 시도해보세요:</h4>
        <ul>
          <li>URL을 다시 확인해보세요</li>
          <li>홈페이지로 돌아가서 다시 탐색해보세요</li>
          <li>상단 네비게이션 메뉴를 이용해보세요</li>
        </ul>
      </div>
      
      <div style="margin-top: 2rem;">
        <button class="btn" onclick="goHome()">🏠 홈으로 돌아가기</button>
        <button class="btn btn-secondary" onclick="goBack()">⬅️ 이전 페이지</button>
      </div>
      
      <div class="card" style="max-width: 600px; margin: 2rem auto; text-align: left;">
        <h4>🛠 라우터 개발 정보</h4>
        <p><strong>현재 URL:</strong> <code>${window.location.pathname}</code></p>
        <p><strong>지원되는 경로:</strong></p>
        <ul>
          <li><code>/</code> - 홈페이지</li>
          <li><code>/about</code> - 소개</li>
          <li><code>/users</code> - 사용자 관리</li>
          <li><code>/posts</code> - 게시글</li>
          <li><code>/contact</code> - 연락처</li>
        </ul>
        
        <p style="margin-top: 1rem; padding: 1rem; background: #fff3cd; border-radius: 4px; color: #856404;">
          <strong>🔮 향후 계획:</strong> 
          3단계에서 동적 파라미터가 구현되면 <code>/users/:id</code>, <code>/posts/:slug</code> 같은 
          경로도 지원할 예정입니다!
        </p>
      </div>
    </div>
  `;
}

// 전역 함수로 노출
(window as any).goHome = () => {
  if ((window as any).router?.navigate) {
    (window as any).router.navigate('/');
  } else {
    window.location.href = '/';
  }
};

(window as any).goBack = () => {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    // 히스토리가 없으면 홈으로
    (window as any).goHome();
  }
};