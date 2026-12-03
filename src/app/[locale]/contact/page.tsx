import { Download } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/forms/ContactForm";
import PageSection from "@/components/layout/PageSection";
import { Band } from "@/components/sections/blocks";
import PageHero from "@/components/sections/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { brochures } from "@/lib/brochures";
import { rampBorder } from "@/lib/ramp";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "contact" });

	return buildMetadata({
		locale,
		path: "/contact",
		description: t("description"),
	});
}

type Step = { name: string; desc: string };

/** 소개서 목록. CtaBand와 같은 파일 이름·표시 이름을 쓴다. */
const brochureList = [
	{ key: "company", href: brochures.company },
	{ key: "corecode", href: brochures.corecode },
	{ key: "nexummLx", href: brochures.lx },
	{ key: "nexummVx", href: brochures.vx },
] as const;

const ContactPage = () => {
	const t = useTranslations("contact");
	const tCta = useTranslations("home.cta");
	const steps = t.raw("intro.next.steps") as Step[];

	// 연락처: 이메일·전화는 바로 걸 수 있는 링크로
	const details = [
		{
			label: t("intro.emailLabel"),
			value: "contact@rhistle.com",
			href: "mailto:contact@rhistle.com",
		},
		{
			label: t("intro.phoneLabel"),
			value: "02-3018-5114",
			href: "tel:+82230185114",
		},
		{ label: t("intro.addressLabel"), value: t("intro.address") },
	];

	return (
		<main>
			<PageHero
				code={t("hero.code")}
				description={t("description")}
				name={t("hero.name")}
				tagline={t("hero.tagline")}
			/>

			{/* 모바일에서는 소개 → 폼 → 흐름 순서, 넓은 화면에서는 폼이 오른쪽 두 줄을 차지한다. */}
			<PageSection className="grid gap-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12">
				<div className="flex flex-col gap-10 lg:col-span-5">
					<div className="flex flex-col gap-4">
						<h2 className="text-3xl font-bold tracking-tight text-balance break-keep md:text-4xl xl:text-5xl">
							{t("intro.title")}
						</h2>
						<p className="text-muted-foreground text-pretty break-keep md:text-lg">
							{t("intro.description")}
						</p>
					</div>
					<dl className="border-t">
						{details.map((row) => (
							<div
								className="grid gap-1 border-b py-5 sm:grid-cols-[6rem_1fr] sm:gap-6"
								key={row.label}
							>
								<dt className="text-muted-foreground text-sm font-semibold sm:pt-1">
									{row.label}
								</dt>
								<dd className="text-lg font-semibold break-keep">
									{row.href ? (
										<a
											className="hover:text-primary underline-offset-4 transition-colors hover:underline"
											href={row.href}
										>
											{row.value}
										</a>
									) : (
										row.value
									)}
								</dd>
							</div>
						))}
					</dl>
				</div>

				<div className="flex flex-col gap-6 lg:col-span-7 lg:row-span-2">
					<h2 className="border-primary border-t-2 pt-6 text-2xl font-bold tracking-tight md:text-3xl">
						{t("intro.formTitle")}
					</h2>
					<ContactForm />
				</div>

				{/* 문의 후 흐름. 순서가 있어 단계 색을 쓴다. */}
				<div className="flex flex-col gap-6 lg:col-span-5">
					<h3 className="text-muted-foreground text-sm font-semibold">
						{t("intro.next.title")}
					</h3>
					<ol className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
						{steps.map((step, i) => (
							<li
								className={cn(
									"flex flex-col gap-2 border-t-2 pt-4",
									rampBorder(i, steps.length),
								)}
								key={step.name}
							>
								<p className="text-primary font-mono text-sm font-semibold">
									{String(i + 1).padStart(2, "0")}
								</p>
								<p className="text-lg font-bold">{step.name}</p>
								<p className="text-muted-foreground text-sm text-pretty break-keep">
									{step.desc}
								</p>
							</li>
						))}
					</ol>
				</div>
			</PageSection>

			{/* 소개서 내려받기 */}
			<Band>
				<PageSection className="grid gap-10 lg:grid-cols-12 lg:items-end">
					<div className="flex flex-col gap-3 lg:col-span-5">
						<h2 className="text-2xl font-bold tracking-tight md:text-3xl">
							{t("intro.brochures.title")}
						</h2>
						<p className="text-muted-foreground break-keep md:text-lg">
							{t("intro.brochures.description")}
						</p>
					</div>
					<ul className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
						{brochureList.map((b) => (
							<li key={b.key}>
								<a
									className={buttonVariants({ variant: "outline", size: "lg" })}
									download={tCta(`download.${b.key}`)}
									href={b.href}
								>
									<Download aria-hidden="true" data-icon="inline-start" />
									{tCta(`name.${b.key}`)}
								</a>
							</li>
						))}
					</ul>
				</PageSection>
			</Band>
		</main>
	);
};
export default ContactPage;
