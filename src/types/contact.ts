export const contactFields = [
	"name",
	"company",
	"email",
	"phone",
	"category",
	"content",
	"privacy",
	"phoneConsent",
] as const;

export type ContactField = (typeof contactFields)[number];

export type ContactFormState = {
	status: "idle" | "success" | "error";
	message?: string;
	fieldErrors?: Partial<Record<ContactField, string>>;
	values?: Partial<Record<ContactField, string>>;
};
