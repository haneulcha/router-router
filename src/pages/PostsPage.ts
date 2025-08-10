// 게시글 페이지 컴포넌트

export function PostsPage(): string {
	const posts = [
		{
			id: 1,
			title: "SPA 라우터 구현하기",
			author: "김철수",
			date: "2024-08-03",
			excerpt:
				"Single Page Application에서 라우터의 동작 원리와 구현 방법에 대해 알아봅니다.",
			tags: ["JavaScript", "SPA", "Router"],
		},
		{
			id: 2,
			title: "TypeScript로 타입 안전한 라우터 만들기",
			author: "이영희",
			date: "2024-08-02",
			excerpt:
				"TypeScript의 고급 타입 시스템을 활용하여 타입 안전한 라우터를 구현하는 방법을 소개합니다.",
			tags: ["TypeScript", "Type Safety", "Router"],
		},
		{
			id: 3,
			title: "History API 완전 정복",
			author: "박민수",
			date: "2024-08-01",
			excerpt:
				"브라우저의 History API를 깊이 있게 이해하고 실무에서 활용하는 방법을 다룹니다.",
			tags: ["History API", "Browser", "Web"],
		},
	];

	return `
    <div>
      <h2>📝 게시글</h2>
      
      <div class="card">
        <h3>최근 게시글</h3>
        <p>라우터 구현과 관련된 학습 자료들입니다.</p>
      </div>

      ${posts
				.map(
					(post) => `
        <div class="card">
          <h3 style="color: #3498db; margin-bottom: 0.5rem;">${post.title}</h3>
          <div style="color: #6c757d; font-size: 0.9rem; margin-bottom: 1rem;">
            <span>작성자: ${post.author}</span> | 
            <span>작성일: ${post.date}</span>
          </div>
          <p style="line-height: 1.6; margin-bottom: 1rem;">${post.excerpt}</p>
          
          <div style="margin-bottom: 1rem;">
            ${post.tags
							.map(
								(tag) => `
              <span style="background: #e9ecef; color: #495057; padding: 0.25rem 0.5rem; 
                           border-radius: 12px; font-size: 0.8rem; margin-right: 0.5rem;">
                #${tag}
              </span>
            `,
							)
							.join("")}
          </div>
          
          <button class="btn" onclick="readPost(${post.id}, '${post.title}')">
            자세히 읽기
          </button>
        </div>
      `,
				)
				.join("")}

      <div class="card">
        <h3>🔮 중첩 라우팅 예정 (4단계)</h3>
        <p>4단계에서 중첩 라우팅이 구현되면 다음과 같은 구조를 가질 예정입니다:</p>
        <ul>
          <li><code>/posts</code> - 게시글 목록 (현재 페이지)</li>
          <li><code>/posts/:id</code> - 게시글 상세보기</li>
          <li><code>/posts/:id/edit</code> - 게시글 편집</li>
          <li><code>/posts/category/:category</code> - 카테고리별 게시글</li>
          <li><code>/posts/author/:author</code> - 작성자별 게시글</li>
        </ul>
        
        <div style="margin-top: 1rem;">
          <button class="btn btn-secondary" onclick="alert('4단계에서 구현될 예정입니다!')">
            새 게시글 작성 (미구현)
          </button>
          <button class="btn btn-secondary" onclick="alert('4단계에서 구현될 예정입니다!')">
            카테고리 보기 (미구현)
          </button>
        </div>
      </div>
    </div>
  `;
}

// 전역 함수로 노출
(window as any).readPost = (postId: number, title: string) => {
	alert(
		`"${title}" 게시글 읽기\\n\\n3단계에서 동적 파라미터(/posts/:id)가 구현되면\\n실제 게시글 상세 페이지로 이동할 수 있습니다!`,
	);
};
