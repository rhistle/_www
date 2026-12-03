import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import {
	Band,
	BulletList,
	ColumnGrid,
	type CompareItem,
	CompareRows,
	Field,
	type Metric,
	MetricList,
	type NameRow,
	NameRows,
} from "@/components/sections/blocks";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { brochures } from "@/lib/brochures";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "nexumm" });

	return buildMetadata({
		locale,
		path: "/solutions/vx",
		description: t("vx.description"),
	});
}

type Step = { name: string; summary: string; items: string[] };
type Engine = { name: string; tech: string; summary: string; items: string[] };
type CaseItem = {
	title: string;
	subtitle: string;
	ongoing?: boolean;
	challenge: string;
	solutions: string[];
	results: string[];
	benefits: string[];
};
type RecordItem = { system: string; desc: string; version: string };

const NexummVxPage = () => {
	const t = useTranslations("nexumm.vx");
	const steps = t.raw("architecture.steps") as Step[];
	const engines = (t.raw("engines.items") as Engine[]).map((e) => ({
		name: e.name,
		meta: e.tech,
		summary: e.summary,
		items: e.items,
	}));
	const cases = t.raw("cases.items") as CaseItem[];
	const records = t.raw("records.items") as RecordItem[];

	return (
		<main>
			<PageHero
				code={t("hero.code")}
				current="vx"
				description={t("hero.description")}
				name={t("hero.name")}
				tagline={t("hero.tagline")}
			/>

			{/* 기존 관제의 한계 → Nexumm VX의 답 */}
			<PageSection>
				<SectionHeading
					description={t("compare.description")}
					title={t("compare.title")}
				/>
				<CompareRows
					afterLabel={t("compare.after")}
					beforeLabel={t("compare.before")}
					items={t.raw("compare.items") as CompareItem[]}
				/>
			</PageSection>

			{/* 5단계 아키텍처. 순서가 데이터가 흐르는 순서라 단계 번호를 붙인다. */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("architecture.description")}
						title={t("architecture.title")}
					/>
					<ColumnGrid
						className="md:grid-cols-2 lg:grid-cols-5 lg:gap-6"
						items={steps}
						numbered
					/>
					<div className="mt-12 flex flex-col gap-6 rounded-3xl border p-6 md:flex-row md:items-center md:justify-between md:p-8">
						<p className="max-w-3xl text-pretty break-keep md:text-lg">
							{t("architecture.corecode")}
						</p>
						<Link
							className={buttonVariants({ variant: "outline", size: "lg" })}
							href="/solutions/corecode"
						>
							{t("architecture.corecodeLink")}
							<ArrowRight aria-hidden="true" data-icon="inline-end" />
						</Link>
					</div>
				</PageSection>
			</Band>

			{/* CEP 엔진과 AI 예측 엔진 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("engines.description")}
						title={t("engines.title")}
					/>
					<ColumnGrid
						className="gap-12 md:grid-cols-2"
						items={engines}
						size="lg"
					/>
				</PageSection>
			</Band>

			{/* 적용 도메인 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("domains.description")}
						title={t("domains.title")}
					/>
					<NameRows items={t.raw("domains.items") as NameRow[]} />
				</PageSection>
			</Band>

			{/* 도입 효과 수치. 홈 실적 구간과 같은 구성. */}
			<Band>
				<PageSection className="grid gap-12 lg:grid-cols-12 lg:items-start">
					<SectionHeading
						className="lg:col-span-3"
						title={t("benefits.title")}
					/>
					<MetricList
						className="lg:col-span-9 lg:grid-cols-4"
						items={t.raw("benefits.items") as Metric[]}
					/>
				</PageSection>
			</Band>

			{/* 구축 사례(홈 성공 사례와 같은 행 구성)와 구축 실적 목록 */}
			<Band>
				<PageSection>
					<SectionHeading title={t("cases.title")} />

					<ol className="mt-12 border-t md:mt-16">
						{cases.map((item) => (
							<li
								className="grid gap-8 border-b py-10 md:py-14 lg:grid-cols-12 lg:gap-10"
								key={item.title}
							>
								<div className="flex flex-col items-start gap-3 lg:col-span-4">
									{item.ongoing && (
										<Badge variant="secondary">
											{t("cases.labels.ongoing")}
										</Badge>
									)}
									<h3 className="text-2xl font-bold tracking-tight break-keep md:text-3xl">
										{item.title}
									</h3>
									<p className="text-muted-foreground break-keep">
										{item.subtitle}
									</p>
								</div>

								<dl className="flex flex-col gap-6 lg:col-span-5">
									<Field label={t("cases.labels.challenge")}>
										<p className="text-lg text-pretty break-keep">
											{item.challenge}
										</p>
									</Field>
									<Field label={t("cases.labels.solutions")}>
										<BulletList items={item.solutions} />
									</Field>
								</dl>

								<dl className="flex flex-col gap-6 lg:col-span-3">
									<Field
										label={t(
											item.ongoing
												? "cases.labels.expected"
												: "cases.labels.benefits",
										)}
									>
										<ul className="flex flex-col gap-2">
											{item.benefits.map((benefit) => (
												<li
													className="text-primary text-xl leading-snug font-bold tracking-tight text-balance break-keep md:text-2xl"
													key={benefit}
												>
													{benefit}
												</li>
											))}
										</ul>
									</Field>
									<Field label={t("cases.labels.results")}>
										<BulletList items={item.results} />
									</Field>
								</dl>
							</li>
						))}
					</ol>

					<h3 className="mt-20 text-2xl font-bold tracking-tight md:text-3xl">
						{t("records.title")}
					</h3>
					<ul className="mt-8 border-t">
						{records.map((record) => (
							<li
								className="grid gap-2 border-b py-6 md:grid-cols-12 md:items-baseline md:gap-8"
								key={record.system}
							>
								<p className="font-semibold md:col-span-4 md:text-lg">
									{record.system}
								</p>
								<p className="text-muted-foreground text-pretty break-keep md:col-span-6">
									{record.desc}
								</p>
								<p className="text-muted-foreground font-mono text-sm md:col-span-2 md:text-end">
									{record.version}
								</p>
							</li>
						))}
					</ul>
				</PageSection>
			</Band>

			<CtaBand href={brochures.vx} name="nexummVx" />
		</main>
	);
};
export default NexummVxPage;
