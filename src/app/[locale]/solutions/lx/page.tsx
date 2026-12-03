import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import PageSection from "@/components/layout/PageSection";
import {
	Band,
	BulletList,
	type Column,
	ColumnGrid,
	type CompareItem,
	CompareRows,
	type Metric,
	MetricList,
	type NameRow,
	NameRows,
} from "@/components/sections/blocks";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
	const t = await getTranslations({ locale, namespace: "nexumm" });

	return buildMetadata({
		locale,
		path: "/solutions/lx",
		description: t("lx.description"),
	});
}

type CoreApp = {
	name: string;
	full: string;
	ko: string;
	summary: string;
	features: { title: string; desc: string }[];
};
type ExtendedApp = { name: string; full: string; desc: string };
type Scenario = {
	id: string;
	tab: string;
	app: string;
	title: string;
	outcomeLabel: string;
	steps: { time: string; title: string; items: string[]; outcome: string }[];
};
type LowCodeSide = { label: string; value: string; steps: string[] };

const NexummLxPage = () => {
	const t = useTranslations("nexumm.lx");
	const coreApps = t.raw("apps.core") as CoreApp[];
	const extendedApps = t.raw("apps.extended") as ExtendedApp[];
	const scenarios = t.raw("scenarios.items") as Scenario[];
	// 기존 개발 방식과 로우코드. 오른쪽(로우코드)은 어두운 면으로 강조한다.
	const lowcode = [
		{ side: t.raw("lowcode.before") as LowCodeSide, accent: false },
		{ side: t.raw("lowcode.after") as LowCodeSide, accent: true },
	];

	return (
		<main>
			<PageHero
				code={t("hero.code")}
				current="lx"
				description={t("hero.description")}
				name={t("hero.name")}
				tagline={t("hero.tagline")}
			/>

			{/* 개별 솔루션 → 하나의 플랫폼 */}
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

			{/* 핵심 애플리케이션(WMS, WES)은 크게 나란히, 확장 애플리케이션은 아래 한 줄로. */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("apps.description")}
						title={t("apps.title")}
					/>

					<div className="mt-12 grid gap-16 md:mt-16 lg:grid-cols-2 lg:gap-12">
						{coreApps.map((app) => (
							<article
								className="border-primary flex flex-col gap-8 border-t-2 pt-8"
								key={app.name}
							>
								<div className="flex flex-col gap-3">
									<h3 className="text-6xl leading-none font-bold tracking-tight md:text-7xl">
										{app.name}
									</h3>
									<p className="text-muted-foreground font-mono text-sm">
										{app.full} · {app.ko}
									</p>
									<p className="text-pretty break-keep md:text-lg">
										{app.summary}
									</p>
								</div>
								<div className="flex flex-col gap-4">
									<p className="text-muted-foreground text-sm font-semibold">
										{t("apps.featuresLabel")}
									</p>
									<ol className="border-t">
										{app.features.map((feature, i) => (
											<li
												className="grid grid-cols-[2rem_1fr] gap-x-3 gap-y-1 border-b py-4"
												key={feature.title}
											>
												<span className="text-primary pt-0.5 font-mono text-sm font-semibold">
													{String(i + 1).padStart(2, "0")}
												</span>
												<h4 className="font-semibold break-keep">
													{feature.title}
												</h4>
												<p className="text-muted-foreground col-start-2 text-sm text-pretty break-keep">
													{feature.desc}
												</p>
											</li>
										))}
									</ol>
								</div>
							</article>
						))}
					</div>

					<div className="mt-16 flex flex-col gap-6">
						<p className="text-muted-foreground text-sm font-semibold">
							{t("apps.extendedLabel")}
						</p>
						<ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
							{extendedApps.map((app) => (
								<li
									className="flex flex-col gap-2 border-t pt-5"
									key={app.name}
								>
									<p className="text-2xl font-bold tracking-tight">
										{app.name}
									</p>
									<p className="text-muted-foreground font-mono text-xs">
										{app.full}
									</p>
									<p className="text-muted-foreground text-sm text-pretty break-keep">
										{app.desc}
									</p>
								</li>
							))}
						</ul>
					</div>
				</PageSection>
			</Band>

			{/* 현장 시나리오 5개를 탭으로 전환한다. 각 시나리오는 4단계 흐름. */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("scenarios.description")}
						title={t("scenarios.title")}
					/>

					<Tabs
						className="mt-12 gap-10 md:mt-16"
						defaultValue={scenarios[0].id}
					>
						{/* 좁은 화면에서는 탭 목록만 가로로 넘긴다 */}
						<div className="-mx-8 overflow-x-auto px-8 pb-2">
							<TabsList variant="line">
								{scenarios.map((s) => (
									<TabsTrigger key={s.id} value={s.id}>
										{s.tab}
									</TabsTrigger>
								))}
							</TabsList>
						</div>

						{scenarios.map((s) => (
							<TabsContent key={s.id} value={s.id}>
								<div className="flex flex-wrap items-center gap-3">
									<Badge>{s.app}</Badge>
									<h3 className="text-2xl font-bold tracking-tight break-keep md:text-3xl">
										{s.title}
									</h3>
								</div>
								<ol className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
									{s.steps.map((step, i) => (
										<li
											className={cn(
												"flex flex-col gap-4 border-t-2 pt-5",
												rampBorder(i, s.steps.length),
											)}
											key={step.title}
										>
											<p className="text-primary font-mono text-sm font-semibold">
												{step.time}
											</p>
											<h4 className="text-lg font-bold tracking-tight break-keep">
												{step.title}
											</h4>
											<BulletList items={step.items} />
											<div className="mt-auto flex flex-col gap-1 border-t pt-4">
												<p className="text-muted-foreground text-xs font-semibold">
													{s.outcomeLabel}
												</p>
												<p className="text-base font-bold break-keep">
													{step.outcome}
												</p>
											</div>
										</li>
									))}
								</ol>
							</TabsContent>
						))}
					</Tabs>
				</PageSection>
			</Band>

			{/* 플랫폼 공용 AI 엔진 4가지 역할 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("ai.description")}
						title={t("ai.title")}
					/>
					<ColumnGrid
						className="md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
						items={t.raw("ai.items") as Column[]}
					/>
				</PageSection>
			</Band>

			{/* 기존 개발 방식(3–6개월)과 로우코드(일 단위)를 나란히 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("lowcode.description")}
						title={t("lowcode.title")}
					/>
					<div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
						{lowcode.map(({ side, accent }) => (
							<div
								className={cn(
									"flex flex-col gap-6 rounded-3xl p-8 md:p-10",
									accent ? "dark bg-background text-foreground" : "border",
								)}
								key={side.label}
							>
								<p className="text-muted-foreground text-sm font-semibold">
									{side.label}
								</p>
								<p
									className={cn(
										"font-mono text-5xl font-bold tracking-tight md:text-6xl",
										accent ? "text-chart-1" : "text-muted-foreground",
									)}
								>
									{side.value}
								</p>
								<ol className="flex flex-col gap-2 border-t pt-5">
									{side.steps.map((step, i) => (
										<li className="flex gap-3 break-keep" key={step}>
											<span className="text-muted-foreground font-mono text-sm">
												{i + 1}
											</span>
											{step}
										</li>
									))}
								</ol>
							</div>
						))}
					</div>
				</PageSection>
			</Band>

			{/* 연동·배포·보안·안정성 */}
			<Band>
				<PageSection>
					<SectionHeading title={t("operations.title")} />
					<NameRows items={t.raw("operations.items") as NameRow[]} />
				</PageSection>
			</Band>

			{/* 업계 벤치마크 수치(출처 표기) */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("metrics.description")}
						title={t("metrics.title")}
					/>
					<MetricList
						className="mt-12 md:mt-16 lg:grid-cols-3"
						items={t.raw("metrics.items") as Metric[]}
						sourceLabel={t("metrics.sourceLabel")}
					/>
				</PageSection>
			</Band>

			<CtaBand href={brochures.lx} name="nexummLx" />
		</main>
	);
};
export default NexummLxPage;
