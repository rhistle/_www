import { ArrowRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

/**
 * 페이지의 마지막 구간. 히어로와 같은 어두운 바탕(.dark 스코프)으로 페이지를 닫고 문의로 보낸다.
 */
const CtaBand = ({ href, name }: { href?: string; name?: string }) => {
	const t = useTranslations("home.cta");
	// 쉼표 뒤 구절은 chart-1로 강조한다.
	const message = t("message");
	const cut = message.indexOf(", ");
	const lead = cut < 0 ? message : message.slice(0, cut + 2);
	const rest = cut < 0 ? "" : message.slice(cut + 2);

	return (
		<section className="dark bg-background text-foreground">
			<div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 sm:px-8 md:py-28 lg:flex-row lg:items-end lg:justify-between">
				<h2 className="max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-balance break-keep md:text-6xl">
					{lead}
					{rest && <span className="text-chart-1">{rest}</span>}
				</h2>
				<div className="flex flex-wrap gap-3">
					<Link className={buttonVariants({ size: "lg" })} href="/contact">
						{t("contact")}
						<ArrowRight aria-hidden="true" data-icon="inline-end" />
					</Link>
					{href && name && (
						<a
							className={buttonVariants({ variant: "outline", size: "lg" })}
							download={t(`download.${name}`)}
							href={href}
						>
							<Download aria-hidden="true" data-icon="inline-start" />
							{t(`name.${name}`)}
						</a>
					)}
				</div>
			</div>
		</section>
	);
};
export default CtaBand;
