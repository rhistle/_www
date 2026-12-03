import { cn } from "@/lib/utils";

/** 섹션 제목과 설명. 제목 위 작은 라벨(eyebrow)은 쓰지 않는다. */
const SectionHeading = ({
	title,
	description,
	className,
}: {
	title: string;
	description?: string;
	className?: string;
}) => (
	<div className={cn("flex flex-col gap-4", className)}>
		<h2 className="text-3xl font-bold text-balance break-keep md:text-4xl xl:text-5xl">
			{title}
		</h2>
		{description && (
			<p className="text-muted-foreground max-w-3xl break-keep md:text-lg">
				{description}
			</p>
		)}
	</div>
);
export default SectionHeading;
