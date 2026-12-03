/** public/pdf의 소개서 경로. 파일명에 한글·공백이 있어 URL로 인코딩해 둔다. */
export const brochures = {
	company: encodeURI("/pdf/리슬 회사소개_2026 v_1.2.pdf"),
	corecode: encodeURI("/pdf/CoreCode  솔루션 소개_2026 v_1.5.pdf"),
	lx: encodeURI("/pdf/Nexumm LX Platform 소개 2026 v 1.3.pdf"),
	vx: encodeURI("/pdf/Nexumm VX Platform 소개 2026 v_1.1.pdf"),
} as const;
