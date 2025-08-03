export interface RouteConfig {
    path: string;
    component?: () => any;
    children?: RouteConfig[];
}
export interface NavigationEvent {
    from: string;
    to: string;
    timestamp: number;
}
export type RouteParams = Record<string, string>;
export type QueryParams = Record<string, string | string[]>;
//# sourceMappingURL=types.d.ts.map