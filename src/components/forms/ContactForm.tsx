"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/actions/contact";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Field,
	FieldContent,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { ContactField, ContactFormState } from "@/types/contact";
import PrivacyNoticeDialog from "./PrivacyNoticeDialog";

const initialState: ContactFormState = { status: "idle" };
const categories = ["solution", "support", "etc"] as const;

const ContactForm = () => {
	const t = useTranslations("contact.form");
	const formRef = useRef<HTMLFormElement>(null);
	const [state, action, pending] = useActionState(submitContact, initialState);

	const categoryItems = categories.map((c) => {
		const label = t(`categories.${c}`);
		return { value: label, label };
	});

	const values = state.values ?? {};
	const errors = state.fieldErrors ?? {};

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

				<FieldGroup className="grid sm:grid-cols-2">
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
					<Field data-invalid={Boolean(errors.phone)}>
						<FieldLabel htmlFor="contact-phone">{t("phone")}</FieldLabel>
						<Input
							{...fieldProps("phone")}
							autoComplete="tel"
							maxLength={20}
							type="tel"
						/>
						{renderError("phone")}
					</Field>
				</FieldGroup>

				<Field data-invalid={Boolean(errors.category)}>
					<FieldLabel htmlFor="contact-category">{t("category")}</FieldLabel>
					<Select
						defaultValue={values.category || null}
						id="contact-category"
						items={categoryItems}
						key={values.category ?? ""}
						name="category"
						required
					>
						<SelectTrigger
							aria-describedby={
								errors.category ? "contact-category-error" : undefined
							}
							aria-invalid={Boolean(errors.category)}
							className="w-full"
						>
							<SelectValue placeholder={t("categoryPlaceholder")} />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{categoryItems.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.label}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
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

				<Field data-invalid={Boolean(errors.privacy)} orientation="horizontal">
					<FieldContent>
						<div className="flex items-center gap-2">
							<Checkbox
								aria-describedby={
									errors.privacy ? "contact-privacy-error" : undefined
								}
								aria-invalid={Boolean(errors.privacy)}
								defaultChecked={values.privacy === "on"}
								id="contact-privacy"
								key={values.privacy ?? ""}
								name="privacy"
								required
							/>
							<FieldLabel htmlFor="contact-privacy">{t("privacy")}</FieldLabel>
							<PrivacyNoticeDialog notice="privacyNotice" />
						</div>
						{renderError("privacy")}
					</FieldContent>
				</Field>

				<Field
					data-invalid={Boolean(errors.phoneConsent)}
					orientation="horizontal"
				>
					<FieldContent>
						<div className="flex items-center gap-2">
							<Checkbox
								aria-describedby={
									errors.phoneConsent ? "contact-phoneConsent-error" : undefined
								}
								aria-invalid={Boolean(errors.phoneConsent)}
								defaultChecked={values.phoneConsent === "on"}
								id="contact-phoneConsent"
								key={values.phoneConsent ?? ""}
								name="phoneConsent"
							/>
							<FieldLabel htmlFor="contact-phoneConsent">
								{t("phoneConsent")}
							</FieldLabel>
							<PrivacyNoticeDialog notice="phoneNotice" />
						</div>
						{renderError("phoneConsent")}
					</FieldContent>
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
