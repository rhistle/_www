import { ArrowRight } from "lucide-react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import PageSection from "@/components/layout/PageSection";
import CountUp from "@/components/motion/CountUp";
import { BulletList, Field } from "@/components/sections/blocks";
import CtaBand from "@/components/sections/CtaBand";
import PartnerGrid from "@/components/sections/PartnerGrid";
import SectionHeading from "@/components/sections/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { brochures } from "@/lib/brochures";
import { fadeUp, heroEase } from "@/lib/motion";
import { solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

/** 솔루션 목록의 구분선이 그려지기 시작하는 시점과 행 사이 간격(초) */
const LINE_START = 0.6;
const ROW_GAP = 0.12;

const stats = [
	{ id: "deployed", end: 400 },
	{ id: "customers", end: 50 },
	{ id: "projects", end: 220 },
] as const;

// 사례 문구는 messages(home.business.*)에 있고 여기서는 키만 쓴다.
const cases = ["Case 01", "Case 02", "Case 03", "Case 04"];

const HomePage = () => {
	const home = useTranslations("home");
	const header = useTranslations("header");
	const flow = useTranslations("home.flow");
	const business = useTranslations("home.business");

	const slogan = home("hero.subtitle");
	const words = slogan.split(" ");
	// 쉼표 뒤 구절(Benefit All.)은 chart-1로 강조한다.
	const comma = words.findIndex((w) => w.endsWith(","));

	return (
		<main>
			{/* 헤더와 같은 .dark 스코프: shadcn 토큰이 어두운 값으로 바뀐다 */}
			<section className="dark bg-background text-foreground relative overflow-hidden">
				<div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-4 pt-36 pb-10 sm:px-8 md:gap-24 md:pt-48 md:pb-14">
					{/*
					 * 슬로건은 단어 단위로 아래에서 올라오고(마스크 안에서), 설명과 버튼이 뒤따른다.
					 * MotionProvider의 reducedMotion="user"로 모션 축소 설정에서는 이동 없이 나타난다.
					 */}
					<div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
						<h1
							aria-label={slogan}
							className="text-5xl leading-[1.1] font-bold tracking-tight text-balance sm:text-7xl lg:col-span-8 lg:text-8xl"
						>
							{words.map((word, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: 같은 단어가 반복될 수 있는 고정 문장
								<Fragment key={`${word}-${i}`}>
									<span
										aria-hidden="true"
										className="-my-[0.25em] inline-block overflow-hidden py-[0.25em] align-bottom"
									>
										<m.span
											animate={{ y: 0 }}
											className={cn(
												"inline-block",
												comma >= 0 && i > comma && "text-chart-1",
											)}
											initial={{ y: "135%" }}
											transition={{
												duration: 0.9,
												delay: 0.1 + i * 0.07,
												ease: heroEase,
											}}
										>
											{word}
										</m.span>
									</span>
									{/* 단어 사이 공백은 inline-block 밖에 둬야 줄바꿈·간격이 유지된다 */}
									{i < words.length - 1 && " "}
								</Fragment>
							))}
						</h1>

						<m.div
							className="flex flex-col gap-6 lg:col-span-4"
							{...fadeUp(0.45)}
						>
							<p className="text-muted-foreground text-lg text-pretty break-keep">
								{home("hero.title")}
							</p>
							<div className="flex flex-wrap gap-3">
								<Link
									className={buttonVariants({ size: "lg" })}
									href="/contact"
								>
									{header("contact")}
									<ArrowRight aria-hidden="true" data-icon="inline-end" />
								</Link>
								<Link
									className={buttonVariants({ variant: "outline", size: "lg" })}
									href="/company"
								>
									{header("company")}
								</Link>
							</div>
						</m.div>
					</div>

					{/*
					 * 솔루션 목록. 세 솔루션을 화면 폭 전체의 큰 행으로 나란히 둔다.
					 * 등장: 구분선이 왼쪽부터 그려지고 행이 차례로 올라온다. 이후 각 행의 "입력 → 결과" 선 위로 데이터 펄스가 주기적으로 흐른다.
					 * 한 행에 마우스를 올리거나 포커스하면 나머지 행이 물러나고, 그 행의 선이 채워진다.
					 */}
					<nav aria-label={flow("label")}>
						<ul className="group/list relative">
							<m.span
								animate={{ scaleX: 1 }}
								aria-hidden="true"
								className="bg-border pointer-events-none absolute inset-x-0 top-0 h-px origin-left"
								initial={{ scaleX: 0 }}
								transition={{ duration: 1, delay: LINE_START, ease: heroEase }}
							/>
							{solutions.map((s, i) => {
								const rowDelay = LINE_START + 0.1 + i * ROW_GAP;
								return (
									<li className="relative" key={s.id}>
										<m.span
											animate={{ scaleX: 1 }}
											aria-hidden="true"
											className="bg-border pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left"
											initial={{ scaleX: 0 }}
											transition={{
												duration: 1,
												delay: rowDelay,
												ease: heroEase,
											}}
										/>
										<Link
											className="group/row focus-visible:ring-ring/50 block transition-opacity duration-300 outline-none group-hover/list:opacity-40 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-3 motion-reduce:transition-none"
											href={s.href}
										>
											<m.span
												className="flex flex-col gap-2 py-6 md:grid md:grid-cols-12 md:items-center md:gap-8 md:py-8"
												{...fadeUp(rowDelay + 0.1)}
											>
												<span className="flex items-center justify-between gap-4 md:col-span-5">
													<span className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
														{s.name}
													</span>
													<ArrowRight
														aria-hidden="true"
														className="size-6 md:hidden"
													/>
												</span>
												<span className="text-muted-foreground break-keep md:col-span-3 md:text-lg">
													{flow(`${s.id}.desc`)}
												</span>
												<span className="text-muted-foreground hidden items-center gap-3 text-sm break-keep md:col-span-4 md:flex">
													<span>{flow(`${s.id}.in.name`)}</span>
													<span
														aria-hidden="true"
														className="bg-border relative h-px flex-1 overflow-hidden"
													>
														{/* 호버 시 왼쪽부터 채워지는 선 */}
														<span className="bg-chart-2 absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover/row:scale-x-100 group-focus-visible/row:scale-x-100 motion-reduce:transition-none" />
														{/* 주기적으로 흐르는 데이터 펄스: 선 길이의 1/5짜리 조각이 왼쪽 밖에서 오른쪽 끝까지. 모션 축소 설정에서는 숨긴다. */}
														<m.span
															animate={{ x: ["-100%", "500%"] }}
															className="via-chart-1 absolute inset-y-0 left-0 w-1/5 bg-linear-to-r from-transparent to-transparent motion-reduce:hidden"
															initial={{ x: "-100%" }}
															transition={{
																duration: 1.4,
																delay: 2 + i * 0.5,
																ease: "easeInOut",
																repeat: Number.POSITIVE_INFINITY,
																repeatDelay: 2.6,
															}}
														/>
													</span>
													<span className="group-hover/row:text-foreground transition-colors duration-500">
														{flow(`${s.id}.out.name`)}
													</span>
													<ArrowRight
														aria-hidden="true"
														className="text-foreground size-5 shrink-0 transition-transform duration-300 group-hover/row:translate-x-1 motion-reduce:transition-none"
													/>
												</span>
											</m.span>
										</Link>
									</li>
								);
							})}
						</ul>
					</nav>
				</div>
			</section>

			{/* 실적 수치 */}
			<section className="border-b">
				<div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:items-end">
					<h2 className="text-3xl leading-tight font-bold text-balance break-keep md:text-4xl lg:col-span-5">
						{home("stats.first")}
						<br />
						{home("stats.second")}
					</h2>
					<ul className="grid grid-cols-1 sm:grid-cols-3 lg:col-span-7">
						{stats.map(({ id, end }) => (
							<li
								className="border-chart-2 flex flex-col gap-3 border-t py-6 sm:border-s sm:border-t-0 sm:px-6 sm:py-0 first:sm:border-s-0 first:sm:ps-0 lg:first:border-s lg:first:ps-6"
								key={id}
							>
								<p className="flex items-baseline font-bold">
									<CountUp
										className="font-mono text-5xl tracking-tight tabular-nums xl:text-6xl"
										duration={1000}
										end={end}
									/>
									<span
										aria-hidden="true"
										className="text-primary text-4xl xl:text-5xl"
									>
										+
									</span>
									<span className="sr-only">{end}+</span>
								</p>
								<p className="text-muted-foreground font-medium md:text-lg">
									{home(`stats.items.${id}`)}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/*
			 * 성공 사례. 카드 대신 한 사례를 한 행으로 둔다.
			 * 왼쪽: 사례 이름, 가운데: 과제와 해결, 오른쪽: 사업 성과(가장 크게)와 결과.
			 */}
			<PageSection>
				<SectionHeading title={business("title")} />

				<ol className="mt-12 border-t md:mt-16">
					{cases.map((id) => (
						<li
							className="grid gap-8 border-b py-10 md:py-14 lg:grid-cols-12 lg:gap-10"
							key={id}
						>
							<div className="flex flex-col gap-2 lg:col-span-4">
								<h3 className="text-2xl font-bold tracking-tight break-keep md:text-3xl">
									{business(`${id}.title`)}
								</h3>
								<p className="text-muted-foreground break-keep">
									{business(`${id}.subtitle`)}
								</p>
							</div>

							<dl className="flex flex-col gap-6 lg:col-span-5">
								<Field label="Challenge">
									<p className="text-lg text-pretty break-keep">
										{business(`${id}.challenge`)}
									</p>
								</Field>
								<Field label="Solutions">
									<BulletList
										items={business.raw(`${id}.solutions`) as string[]}
									/>
								</Field>
							</dl>

							<dl className="flex flex-col gap-6 lg:col-span-3">
								<Field label="Business Benefits">
									<ul className="flex flex-col gap-2">
										{(business.raw(`${id}.benefits`) as string[]).map(
											(item) => (
												<li
													className="text-primary text-xl leading-snug font-bold tracking-tight text-balance break-keep md:text-2xl"
													key={item}
												>
													{item}
												</li>
											),
										)}
									</ul>
								</Field>
								<Field label="Results">
									<BulletList
										items={business.raw(`${id}.results`) as string[]}
									/>
								</Field>
							</dl>
						</li>
					))}
				</ol>
			</PageSection>

			<PartnerGrid />

			<CtaBand href={brochures.company} name="company" />
		</main>
	);
};

export default HomePage;
