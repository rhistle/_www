import { cn } from "@/lib/utils";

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
			<p className="text-muted-foreground break-keep md:text-lg">
				{description}
			</p>
		)}
	</div>
);
export default SectionHeading;
