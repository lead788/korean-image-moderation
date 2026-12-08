export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface DetectNsfwInput {
	/** 검사할 이미지 파일 한 장입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** `1`이면 세부 판정 값을 `data.detail`에 함께 담습니다. 생략하거나 `0`이면 `nsfw_score`만 돌려줍니다. */
	detail?: string;
}
/** 선정적 이미지 탐지 */
export function detectNsfw(input: DetectNsfwInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CompareImageSimilarityInput {
	/** 기준 이미지 한 장입니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 첫 번째 비교 이미지입니다. */
	compare_image1: Buffer | Uint8Array | Blob | { path: string };
	/** 두 번째 비교 이미지입니다. 더 비교하려면 `compare_image3`, `compare_image4` … 처럼 번호를 이어서 보냅니다(최대 1,000장). */
	compare_image2?: Buffer | Uint8Array | Blob | { path: string };
}
/** 이미지 유사도 비교 */
export function compareImageSimilarity(input: CompareImageSimilarityInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	detectNsfw(input: DetectNsfwInput, options?: ApickOptions): Promise<ApickResponse>;
	compareImageSimilarity(input: CompareImageSimilarityInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof detectNsfw;
export default main;
