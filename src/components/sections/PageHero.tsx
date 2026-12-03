import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { delay, fadeUp, riseUp } from "@/lib/motion";
import { type SolutionId, solutions } from "@/lib/solutions";
import { cn } from "@/lib/utils";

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
		<section className="dark text-foreground bg-slate-900">
			<div className="mx-auto max-w-7xl px-4 pt-36 pb-16 sm:px-8 md:pt-44 md:pb-20">
				<div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
					<div className="flex flex-col gap-6 lg:col-span-7">
						<p
							className={cn(
								"text-chart-1 font-mono text-sm tracking-wide md:text-base",
								fadeUp,
							)}
						>
							{name}
						</p>
						<h1 className="my-[-0.2em] overflow-hidden py-[0.2em]">
							<span
								className={cn(
									"block leading-none",
									current
										? "font-audiowide text-6xl sm:text-8xl md:text-9xl"
										: "text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl",
									riseUp,
								)}
								style={delay(0.1)}
							>
								{code}
							</span>
						</h1>
						<p
							className={cn(
								"text-2xl font-bold text-balance break-keep md:text-3xl",
								fadeUp,
							)}
							style={delay(0.3)}
						>
							{tagline}
						</p>
					</div>

					{(description || aside) && (
						<div
							className={cn("flex flex-col gap-8 lg:col-span-5", fadeUp)}
							style={delay(0.45)}
						>
							{description && (
								<p className="text-muted-foreground text-pretty break-keep md:text-lg">
									{description}
								</p>
							)}
							{aside}
						</div>
					)}
				</div>

				{current && (
					<div
						className={cn(
							"mt-14 flex flex-col gap-6 border-t pt-8 md:mt-20 lg:flex-row lg:items-center lg:justify-between",
							fadeUp,
						)}
						style={delay(0.6)}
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
													variant: isCurrent ? "default" : "secondary",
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
					</div>
				)}
			</div>
		</section>
	);
};
export default PageHero;
