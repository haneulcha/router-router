// 사용자 상세 페이지

export function UserDetailPage(): string {
	return `
    <div class="page-container">
      <div class="page-header">
        <h1>👤 사용자 상세</h1>
        <p>선택한 사용자의 상세 정보를 확인합니다</p>
      </div>

      <div class="content-section">
        <div class="user-detail-card">
          <div class="user-avatar">
            <div class="avatar-placeholder">👤</div>
          </div>
          
          <div class="user-info">
            <h2 id="user-name">사용자 로딩 중...</h2>
            <p id="user-email">이메일 로딩 중...</p>
            <p id="user-id">ID: <span class="user-id-value">-</span></p>
          </div>
        </div>

        <div class="user-details">
          <h3>📊 사용자 정보</h3>
          <div class="detail-grid">
            <div class="detail-item">
              <strong>가입일:</strong>
              <span id="user-joined">2024-01-15</span>
            </div>
            <div class="detail-item">
              <strong>마지막 로그인:</strong>
              <span id="user-last-login">2024-03-10</span>
            </div>
            <div class="detail-item">
              <strong>게시글 수:</strong>
              <span id="user-posts">12개</span>
            </div>
            <div class="detail-item">
              <strong>상태:</strong>
              <span id="user-status" class="status-active">활성</span>
            </div>
          </div>
        </div>

        <div class="action-buttons">
          <button onclick="editUser()" class="btn btn-primary">
            ✏️ 정보 수정
          </button>
          <button onclick="viewUserPosts()" class="btn btn-secondary">
            📝 작성 게시글 보기
          </button>
          <button onclick="goBackToUsers()" class="btn btn-outline">
            ← 사용자 목록으로
          </button>
        </div>

        <div class="route-info">
          <h4>🚧 3단계 구현 예정</h4>
          <p>현재는 정적 페이지입니다. 3단계에서 다음 기능이 구현됩니다:</p>
          <ul>
            <li>동적 라우트 매칭: <code>/users/:id</code></li>
            <li>URL 파라미터 추출: <code>{ id: "123" }</code></li>
            <li>파라미터 기반 데이터 로딩</li>
          </ul>
        </div>
      </div>
    </div>

    <style>
      .user-detail-card {
        background: white;
        border-radius: 12px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 24px;
      }

      .user-avatar {
        flex-shrink: 0;
      }

      .avatar-placeholder {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        color: white;
      }

      .user-info h2 {
        margin: 0 0 8px 0;
        color: #333;
      }

      .user-info p {
        margin: 4px 0;
        color: #666;
      }

      .user-id-value {
        font-family: 'Courier New', monospace;
        background: #f0f0f0;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 0.9em;
      }

      .user-details {
        background: white;
        border-radius: 12px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        margin-bottom: 24px;
      }

      .detail-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 16px;
        margin-top: 16px;
      }

      .detail-item {
        padding: 12px;
        background: #f8f9fa;
        border-radius: 8px;
        border-left: 4px solid #667eea;
      }

      .detail-item strong {
        display: block;
        margin-bottom: 4px;
        color: #333;
      }

      .status-active {
        color: #22c55e;
        font-weight: 500;
      }

      .action-buttons {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 24px;
      }

      .btn {
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }

      .btn-primary {
        background: #667eea;
        color: white;
      }

      .btn-primary:hover {
        background: #5a6fd8;
      }

      .btn-secondary {
        background: #6b7280;
        color: white;
      }

      .btn-secondary:hover {
        background: #4b5563;
      }

      .btn-outline {
        background: transparent;
        color: #667eea;
        border: 2px solid #667eea;
      }

      .btn-outline:hover {
        background: #667eea;
        color: white;
      }

      .route-info {
        background: #fef3c7;
        border: 1px solid #f59e0b;
        border-radius: 8px;
        padding: 16px;
        margin-top: 24px;
      }

      .route-info h4 {
        margin: 0 0 12px 0;
        color: #92400e;
      }

      .route-info p {
        margin: 0 0 12px 0;
        color: #92400e;
      }

      .route-info ul {
        margin: 0;
        padding-left: 20px;
        color: #92400e;
      }

      .route-info code {
        background: #fed7aa;
        padding: 2px 6px;
        border-radius: 4px;
        font-family: 'Courier New', monospace;
      }

      @media (max-width: 768px) {
        .user-detail-card {
          flex-direction: column;
          text-align: center;
        }

        .detail-grid {
          grid-template-columns: 1fr;
        }

        .action-buttons {
          justify-content: center;
        }
      }
    </style>
  `;
}

// 전역 함수로 노출
(window as any).editUser = () => {
	alert("사용자 정보 수정 기능\\n\\n3단계에서 사용자 ID를 추출한 후\\n실제 수정 폼으로 이동할 예정입니다!");
};

(window as any).viewUserPosts = () => {
	alert("사용자 게시글 보기\\n\\n3단계에서 동적 파라미터가 구현되면\\n해당 사용자의 게시글을 필터링해서 보여줄 예정입니다!");
};

(window as any).goBackToUsers = () => {
	if ((window as any).router?.navigate) {
		(window as any).router.navigate("/users");
	} else {
		window.location.href = "/users";
	}
};