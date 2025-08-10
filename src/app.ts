// 메인 애플리케이션 엔트리포인트

import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PostsPage } from "./pages/PostsPage";
import { UserDetailPage } from "./pages/UserDetailPage";
import { UsersPage } from "./pages/UsersPage";
import { RouteMatcher } from "./router/route-matcher";
import { parseUrl } from "./router/url-parser";

/**
 * 1단계 커스텀 라우터 클래스
 * 기본적인 SPA 라우팅 기능을 제공합니다.
 */
class CustomRouter {
	private routeMatcher: RouteMatcher;
	private appElement: HTMLElement | null;
	private routerInfoElement: HTMLElement | null;

	constructor() {
		this.routeMatcher = new RouteMatcher();
		this.appElement = document.getElementById("app");
		this.routerInfoElement = document.getElementById("router-info");

		this.setupRoutes();
		this.setupEventListeners();
		this.initializeHistory();
	}

	private initializeHistory() {
		const currentPath = window.location.pathname;
		history.replaceState({ path: currentPath }, "", currentPath);
	}

	/**
	 * 라우트들을 등록합니다.
	 */
	private setupRoutes(): void {
		this.routeMatcher.addRoutes([
			{ path: "/", component: HomePage, name: "home" },
			{ path: "/about", component: AboutPage, name: "about" },
			{ path: "/users", component: UsersPage, name: "users" },
			{ path: "/users/:id", component: UserDetailPage, name: "user-detail" },
			{ path: "/posts", component: PostsPage, name: "posts" },
			{ path: "/contact", component: ContactPage, name: "contact" },
		]);
	}

	/**
	 * 이벤트 리스너들을 설정합니다.
	 */
	private setupEventListeners(): void {
		// 네비게이션 링크 클릭 이벤트 처리
		document.addEventListener("click", (event) => {
			const target = event.target as HTMLElement;
			const link = target.closest("a[data-link]") as HTMLAnchorElement;

			if (link) {
				event.preventDefault();
				const href = link.getAttribute("href");
				if (href) {
					this.navigate(href);
				}
			}
		});

		// 브라우저 뒤로가기/앞으로가기 이벤트 처리 (2단계에서 구현 예정)
		window.addEventListener("popstate", () => {
			this.handleCurrentLocation();
		});
	}

	/**
	 * 주어진 경로로 네비게이션합니다.
	 */
	navigate(path: string): void {
		// 1단계에서는 단순히 현재 경로를 변경하고 렌더링
		// 2단계에서 History API 사용 예정

		history.pushState({}, "", path);

		this.render(path);
		this.updateActiveLink(path);
		this.updateRouterInfo(path);
	}

	replace(path: string): void {
		history.replaceState({}, "", path);

		this.render(path);
		this.updateActiveLink(path);
		this.updateRouterInfo(path);
	}

	/**
	 * 현재 위치에 맞는 페이지를 렌더링합니다.
	 */
	private render(path: string): void {
		if (!this.appElement) return;

		const matchResult = this.routeMatcher.match(path);

		if (matchResult.matched && matchResult.route?.component) {
			// 라우트가 매칭되면 해당 컴포넌트를 렌더링
			const componentFunction = matchResult.route.component as () => string;
			this.appElement.innerHTML = componentFunction();
		} else {
			// 매칭되는 라우트가 없으면 404 페이지
			this.appElement.innerHTML = NotFoundPage();
		}
	}

	/**
	 * 활성 네비게이션 링크를 업데이트합니다.
	 */
	private updateActiveLink(currentPath: string): void {
		// 모든 네비게이션 링크에서 active 클래스 제거
		document.querySelectorAll(".nav-links a").forEach((link) => {
			link.classList.remove("active");
		});

		// 현재 경로와 일치하는 링크에 active 클래스 추가
		const activeLink = document.querySelector(
			`.nav-links a[href="${currentPath}"]`,
		);
		if (activeLink) {
			activeLink.classList.add("active");
		}
	}

	/**
	 * 라우터 상태 정보를 업데이트합니다.
	 */
	private updateRouterInfo(path: string): void {
		if (!this.routerInfoElement) return;

		const parsed = parseUrl(path);
		const matchResult = this.routeMatcher.match(path);

		const info = `
현재 경로: ${path}
파싱된 경로: ${parsed.pathname}
쿼리 파라미터: ${JSON.stringify(parsed.query)}
매칭 결과: ${matchResult.matched ? "✅ 매칭됨" : "❌ 매칭 안됨"}
${matchResult.route ? `매칭된 라우트: ${matchResult.route.name} (${matchResult.route.path})` : "매칭된 라우트: 없음"}

🎯 1단계 상태: 기본 URL 파싱 및 매칭 구현 완료
⏳ 2단계 예정: History API 통합 (뒤로가기/앞으로가기)
    `;

		this.routerInfoElement.textContent = info;
	}

	/**
	 * 현재 브라우저 위치를 처리합니다.
	 */
	handleCurrentLocation(): void {
		const currentPath = window.location.pathname;
		this.render(currentPath);
		this.updateActiveLink(currentPath);
		this.updateRouterInfo(currentPath);
	}

	/**
	 * 등록된 라우트 목록을 반환합니다.
	 */
	getRoutes() {
		return this.routeMatcher.getRoutes();
	}
}

// 애플리케이션 초기화
let router: CustomRouter;

document.addEventListener("DOMContentLoaded", () => {
	router = new CustomRouter();

	// 초기 페이지 렌더링
	router.handleCurrentLocation();

	// 전역으로 라우터 노출 (디버깅 및 테스트용)
	window.router = router;

	console.log("🚀 커스텀 라우터 초기화 완료!");
	console.log("등록된 라우트:", router.getRoutes());
	console.log('사용법: router.navigate("/about")');
});

export { CustomRouter };
