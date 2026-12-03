"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from "@/i18n/navigation";

const locales = [
	{ value: "ko", label: "한국어" },
	{ value: "en", label: "English" },
] as const;

const LocaleSwitcher = () => {
	const t = useTranslations("header");
	const locale = useLocale();
	const pathname = usePathname();
	const router = useRouter();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button aria-label={t("language")} variant="ghost">
						<Globe />
					</Button>
				}
			/>
			<DropdownMenuContent>
				<DropdownMenuGroup>
					<DropdownMenuRadioGroup
						onValueChange={(next: string) =>
							router.replace(pathname, { locale: next })
						}
						value={locale}
					>
						{locales.map(({ value, label }) => (
							<DropdownMenuRadioItem
								closeOnClick
								key={value}
								lang={value}
								value={value}
							>
								{label}
							</DropdownMenuRadioItem>
						))}
					</DropdownMenuRadioGroup>
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
export default LocaleSwitcher;
