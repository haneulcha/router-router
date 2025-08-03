// 연락처 페이지 컴포넌트

export function ContactPage(): string {
  return `
    <div>
      <h2>📞 연락처</h2>
      
      <div class="card">
        <h3>프로젝트 문의</h3>
        <p>이 커스텀 라우터 프로젝트에 대한 질문이나 제안사항이 있으시면 언제든 연락주세요!</p>
        
        <div style="margin: 1.5rem 0;">
          <div style="margin-bottom: 1rem;">
            <strong>📧 이메일:</strong> 
            <a href="mailto:router-demo@example.com" style="color: #3498db; text-decoration: none;">
              router-demo@example.com
            </a>
          </div>
          
          <div style="margin-bottom: 1rem;">
            <strong>💬 GitHub:</strong> 
            <a href="#" style="color: #3498db; text-decoration: none;" onclick="alert('실제 프로젝트 GitHub 주소')">
              github.com/router-router
            </a>
          </div>
          
          <div style="margin-bottom: 1rem;">
            <strong>📝 문서:</strong> 
            <span style="color: #6c757d;">CURRICULUM.md 파일을 참고하세요</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>💬 메시지 남기기</h3>
        <form onsubmit="handleContactForm(event)" style="max-width: 500px;">
          <div style="margin-bottom: 1rem;">
            <label for="name" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">이름</label>
            <input type="text" id="name" required 
                   style="width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem;">
          </div>
          
          <div style="margin-bottom: 1rem;">
            <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">이메일</label>
            <input type="email" id="email" required 
                   style="width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem;">
          </div>
          
          <div style="margin-bottom: 1rem;">
            <label for="subject" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">제목</label>
            <select id="subject" required 
                    style="width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem;">
              <option value="">제목을 선택하세요</option>
              <option value="question">라우터 구현 질문</option>
              <option value="bug">버그 신고</option>
              <option value="feature">기능 제안</option>
              <option value="other">기타</option>
            </select>
          </div>
          
          <div style="margin-bottom: 1rem;">
            <label for="message" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">메시지</label>
            <textarea id="message" required rows="4" 
                      style="width: 100%; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; resize: vertical;"
                      placeholder="라우터 구현에 대한 질문이나 의견을 남겨주세요..."></textarea>
          </div>
          
          <button type="submit" class="btn">메시지 보내기</button>
          <button type="reset" class="btn btn-secondary">초기화</button>
        </form>
      </div>

      <div class="card">
        <h3>🤝 기여하기</h3>
        <p>이 프로젝트는 학습 목적으로 만들어졌습니다. 다음과 같은 방식으로 기여할 수 있습니다:</p>
        
        <ul>
          <li><strong>코드 리뷰:</strong> 구현된 라우터 코드에 대한 피드백</li>
          <li><strong>문서 개선:</strong> 학습 가이드나 주석 개선</li>
          <li><strong>테스트 케이스:</strong> 더 많은 테스트 시나리오 추가</li>
          <li><strong>성능 최적화:</strong> 라우터 성능 개선 제안</li>
          <li><strong>새로운 기능:</strong> 고급 라우터 기능 아이디어</li>
        </ul>
        
        <div style="margin-top: 1rem;">
          <button class="btn" onclick="alert('GitHub Issues에서 토론해주세요!')">이슈 등록</button>
          <button class="btn btn-secondary" onclick="alert('Pull Request 환영합니다!')">PR 만들기</button>
        </div>
      </div>
    </div>
  `;
}

// 전역 함수로 노출
(window as any).handleContactForm = (event: Event) => {
  event.preventDefault();
  
  const form = event.target as HTMLFormElement;
  const formData = new FormData(form);
  
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message')
  };
  
  // 실제로는 서버로 전송하겠지만, 데모에서는 알림으로 표시
  alert(`메시지가 전송되었습니다! (데모)\n\n이름: ${data.name}\n이메일: ${data.email}\n제목: ${data.subject}\n\n실제 프로젝트에서는 서버로 전송됩니다.`);
  
  form.reset();
};