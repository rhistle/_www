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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { brochures } from "@/lib/brochures";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "corecode" });

	return buildMetadata({
		locale,
		path: "/solutions/corecode",
		description: t("description"),
	});
}

type Component = { name: string; summary: string; items: string[] };
type AdaptorTab = { id: string; tab: string; rows: NameRow[] };
type RecordGroup = { name: string; items: string[] };

const CoreCodePage = () => {
	const t = useTranslations("corecode");
	const components = t.raw("components.items") as Component[];
	const adaptorTabs = t.raw("adaptors.tabs") as AdaptorTab[];
	const recordGroups = t.raw("records.items") as RecordGroup[];

	return (
		<main>
			<PageHero
				code={t("hero.code")}
				current="corecode"
				description={t("hero.description")}
				name={t("hero.name")}
				tagline={t("hero.tagline")}
			/>

			{/* 현장 데이터 연계의 제약 → CoreCode */}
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

			{/* Speedy · Stable · Flexible */}
			<Band>
				<PageSection>
					<SectionHeading title={t("keyFeatures.title")} />
					<ColumnGrid
						className="gap-12 md:grid-cols-3 md:gap-8"
						items={t.raw("keyFeatures.items") as Column[]}
						size="lg"
					/>
				</PageSection>
			</Band>

			{/* 다섯 구성 요소. 이름 옆에 요약과 세부 기능을 둔 번호 행. */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("components.description")}
						title={t("components.title")}
					/>
					<ol className="mt-12 border-t md:mt-16">
						{components.map((item, i) => (
							<li
								className="grid gap-4 border-b py-8 md:grid-cols-12 md:gap-8 md:py-10"
								key={item.name}
							>
								<div className="flex flex-col gap-2 md:col-span-5">
									<p className="text-primary font-mono text-sm font-semibold">
										{String(i + 1).padStart(2, "0")}
									</p>
									<h3 className="text-2xl font-bold tracking-tight break-keep md:text-3xl">
										{item.name}
									</h3>
								</div>
								<div className="flex flex-col gap-4 md:col-span-7">
									<p className="text-pretty break-keep md:text-lg">
										{item.summary}
									</p>
									<BulletList items={item.items} />
								</div>
							</li>
						))}
					</ol>
				</PageSection>
			</Band>

			{/* 지원 Adaptor 목록을 분야별 탭으로 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("adaptors.description")}
						title={t("adaptors.title")}
					/>
					<Tabs
						className="mt-12 gap-8 md:mt-16"
						defaultValue={adaptorTabs[0].id}
					>
						{/* 좁은 화면에서는 탭 목록만 가로로 넘긴다 */}
						<div className="-mx-8 overflow-x-auto px-8 pb-2">
							<TabsList variant="line">
								{adaptorTabs.map((tab) => (
									<TabsTrigger key={tab.id} value={tab.id}>
										{tab.tab}
									</TabsTrigger>
								))}
							</TabsList>
						</div>
						{adaptorTabs.map((tab) => (
							<TabsContent key={tab.id} value={tab.id}>
								<dl className="border-t">
									{tab.rows.map((row) => (
										<div
											className="grid gap-2 border-b py-5 md:grid-cols-12 md:gap-8"
											key={row.name}
										>
											<dt className="font-semibold md:col-span-3">
												{row.name}
											</dt>
											<dd className="text-muted-foreground text-pretty md:col-span-9">
												{row.desc}
											</dd>
										</div>
									))}
								</dl>
							</TabsContent>
						))}
					</Tabs>
				</PageSection>
			</Band>

			{/* 성능 테스트 결과 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("performance.description")}
						title={t("performance.title")}
					/>
					<MetricList
						className="mt-12 md:mt-16 lg:grid-cols-4"
						items={t.raw("performance.items") as Metric[]}
					/>
				</PageSection>
			</Band>

			{/* 활용 분야 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("applications.description")}
						title={t("applications.title")}
					/>
					<NameRows items={t.raw("applications.items") as NameRow[]} />
				</PageSection>
			</Band>

			{/* 누적 실적 수치와 산업별 구축 분야 */}
			<Band>
				<PageSection>
					<SectionHeading
						description={t("records.description")}
						title={t("records.title")}
					/>
					<MetricList
						className="mt-12 md:mt-16 lg:grid-cols-3"
						items={t.raw("records.stats") as Metric[]}
					/>
					<ul className="mt-16 border-t">
						{recordGroups.map((group) => (
							<li
								className="grid gap-4 border-b py-8 md:grid-cols-12 md:gap-8"
								key={group.name}
							>
								<h3 className="text-xl font-bold tracking-tight break-keep md:col-span-4 md:text-2xl">
									{group.name}
								</h3>
								<BulletList
									className="sm:grid sm:grid-cols-2 sm:gap-x-8 md:col-span-8"
									items={group.items}
								/>
							</li>
						))}
					</ul>
				</PageSection>
			</Band>

			<CtaBand href={brochures.corecode} name="corecode" />
		</main>
	);
};
export default CoreCodePage;
