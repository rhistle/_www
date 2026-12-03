import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { rampBorder } from "@/lib/ramp";
import { cn } from "@/lib/utils";

/**
 * 여러 페이지가 함께 쓰는 구성 블록.
 * 카드 대신 1px 구분선과 12열 그리드로 내용을 나눈다.
 */

/** 섹션 사이 전체 폭 구분선 */
export const Band = ({ children }: { children: ReactNode }) => (
	<div className="border-t">{children}</div>
);

export const BulletList = ({
	items,
	className,
}: {
	items: string[];
	className?: string;
}) => (
	<ul
		className={cn(
			"text-muted-foreground marker:text-chart-2 flex list-disc flex-col gap-1.5 ps-5",
			className,
		)}
	>
		{items.map((item) => (
			<li className="break-keep" key={item}>
				{item}
			</li>
		))}
	</ul>
);

/** dl 안에서 쓰는 작은 라벨 + 내용 */
export const Field = ({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) => (
	<div className="flex flex-col gap-2">
		<dt className="text-muted-foreground text-sm font-semibold">{label}</dt>
		<dd>{children}</dd>
	</div>
);

export type CompareItem = {
	before: string;
	beforeDesc: string;
	after: string;
	afterDesc: string;
};

/** 기존 방식 → 우리 방식을 한 행씩 짝지어 보여 준다. */
export const CompareRows = ({
	beforeLabel,
	afterLabel,
	items,
}: {
	beforeLabel: string;
	afterLabel: string;
	items: CompareItem[];
}) => (
	<div className="mt-12 md:mt-16">
		<div className="text-muted-foreground hidden gap-8 border-b pb-4 text-sm font-semibold md:grid md:grid-cols-12">
			<p className="md:col-span-5">{beforeLabel}</p>
			<p className="text-primary md:col-span-6 md:col-start-7">{afterLabel}</p>
		</div>
		<ul>
			{items.map((item) => (
				<li
					className="grid gap-4 border-b py-8 md:grid-cols-12 md:gap-8 md:py-10"
					key={item.after}
				>
					<div className="flex flex-col gap-2 md:col-span-5">
						<p className="text-muted-foreground font-semibold break-keep">
							{item.before}
						</p>
						<p className="text-muted-foreground text-pretty break-keep">
							{item.beforeDesc}
						</p>
					</div>
					<ArrowRight
						aria-hidden="true"
						className="text-primary size-6 rotate-90 md:col-span-1 md:mt-0.5 md:rotate-0 md:justify-self-center"
					/>
					<div className="flex flex-col gap-2 md:col-span-6">
						<h3 className="text-2xl font-bold tracking-tight break-keep md:text-3xl">
							{item.after}
						</h3>
						<p className="text-pretty break-keep md:text-lg">
							{item.afterDesc}
						</p>
					</div>
				</li>
			))}
		</ul>
	</div>
);

export type Column = {
	name: string;
	meta?: string;
	summary?: string;
	items?: string[];
};

/**
 * 나란히 놓인 열. numbered면 순서를 뜻하는 단계 번호를 붙이고 위쪽 선을 진하게 한다.
 * 열 수는 className(grid-cols-*)으로 정한다.
 */
export const ColumnGrid = ({
	items,
	numbered = false,
	size = "md",
	className,
}: {
	items: Column[];
	numbered?: boolean;
	size?: "md" | "lg";
	className?: string;
}) => (
	<ol className={cn("mt-12 grid gap-10 md:mt-16", className)}>
		{items.map((item, i) => (
			<li
				className={cn(
					"flex flex-col gap-4 pt-6",
					numbered ? cn("border-t-2", rampBorder(i, items.length)) : "border-t",
				)}
				key={item.name}
			>
				{numbered && (
					<p className="text-primary font-mono text-sm font-semibold">
						{String(i + 1).padStart(2, "0")}
					</p>
				)}
				<div className="flex flex-col gap-1">
					<h3
						className={cn(
							"font-bold tracking-tight text-balance",
							size === "lg" ? "text-2xl md:text-3xl" : "text-xl",
						)}
					>
						{item.name}
					</h3>
					{item.meta && (
						<p className="text-primary font-mono text-sm">{item.meta}</p>
					)}
				</div>
				{item.summary && (
					<p
						className={cn(
							"text-pretty break-keep",
							size === "lg" ? "md:text-lg" : "text-muted-foreground",
						)}
					>
						{item.summary}
					</p>
				)}
				{item.items && (
					<div className={cn(size === "md" && "text-sm")}>
						<BulletList items={item.items} />
					</div>
				)}
			</li>
		))}
	</ol>
);

export type NameRow = { name: string; desc: string };

/** 이름을 크게, 설명을 옆에 둔 행 목록 */
export const NameRows = ({ items }: { items: NameRow[] }) => (
	<ul className="mt-12 border-t md:mt-16">
		{items.map((item) => (
			<li
				className="grid gap-3 border-b py-8 md:grid-cols-12 md:items-baseline md:gap-8"
				key={item.name}
			>
				<h3 className="text-3xl font-bold tracking-tight break-keep md:col-span-5 lg:text-4xl">
					{item.name}
				</h3>
				<p className="text-muted-foreground text-pretty break-keep md:col-span-7 md:text-lg">
					{item.desc}
				</p>
			</li>
		))}
	</ul>
);

export type Metric = {
	value: string | number;
	suffix: string;
	label: string;
	desc?: string;
	source?: string;
};

/** 수치 목록. 숫자는 Geist Mono, 단위만 primary. */
export const MetricList = ({
	items,
	sourceLabel,
	className,
}: {
	items: Metric[];
	sourceLabel?: string;
	className?: string;
}) => (
	<ul className={cn("grid gap-y-10 sm:grid-cols-2", className)}>
		{items.map((item) => (
			<li
				className="border-chart-2 flex flex-col gap-3 border-t pt-6 sm:border-s sm:border-t-0 sm:ps-6 sm:pt-0"
				key={item.label}
			>
				<p className="flex items-baseline font-bold">
					<span className="font-mono text-5xl tracking-tight tabular-nums xl:text-6xl">
						{item.value}
					</span>
					<span className="text-primary text-3xl xl:text-4xl">
						{item.suffix}
					</span>
				</p>
				<p className="font-semibold break-keep md:text-lg">{item.label}</p>
				{item.desc && (
					<p className="text-muted-foreground text-sm break-keep">
						{item.desc}
					</p>
				)}
				{item.source && (
					<p className="text-muted-foreground text-xs">
						{sourceLabel} · {item.source}
					</p>
				)}
			</li>
		))}
	</ul>
);
