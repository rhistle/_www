import Image from "next/image";
import { useTranslations } from "next-intl";
import { Separator } from "@/components/ui/separator";
import gsImg from "../../../public/image/gs.webp";
import innobizImg from "../../../public/image/innobiz.webp";
import kiboImg from "../../../public/image/kibo.webp";

const certifications = [
	{ name: "gs", image: gsImg },
	{ name: "innobiz", image: innobizImg },
	{ name: "kibo", image: kiboImg },
];

const SiteFooter = () => {
	const t = useTranslations("footer");

	return (
		<footer className="border-t py-10 md:py-16">
			<div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 text-sm sm:px-8 md:text-base">
				<div className="flex flex-col gap-6">
					<p className="text-primary font-(family-name:--font-audiowide) text-3xl">
						RHISTLE
					</p>
					<address className="text-muted-foreground flex flex-col gap-1 not-italic">
						<p className="flex flex-wrap items-center gap-x-4">
							<strong className="text-foreground font-bold">{t("name")}</strong>
							<span>{t("ceo")}</span>
						</p>
						<p>{t("address")}</p>
						<p className="flex flex-wrap items-center gap-x-2">
							<span>
								Tel:{" "}
								<a
									className="underline-offset-4 hover:underline"
									href="tel:+82230185114"
								>
									02-3018-5114
								</a>
							</span>
							<span aria-hidden="true">|</span>
							<span>FAX: 02-3018-3026</span>
							<span aria-hidden="true">|</span>
							<a
								className="underline-offset-4 hover:underline"
								href="mailto:contact@rhistle.com"
							>
								contact@rhistle.com
							</a>
						</p>
					</address>
				</div>

				<Separator />

				<div className="flex items-center justify-between gap-4">
					<small className="text-muted-foreground">
						© {new Date().getFullYear()} RHISTLE. All rights reserved.
					</small>
					<ul className="flex gap-4 md:gap-6 lg:gap-8">
						{certifications.map((certification) => (
							<li
								className="relative size-10 md:size-20 lg:size-30"
								key={certification.name}
							>
								<Image
									alt={t("certificationAlt", { name: certification.name })}
									className="object-contain"
									fill
									sizes="(min-width: 1024px) 120px, (min-width: 768px) 80px, 40px"
									src={certification.image}
								/>
							</li>
						))}
					</ul>
				</div>
			</div>
		</footer>
	);
};
export default SiteFooter;
