import "../globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import ScrollToTopButton from "@/components/layout/ScrollToTopButton";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import MotionProvider from "@/components/motion/MotionProvider";
import { routing } from "@/i18n/routing";
import { buildMetadata, organizationJsonLd } from "@/lib/seo";

const audiowide = localFont({
	src: "../fonts/Audiowide-Regular.woff2",
	weight: "400",
	display: "swap",
	variable: "--font-audiowide",
});

// 숫자 표기용(통계, 기능 번호, 연혁 연도). 한글("2025년"의 "년")은 Pretendard로 폴백.
const geistMono = localFont({
	src: "../fonts/GeistMono-VariableFont_wght.woff2",
	weight: "100 900",
	display: "swap",
	variable: "--font-geist-mono",
	fallback: ["Pretendard Variable", "Pretendard", "monospace"],
});

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "home" });
	return buildMetadata({ locale, description: t("description") });
}

export default async function LocaleLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;

	if (!hasLocale(routing.locales, locale)) notFound();

	return (
		<html
			className={`${audiowide.variable} ${geistMono.variable} antialiased`}
			data-scroll-behavior="smooth"
			lang={locale}
		>
			<head>
				<meta
					content="847a27e4d83591c1e484375799ab1b5d844f3bc0"
					name="naver-site-verification"
				/>
				<meta
					content="f7UhvR4VHwm6tdM7q6TxMUSHnTZSvf20ZfwDzIgHvFs"
					name="google-site-verification"
				/>
			</head>
			<body>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: 정적 JSON-LD 구조화 데이터
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(organizationJsonLd(locale)),
					}}
					type="application/ld+json"
				/>
				<NextIntlClientProvider>
					<MotionProvider>
						<SiteHeader />
						{children}
						<SiteFooter />
					</MotionProvider>
					<ScrollToTopButton />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
