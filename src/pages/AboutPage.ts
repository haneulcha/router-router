// 소개 페이지 컴포넌트

export function AboutPage(): string {
	return `
    <div>
      <h2>📖 소개</h2>
      
      <div class="card">
        <h3>이 프로젝트에 대해</h3>
        <p>
          이 데모 앱은 웹 라우터의 동작 원리를 학습하고 이해하기 위해 
          단계별로 커스텀 라우터를 구현하는 프로젝트입니다.
        </p>
        
        <h4>🎯 학습 목표:</h4>
        <ul>
          <li>SPA(Single Page Application) 라우팅 원리 이해</li>
          <li>History API 활용법 학습</li>
          <li>타입 안전한 라우터 설계</li>
          <li>모던 프론트엔드 라우터 패턴 습득</li>
        </ul>
      </div>

      <div class="card">
        <h3>🛠 기술 스택</h3>
        <ul>
          <li><strong>TypeScript</strong> - 타입 안전성</li>
          <li><strong>Vite</strong> - 빠른 개발 서버</li>
          <li><strong>Vanilla JS</strong> - 프레임워크 없는 순수 구현</li>
          <li><strong>History API</strong> - 브라우저 네비게이션</li>
        </ul>
      </div>

      <div class="card">
        <h3>📚 참고한 라우터들</h3>
        <ul>
          <li><strong>TanStack Router</strong> - 타입 안전한 라우팅</li>
          <li><strong>Granite</strong> - 간결한 라우터 설계</li>
          <li><strong>React Router</strong> - 널리 사용되는 패턴</li>
          <li><strong>Vue Router</strong> - 중첩 라우팅 구조</li>
        </ul>
      </div>
    </div>
  `;
}
