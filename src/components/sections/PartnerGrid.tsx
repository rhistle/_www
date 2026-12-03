import Image from "next/image";
import { useTranslations } from "next-intl";
import PageSection from "@/components/layout/PageSection";
import SectionHeading from "@/components/sections/SectionHeading";
import hyundaiAutoeverImg from "@/public/image/hyundaiAutoever.png";
import kpmgImg from "@/public/image/kpmg.png";
import lgCNSImg from "@/public/image/lgCNS.png";
import poscoICTImg from "@/public/image/poscoICT.png";
import pwcImg from "@/public/image/pwc.png";
import samsungSDSImg from "@/public/image/samsungSDS.png";
import skCnCImg from "@/public/image/skCnC.png";
import thiraImg from "@/public/image/thira.png";

const partners = [
	{ name: "Hyundai AutoEver", image: hyundaiAutoeverImg },
	{ name: "LG CNS", image: lgCNSImg },
	{ name: "POSCO ICT", image: poscoICTImg },
	{ name: "Samsung SDS", image: samsungSDSImg },
	{ name: "SK C&C", image: skCnCImg },
	{ name: "THIRA", image: thiraImg },
	{ name: "KPMG", image: kpmgImg },
	{ name: "PwC", image: pwcImg },
];

/** 파트너 로고. 같은 크기의 칸에 로고를 같은 높이로 맞춰 둔다(실적 구간과 같은 1px 구분선). */
const PartnerGrid = () => {
	const t = useTranslations("home");

	return (
		<PageSection className="grid gap-12 lg:grid-cols-12 lg:items-start">
			<SectionHeading className="lg:col-span-4" title={t("partners")} />

			<ul className="grid grid-cols-2 border-s border-t sm:grid-cols-4 lg:col-span-8">
				{partners.map((partner) => (
					<li
						className="flex h-24 items-center justify-center border-e border-b px-6 md:h-32"
						key={partner.name}
					>
						<div className="relative h-10 w-full max-w-36 md:h-12">
							<Image
								alt={t("partnerAlt", { name: partner.name })}
								className="object-contain grayscale transition hover:grayscale-0 motion-reduce:transition-none"
								fill
								sizes="144px"
								src={partner.image}
							/>
						</div>
					</li>
				))}
			</ul>
		</PageSection>
	);
};

export default PartnerGrid;
