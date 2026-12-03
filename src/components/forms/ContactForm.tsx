"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/actions/contact";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	NativeSelect,
	NativeSelectOption,
} from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { ContactField, ContactFormState } from "@/types/contact";

const initialState: ContactFormState = { status: "idle" };
const categories = ["solution", "support", "etc"] as const;

const ContactForm = () => {
	const t = useTranslations("contact.form");
	const formRef = useRef<HTMLFormElement>(null);
	const [state, action, pending] = useActionState(submitContact, initialState);

	// React 19는 action 종료 후 uncontrolled 필드를 defaultValue로 초기화한다.
	// 실패 시 서버가 돌려준 값을 defaultValue로 넣어 입력 내용이 사라지지 않게 한다.
	const values = state.values ?? {};
	const errors = state.fieldErrors ?? {};

	// 검증 실패 시 첫 번째 오류 필드로 포커스 이동
	useEffect(() => {
		if (!state.fieldErrors) return;
		formRef.current
			?.querySelector<HTMLElement>("[aria-invalid='true']")
			?.focus();
	}, [state]);

	const fieldProps = (field: ContactField) => ({
		id: `contact-${field}`,
		name: field,
		defaultValue: values[field],
		"aria-invalid": Boolean(errors[field]),
		"aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
	});

	const renderError = (field: ContactField) =>
		errors[field] ? (
			<FieldError id={`contact-${field}-error`}>{t(errors[field])}</FieldError>
		) : null;

	return (
		<form action={action} className="flex flex-col gap-6" ref={formRef}>
			<FieldGroup>
				<FieldGroup className="grid sm:grid-cols-2">
					<Field data-invalid={Boolean(errors.name)}>
						<FieldLabel htmlFor="contact-name">{t("name")}</FieldLabel>
						<Input
							{...fieldProps("name")}
							autoComplete="name"
							maxLength={20}
							required
						/>
						{renderError("name")}
					</Field>
					<Field data-invalid={Boolean(errors.company)}>
						<FieldLabel htmlFor="contact-company">{t("company")}</FieldLabel>
						<Input
							{...fieldProps("company")}
							autoComplete="organization"
							required
						/>
						{renderError("company")}
					</Field>
				</FieldGroup>

				<Field data-invalid={Boolean(errors.email)}>
					<FieldLabel htmlFor="contact-email">{t("email")}</FieldLabel>
					<Input
						{...fieldProps("email")}
						autoComplete="email"
						required
						type="email"
					/>
					{renderError("email")}
				</Field>

				<Field data-invalid={Boolean(errors.category)}>
					<FieldLabel htmlFor="contact-category">{t("category")}</FieldLabel>
					<NativeSelect
						{...fieldProps("category")}
						className="w-full"
						defaultValue={values.category ?? ""}
						// <select>는 마운트 후 defaultValue 변경이 반영되지 않으므로 값이 바뀌면 다시 마운트한다.
						key={values.category ?? ""}
						required
					>
						{/* NativeSelect는 옵션을 props로 넘기므로 모두 key를 단다 */}
						<NativeSelectOption disabled key="placeholder" value="">
							{t("categoryPlaceholder")}
						</NativeSelectOption>
						{categories.map((c) => (
							<NativeSelectOption key={c} value={t(`categories.${c}`)}>
								{t(`categories.${c}`)}
							</NativeSelectOption>
						))}
					</NativeSelect>
					{renderError("category")}
				</Field>

				<Field data-invalid={Boolean(errors.content)}>
					<FieldLabel htmlFor="contact-content">{t("content")}</FieldLabel>
					<Textarea
						{...fieldProps("content")}
						minLength={10}
						placeholder={t("contentPlaceholder")}
						required
						rows={8}
					/>
					{renderError("content")}
				</Field>
			</FieldGroup>

			<Button className="w-full" disabled={pending} size="lg" type="submit">
				{pending && <Spinner data-icon="inline-start" />}
				{pending ? t("submitting") : t("submit")}
			</Button>

			{state.status === "success" && state.message && (
				<Alert>
					<CircleCheck />
					<AlertTitle>{t(state.message)}</AlertTitle>
				</Alert>
			)}
			{state.status === "error" && state.message && (
				<Alert variant="destructive">
					<CircleAlert />
					<AlertTitle>{t(state.message)}</AlertTitle>
				</Alert>
			)}
		</form>
	);
};
export default ContactForm;
