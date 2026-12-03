import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import {
	Band,
	BulletList,
	type Column,
	ColumnGrid,
	type Metric,
} from "@/components/sections/blocks";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import PartnerGrid from "@/components/sections/PartnerGrid";
import SectionHeading from "@/components/sections/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { brochures } from "@/lib/brochures";
import { rampBg } from "@/lib/ramp";
import { buildMetadata } from "@/lib/seo";
import { type SolutionId, solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "company" });

	return buildMetadata({
		locale,
		path: "/company",
		description: t("description"),
	});
}

type Fact = { label: string; value: string };
type Product = { id: SolutionId; name: string; desc: string };
type Industry = {
	name: string;
	en: string;
	traits: string[];
	projects: string[];
};
type Award = { year: string; name: string };

/** 연혁 연도(최신순). 문구는 messages(history.entries.*)에 있다. */
const years = [
	"2025",
	"2024",
	"2023",
	"2022",
	"2021",
	"2020",
	"2018",
	"2017",
	"2016",
	"2015",
	"2014",
	"2013",
	"2012",
	"2011",
	"2010",
	"2009",
	"2008",
	"2007",
	"2006",
	"2005",
] as const;

const CompanyPage = () => {
	const t = useTranslations("company");
	const tFlow = useTranslations("home.flow");
	const tHistory = useTranslations("history");

	const stats = t.raw("overview.stats") as Metric[];
	const facts = t.raw("overview.facts") as Fact[];
	const coreValues = t.raw("values.core.items") as string[];
	const products = t.raw("products.items") as Product[];
	const industries = t.raw("industry.items") as Industry[];
	const awards = t.raw("awards.items") as Award[];

	return (
		<main>
			<PageHero
				aside={
					// 배너 오른쪽의 핵심 수치
					<dl className="grid grid-cols-2 gap-6 border-t pt-6">
						{stats.map((stat) => (
							<div className="flex flex-col gap-1" key={stat.label}>
								<dt className="text-muted-foreground order-2 text-sm">
									{stat.label}
								</dt>
								<dd className="order-1 font-mono text-4xl font-bold tracking-tight tabular-nums">
									{stat.value}
									<span className="text-chart-1">{stat.suffix}</span>
								</dd>
							</div>
						))}
					</dl>
				}
				code={t("hero.code")}
				name={t("hero.name")}
				tagline={t("hero.tagline")}
			/>

			{/* 한 문장 소개와 회사 개요 */}
			<PageSection>
				<div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
					<div className="flex flex-col gap-6 lg:col-span-8">
						<p className="text-muted-foreground text-lg font-semibold break-keep md:text-xl">
							{t("overview.lead")}
						</p>
						<h2 className="text-3xl leading-tight font-bold tracking-tight text-balance break-keep md:text-4xl xl:text-5xl">
							{t("overview.statement")}
							<span className="text-primary">{t("overview.highlight")}</span>
							{t("overview.end")}
						</h2>
						<BulletList
							className="mt-2 md:text-lg"
							items={t.raw("overview.outline") as string[]}
						/>
					</div>
					<dl className="border-t lg:col-span-4 lg:self-end">
						{facts.map((fact) => (
							<div
								className="flex items-baseline justify-between gap-6 border-b py-4"
								key={fact.label}
							>
								<dt className="text-muted-foreground text-sm font-semibold">
									{fact.label}
								</dt>
								<dd className="text-end font-semibold md:text-lg">
									{fact.value}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</PageSection>

			{/* 비전·미션·가치. 어두운 면 하나로 페이지 가운데를 잡는다. */}
			<section className="dark bg-background text-foreground">
				<PageSection>
					<SectionHeading
						description={t("values.description")}
						title={t("values.title")}
					/>
					<dl className="mt-12 border-t md:mt-16">
						{(["vision", "mission"] as const).map((key) => (
							<div
								className="grid gap-3 border-b py-8 md:grid-cols-12 md:gap-8 md:py-10"
								key={key}
							>
								<dt className="text-chart-1 font-mono text-sm font-semibold md:col-span-3 md:pt-2">
									{t(`values.${key}.label`)}
								</dt>
								<dd className="text-2xl leading-snug font-bold tracking-tight text-balance break-keep md:col-span-9 md:text-4xl">
									{t(`values.${key}.text`)}
								</dd>
							</div>
						))}
						<div className="grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
							<dt className="text-chart-1 font-mono text-sm font-semibold md:col-span-3 md:pt-2">
								{t("values.core.label")}
							</dt>
							<dd className="flex flex-col gap-6 md:col-span-9">
								<ul className="flex flex-col gap-1">
									{coreValues.map((value) => (
										<li
											className="text-2xl font-bold tracking-tight md:text-4xl"
											key={value}
										>
											{value}
										</li>
									))}
								</ul>
								<p className="text-muted-foreground max-w-2xl text-pretty break-keep md:text-lg">
									{t("values.core.text")}
								</p>
							</dd>
						</div>
					</dl>
				</PageSection>
			</section>

			{/* 제품 세 가지. 각 솔루션 페이지로 이어진다. */}
			<PageSection>
				<SectionHeading
					description={t("products.description")}
					title={t("products.title")}
				/>
				<ul className="mt-12 border-t md:mt-16">
					{products.map((item) => {
						const href = solutions.find((s) => s.id === item.id)?.href;
						return (
							<li
								className="grid gap-4 border-b py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
								key={item.id}
							>
								<div className="flex flex-col gap-1 md:col-span-5">
									<h3 className="text-3xl font-bold tracking-tight lg:text-4xl">
										{item.name}
									</h3>
									<p className="text-primary font-mono text-sm">
										{tFlow(`${item.id}.desc`)}
									</p>
								</div>
								<p className="text-muted-foreground text-pretty break-keep md:col-span-5 md:text-lg">
									{item.desc}
								</p>
								{href && (
									<Link
										className={buttonVariants({
											variant: "link",
											className:
												"justify-self-start md:col-span-2 md:justify-self-end",
										})}
										href={href}
									>
										{t("products.link")}
										<ArrowRight aria-hidden="true" data-icon="inline-end" />
										<span className="sr-only">: {item.name}</span>
									</Link>
								)}
							</li>
						);
					})}
				</ul>
				<p className="text-muted-foreground mt-6 text-sm">
					{t("products.nexumm")}
				</p>
			</PageSection>

			{/* 서비스 네 영역 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("services.description")}
						title={t("services.title")}
					/>
					<ColumnGrid
						className="md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
						items={t.raw("services.items") as Column[]}
					/>
				</PageSection>
			</Band>

			{/* 산업별 주요 특성과 추진 사업 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("industry.description")}
						title={t("industry.title")}
					/>
					<div className="mt-12 md:mt-16">
						<div className="text-muted-foreground hidden gap-8 border-b pb-4 text-sm font-semibold lg:grid lg:grid-cols-12">
							<p className="lg:col-span-4 lg:col-start-5">
								{t("industry.traitsLabel")}
							</p>
							<p className="lg:col-span-4">{t("industry.projectsLabel")}</p>
						</div>
						<ul>
							{industries.map((item) => (
								<li
									className="grid gap-6 border-b py-8 lg:grid-cols-12 lg:gap-8"
									key={item.name}
								>
									<div className="flex flex-col gap-1 lg:col-span-4">
										<h3 className="text-2xl font-bold tracking-tight break-keep md:text-3xl">
											{item.name}
										</h3>
										<p className="text-primary font-mono text-sm">{item.en}</p>
									</div>
									<dl className="contents">
										<div className="flex flex-col gap-2 lg:col-span-4">
											<dt className="text-muted-foreground text-sm font-semibold lg:sr-only">
												{t("industry.traitsLabel")}
											</dt>
											<dd>
												<BulletList items={item.traits} />
											</dd>
										</div>
										<div className="flex flex-col gap-2 lg:col-span-4">
											<dt className="text-muted-foreground text-sm font-semibold lg:sr-only">
												{t("industry.projectsLabel")}
											</dt>
											<dd>
												<BulletList items={item.projects} />
											</dd>
										</div>
									</dl>
								</li>
							))}
						</ul>
					</div>
				</PageSection>
			</Band>

			{/* 인증과 특허 */}
			<Band>
				<PageSection>
					<SectionHeading title={t("awards.title")} />
					<ul className="mt-12 grid gap-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-6">
						{awards.map((item) => (
							<li className="flex flex-col gap-3 border-t pt-6" key={item.name}>
								<p className="text-primary font-mono text-sm font-semibold">
									{item.year}
								</p>
								<p className="text-lg font-bold tracking-tight text-balance break-keep">
									{item.name}
								</p>
							</li>
						))}
					</ul>
				</PageSection>
			</Band>

			{/* 연혁 */}
			<Band>
				<PageSection className="grid grid-cols-1 gap-6 md:grid-cols-2">
					{/* 항상 sticky: inView에 따라 토글하면 화면이 튄다 */}
					<div className="flex flex-col gap-4 self-start md:sticky md:top-24">
						<h2 className="text-3xl font-bold break-keep md:text-4xl xl:text-5xl">
							{tHistory("heading")}
						</h2>
						<p className="text-muted-foreground max-w-xs leading-relaxed">
							{tHistory("description1")} {tHistory("description2")}
						</p>
					</div>

					<ol className="border-chart-1 flex flex-col gap-12 border-s py-2 ps-6">
						{years.map((year, i) => (
							<li className="relative" key={year}>
								<span
									aria-hidden="true"
									// 최근 연도일수록 짙은 파랑(목록은 최신순)
									className={cn(
										"absolute -start-7.25 top-2.5 size-2 rounded-full",
										rampBg(years.length - 1 - i, years.length),
									)}
								/>
								<h3 className="font-mono text-2xl font-bold">
									{tHistory(`entries.${year}.date`)}
								</h3>
								<ul className="text-muted-foreground mt-2 flex flex-col gap-2">
									{(tHistory.raw(`entries.${year}.items`) as string[]).map(
										(item) => (
											<li className="leading-relaxed break-keep" key={item}>
												{item}
											</li>
										),
									)}
								</ul>
							</li>
						))}
					</ol>
				</PageSection>
			</Band>

			<Band>
				<PartnerGrid />
			</Band>

			<CtaBand href={brochures.company} name="company" />
		</main>
	);
};
export default CompanyPage;
