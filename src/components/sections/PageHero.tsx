import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { fadeUp, heroEase } from "@/lib/motion";
import { type SolutionId, solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

/**
 * 하위 페이지 배너. 홈 히어로와 같은 단색 어두운 바탕에 글자로 힘을 준다.
 * 제목은 마스크 안에서 올라오고(홈 슬로건과 같은 움직임), 나머지는 뒤따라 나타난다.
 * 솔루션 페이지(current)는 제품 코드를 브랜드 서체로, 그 밖의 페이지는 본문 서체로 쓴다.
 * 오른쪽 열에는 설명과 aside(핵심 수치 등)를 둔다.
 * 솔루션 페이지는 아래 띠에 흐름 한 줄(들어오는 것 → 솔루션 → 나가는 것)과 세 솔루션 전환을 둔다.
 */
const PageHero = ({
	code,
	name,
	tagline,
	description,
	aside,
	current,
}: {
	code: string;
	name: string;
	tagline: string;
	description?: string;
	aside?: ReactNode;
	current?: SolutionId;
}) => {
	const t = useTranslations("home.flow");
	const self = solutions.find((s) => s.id === current);

	return (
		<section className="dark bg-background text-foreground">
			<div className="mx-auto max-w-7xl px-4 pt-36 pb-16 sm:px-8 md:pt-44 md:pb-20">
				<div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
					<div className="flex flex-col gap-6 lg:col-span-7">
						<m.p
							className="text-chart-1 font-mono text-sm tracking-wide md:text-base"
							{...fadeUp(0)}
						>
							{name}
						</m.p>
						<h1 className="-my-[0.2em] overflow-hidden py-[0.2em]">
							<m.span
								animate={{ y: 0 }}
								className={cn(
									"block leading-none",
									current
										? "font-(family-name:--font-audiowide) text-6xl sm:text-8xl md:text-9xl"
										: "text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl",
								)}
								initial={{ y: "120%" }}
								transition={{ duration: 0.9, delay: 0.1, ease: heroEase }}
							>
								{code}
							</m.span>
						</h1>
						<m.p
							className="text-2xl font-bold text-balance break-keep md:text-3xl"
							{...fadeUp(0.3)}
						>
							{tagline}
						</m.p>
					</div>

					{(description || aside) && (
						<m.div
							className="flex flex-col gap-8 lg:col-span-5"
							{...fadeUp(0.45)}
						>
							{description && (
								<p className="text-muted-foreground text-pretty break-keep md:text-lg">
									{description}
								</p>
							)}
							{aside}
						</m.div>
					)}
				</div>

				{current && (
					<m.div
						className="mt-14 flex flex-col gap-6 border-t pt-8 md:mt-20 lg:flex-row lg:items-center lg:justify-between"
						{...fadeUp(0.6)}
					>
						<p className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-2 text-sm break-keep">
							<span className="rounded-lg border border-dashed px-3 py-1.5">
								{t(`${current}.in.name`)}
							</span>
							<span
								aria-hidden="true"
								className="bg-chart-2 h-px w-6 sm:w-10"
							/>
							<span className="text-chart-1 font-semibold">{self?.name}</span>
							<span
								aria-hidden="true"
								className="bg-chart-2 h-px w-6 sm:w-10"
							/>
							<span className="rounded-lg border border-dashed px-3 py-1.5">
								{t(`${current}.out.name`)}
							</span>
						</p>
						<nav aria-label={t("label")}>
							<ul className="flex flex-wrap gap-2">
								{solutions.map((s) => {
									const isCurrent = s.id === current;
									return (
										<li key={s.id}>
											<Link
												aria-current={isCurrent ? "page" : undefined}
												className={buttonVariants({
													variant: isCurrent ? "default" : "outline",
													size: "lg",
												})}
												href={s.href}
											>
												{s.name}
											</Link>
										</li>
									);
								})}
							</ul>
						</nav>
					</m.div>
				)}
			</div>
		</section>
	);
};
export default PageHero;
