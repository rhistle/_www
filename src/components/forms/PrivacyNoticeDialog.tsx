"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

const rows = ["purpose", "items", "retention"] as const;

const PrivacyNoticeDialog = ({
	notice,
}: {
	notice: "privacyNotice" | "phoneNotice";
}) => {
	const t = useTranslations(`contact.form.${notice}`);

	return (
		<Dialog>
			<DialogTrigger render={<Button variant="outline">{t("view")}</Button>} />
			<DialogContent showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>{t("title")}</DialogTitle>
					<DialogDescription>{t("description")}</DialogDescription>
				</DialogHeader>
				<dl className="grid grid-cols-[5rem_1fr] border-t">
					{rows.map((key) => (
						<div
							className="col-span-2 grid grid-cols-subgrid border-b py-3"
							key={key}
						>
							<dt className="text-muted-foreground font-semibold">
								{t(`${key}Label`)}
							</dt>
							<dd className="break-keep">{t(key)}</dd>
						</div>
					))}
				</dl>
				<p className="text-muted-foreground break-keep">{t("refusal")}</p>
				<DialogFooter>
					<DialogClose render={<Button>{t("close")}</Button>} />
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
export default PrivacyNoticeDialog;
