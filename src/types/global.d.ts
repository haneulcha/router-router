import type { CustomRouter } from "../app";

declare global {
	interface Window {
		router: CustomRouter;
	}
}
