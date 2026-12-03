export const contactFields = [
	"name",
	"company",
	"email",
	"category",
	"content",
] as const;

export type ContactField = (typeof contactFields)[number];

export type ContactFormState = {
	status: "idle" | "success" | "error";
	/** "contact.form" 기준 i18n 키 (폼 전체 결과 메시지) */
	message?: string;
	/** 필드별 i18n 키 */
	fieldErrors?: Partial<Record<ContactField, string>>;
	/** 실패 시 입력값을 되돌려 줘서 폼이 초기화돼도 내용이 남게 한다 */
	values?: Partial<Record<ContactField, string>>;
};
