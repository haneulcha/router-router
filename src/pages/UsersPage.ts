// 사용자 페이지 컴포넌트

export function UsersPage(): string {
	const users = [
		{ id: 1, name: "김철수", email: "kim@example.com", role: "Admin" },
		{ id: 2, name: "이영희", email: "lee@example.com", role: "User" },
		{ id: 3, name: "박민수", email: "park@example.com", role: "User" },
		{ id: 4, name: "정수진", email: "jung@example.com", role: "Editor" },
	];

	return `
    <div>
      <h2>👥 사용자 관리</h2>
      
      <div class="card">
        <h3>사용자 목록</h3>
        <p>현재 등록된 사용자들입니다. (더미 데이터)</p>
        
        <div style="overflow-x: auto; margin-top: 1rem;">
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background-color: #f8f9fa;">
                <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #dee2e6;">ID</th>
                <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #dee2e6;">이름</th>
                <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #dee2e6;">이메일</th>
                <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #dee2e6;">역할</th>
                <th style="padding: 0.75rem; text-align: left; border-bottom: 2px solid #dee2e6;">액션</th>
              </tr>
            </thead>
            <tbody>
              ${users
								.map(
									(user) => `
                <tr>
                  <td style="padding: 0.75rem; border-bottom: 1px solid #dee2e6;">${user.id}</td>
                  <td style="padding: 0.75rem; border-bottom: 1px solid #dee2e6;">${user.name}</td>
                  <td style="padding: 0.75rem; border-bottom: 1px solid #dee2e6;">${user.email}</td>
                  <td style="padding: 0.75rem; border-bottom: 1px solid #dee2e6;">
                    <span style="background: ${user.role === "Admin" ? "#e3f2fd" : user.role === "Editor" ? "#f3e5f5" : "#e8f5e8"}; 
                                 color: ${user.role === "Admin" ? "#1976d2" : user.role === "Editor" ? "#7b1fa2" : "#388e3c"}; 
                                 padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.875rem;">
                      ${user.role}
                    </span>
                  </td>
                  <td style="padding: 0.75rem; border-bottom: 1px solid #dee2e6;">
                    <button class="btn" style="font-size: 0.8rem; padding: 0.25rem 0.5rem;" 
                            onclick="viewUserDetail(${user.id})">상세보기</button>
                  </td>
                </tr>
              `,
								)
								.join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>🔮 3단계에서 구현 예정</h3>
        <p>동적 파라미터 기능이 구현되면 다음과 같은 기능들을 사용할 수 있습니다:</p>
        <ul>
          <li><code>/users/:id</code> - 특정 사용자 상세 페이지</li>
          <li><code>/users/:id/edit</code> - 사용자 편집 페이지</li>
          <li><code>/users/search?q=김철수</code> - 쿼리 파라미터를 통한 검색</li>
        </ul>
        
        <div style="margin-top: 1rem;">
          <button class="btn btn-secondary" onclick="alert('3단계에서 구현될 예정입니다!')">
            사용자 추가 (미구현)
          </button>
          <button class="btn btn-secondary" onclick="alert('3단계에서 구현될 예정입니다!')">
            검색 기능 (미구현)
          </button>
        </div>
      </div>
    </div>
  `;
}

// 전역 함수로 노출
(window as any).viewUserDetail = (userId: number) => {
	window.router.navigate(`/users/${userId}`);
	alert(
		`사용자 ${userId} 상세보기\\n\\n3단계에서 동적 파라미터(/users/:id)가 구현되면\\n실제 상세 페이지로 이동할 수 있습니다!`,
	);
};
