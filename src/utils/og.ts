import { jsx } from '@/utils/jsx-factory';
import type { ReactNode } from 'react';
import satori, { type SatoriOptions } from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

import manrope from '@fontsource/manrope/files/manrope-latin-700-normal.woff?buffer';
import monoSemiBold from '@@/public/fonts/JetBrainsMono/JetBrainsMono-SemiBold.ttf?buffer';
import monoMedium from '@@/public/fonts/JetBrainsMono/JetBrainsMono-Medium.ttf?buffer';
import dmRegular from '@@/public/fonts/DM_Sans/DMSans-Regular.ttf?buffer';
import dmBold from '@@/public/fonts/DM_Sans/DMSans-Bold.ttf?buffer';

import beefImage from '@/assets/beef_nick.png?buffer';

export const PALETTE = {
	paper: '#f7f9fd',
	ink: '#10213d',
	inkSoft: '#41516b',
	inkFaint: '#536580',
	line: '#cdd7e7',
	navy: '#0a1220',
	navyRaised: '#111c30',
	navyCard: '#15233c',
	darkMuted: '#c5d4ea',
	darkFaint: '#8ea5c7',
	darkRule: '#243754',
	accent: '#2563eb',
	accentDeep: '#1255c8',
	highlight: '#8fbaff',
	teal: '#2dd4bf',
	green: '#4ade80',
	rose: '#fb7185',
	white: '#f8fafc',
} as const;

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const FONTS: SatoriOptions['fonts'] = [
	{ name: 'Manrope', data: manrope, weight: 700, style: 'normal' },
	{ name: 'DM Sans', data: dmRegular, weight: 400, style: 'normal' },
	{ name: 'DM Sans', data: dmBold, weight: 700, style: 'normal' },
	{ name: 'JetBrains Mono Variable', data: monoSemiBold, weight: 600, style: 'normal' },
	{ name: 'JetBrains Mono Variable', data: monoMedium, weight: 500, style: 'normal' },
];

const beefDataUri = `data:image/png;base64,${Buffer.from(beefImage).toString('base64')}`;

/** Normalize source imagery to the RGBA PNG representation Satori renders reliably. */
export async function pngDataUri(input: ArrayBuffer | Uint8Array | Buffer): Promise<string> {
	const png = await sharp(Buffer.from(input as ArrayBuffer)).ensureAlpha().png().toBuffer();
	return `data:image/png;base64,${png.toString('base64')}`;
}

const titleSize = (title: string, hasPhoto: boolean): number => {
	if (hasPhoto) {
		if (title.length <= 26) return 72;
		if (title.length <= 42) return 62;
		if (title.length <= 58) return 54;
		return 46;
	}
	if (title.length <= 28) return 82;
	if (title.length <= 50) return 70;
	if (title.length <= 72) return 58;
	return 50;
};

const brandFooter = (domain = 'nicknisi.com', inverse = false, avatar?: string): ReactNode =>
	jsx(
		'div',
		{ style: { display: 'flex', alignItems: 'center', gap: '14px', color: inverse ? PALETTE.white : PALETTE.ink } },
		avatar
			? jsx('img', {
					src: avatar,
					width: 44,
					height: 44,
					style: {
						width: '44px',
						height: '44px',
						borderRadius: '999px',
						objectFit: 'cover',
						border: `2px solid ${inverse ? PALETTE.darkRule : PALETTE.line}`,
					},
				})
			: null,
		jsx('img', { src: beefDataUri, width: 40, height: 40, style: { width: '40px', height: '40px' } }),
		jsx('div', { style: { display: 'flex', fontFamily: 'Manrope', fontWeight: 700, fontSize: 27 } }, 'Nick Nisi'),
		jsx('div', {
			style: {
				display: 'flex',
				width: '6px',
				height: '6px',
				borderRadius: '999px',
				background: inverse ? PALETTE.highlight : PALETTE.accentDeep,
			},
		}),
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					fontFamily: 'JetBrains Mono Variable',
					fontWeight: 500,
					fontSize: 20,
					color: inverse ? PALETTE.darkFaint : PALETTE.inkSoft,
				},
			},
			domain,
		),
	);

const evidenceLabel = (label: string, detail?: string, inverse = false): ReactNode =>
	jsx(
		'div',
		{
			style: {
				display: 'flex',
				alignItems: 'center',
				gap: '12px',
				fontFamily: 'JetBrains Mono Variable',
				fontSize: 15,
				fontWeight: 600,
				letterSpacing: 2,
				textTransform: 'uppercase',
				color: inverse ? PALETTE.highlight : PALETTE.accentDeep,
			},
		},
		jsx('div', {
			style: {
				display: 'flex',
				width: '10px',
				height: '10px',
				borderRadius: '999px',
				background: inverse ? PALETTE.teal : PALETTE.accent,
			},
		}),
		jsx('div', { style: { display: 'flex' } }, label),
		detail
			? jsx(
					'div',
					{ style: { display: 'flex', color: inverse ? PALETTE.darkFaint : PALETTE.inkFaint } },
					`· ${detail}`,
				)
			: null,
	);

const signalRule = (inverse = false): ReactNode =>
	jsx(
		'div',
		{ style: { display: 'flex', alignItems: 'center', width: '190px' } },
		jsx('div', {
			style: {
				display: 'flex',
				width: '174px',
				height: '2px',
				background: inverse ? PALETTE.darkRule : PALETTE.highlight,
			},
		}),
		jsx('div', {
			style: {
				display: 'flex',
				width: '10px',
				height: '10px',
				marginLeft: '6px',
				borderRadius: '999px',
				background: inverse ? PALETTE.highlight : PALETTE.accentDeep,
			},
		}),
	);

const eventDiagram = (): ReactNode =>
	jsx(
		'div',
		{
			style: {
				position: 'relative',
				display: 'flex',
				width: '300px',
				height: '300px',
				alignItems: 'center',
				justifyContent: 'center',
			},
		},
		...([290, 210, 130] as const).map((size) =>
			jsx('div', {
				style: {
					position: 'absolute',
					display: 'flex',
					width: `${size}px`,
					height: `${size}px`,
					border: `1px solid ${PALETTE.darkRule}`,
					borderRadius: '999px',
				},
			}),
		),
		jsx('div', {
			style: {
				display: 'flex',
				width: '16px',
				height: '16px',
				borderRadius: '999px',
				background: PALETTE.highlight,
			},
		}),
		jsx('div', {
			style: {
				position: 'absolute',
				display: 'flex',
				width: '86px',
				height: '2px',
				background: PALETTE.accent,
				right: '0px',
				top: '149px',
			},
		}),
	);

const proofPill = (kicker: string, value: string): ReactNode =>
	jsx(
		'div',
		{
			style: {
				display: 'flex',
				flexDirection: 'column',
				gap: '6px',
				flex: 1,
				padding: '16px 18px',
				borderRadius: '12px',
				background: PALETTE.navyRaised,
				border: `1px solid ${PALETTE.darkRule}`,
			},
		},
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					fontFamily: 'JetBrains Mono Variable',
					fontSize: 13,
					fontWeight: 600,
					letterSpacing: 1.8,
					textTransform: 'uppercase',
					color: PALETTE.teal,
				},
			},
			kicker,
		),
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					fontFamily: 'DM Sans',
					fontSize: 19,
					fontWeight: 700,
					color: PALETTE.white,
					lineHeight: 1.25,
				},
			},
			value,
		),
	);

/** Rich dark Workbench social card for the nicknisi.com homepage. */
export const homepageOgNode = (portraitUri: string): ReactNode =>
	jsx(
		'div',
		{
			style: {
				position: 'relative',
				display: 'flex',
				width: '100%',
				height: '100%',
				background: `linear-gradient(135deg, ${PALETTE.navy} 0%, #0f1b33 65%, #122242 100%)`,
				color: PALETTE.white,
				overflow: 'hidden',
			},
		},
		// Top cobalt accent rail
		jsx('div', {
			style: {
				position: 'absolute',
				top: 0,
				left: 0,
				display: 'flex',
				width: '100%',
				height: '6px',
				background: `linear-gradient(90deg, ${PALETTE.accent} 0%, ${PALETTE.teal} 100%)`,
			},
		}),
		// Subtle concentric circles behind right portrait
		...([460, 380] as const).map((size) =>
			jsx('div', {
				style: {
					position: 'absolute',
					right: `${228 - size / 2}px`,
					top: `${300 - size / 2}px`,
					display: 'flex',
					width: `${size}px`,
					height: `${size}px`,
					borderRadius: '999px',
					border: `1px solid rgba(143, 186, 255, 0.14)`,
				},
			}),
		),
		// Main two-column layout
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					boxSizing: 'border-box',
					width: '100%',
					height: '100%',
					padding: '50px 58px 44px',
					justifyContent: 'space-between',
					alignItems: 'stretch',
					gap: '42px',
				},
			},
			// Left editorial column
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'space-between',
						width: '660px',
					},
				},
				evidenceLabel('Engineering Manager', 'AI-Native DX', true),
				jsx(
					'div',
					{ style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								fontFamily: 'Manrope',
								fontWeight: 700,
								fontSize: 76,
								lineHeight: 0.96,
								letterSpacing: -2.6,
								color: PALETTE.white,
							},
						},
						'Hey, I’m ',
						jsx('span', { style: { color: PALETTE.highlight, marginLeft: '16px' } }, 'Nick Nisi.'),
					),
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								fontFamily: 'DM Sans',
								fontSize: 27,
								lineHeight: 1.35,
								color: PALETTE.darkMuted,
								maxWidth: '620px',
							},
						},
						'Building developer tools and teaching engineering teams how to ship reliably with coding agents.',
					),
				),
				jsx(
					'div',
					{ style: { display: 'flex', gap: '14px', width: '100%' } },
					proofPill('Build', 'karen · secondlook · sessions'),
					proofPill('Teach', 'Team workshops · Advisory'),
				),
				brandFooter('nicknisi.com · Omaha, NE', true),
			),
			// Right framed studio portrait (native 512x512 crispness at 348x348)
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						width: '374px',
					},
				},
				jsx(
					'div',
					{
						style: {
							display: 'flex',
							flexDirection: 'column',
							padding: '12px',
							borderRadius: '24px',
							background: PALETTE.navyRaised,
							border: `1.5px solid rgba(143, 186, 255, 0.28)`,
							boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
						},
					},
					jsx('img', {
						src: portraitUri,
						width: 348,
						height: 348,
						style: {
							width: '348px',
							height: '348px',
							borderRadius: '14px',
							objectFit: 'cover',
						},
					}),
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								justifyContent: 'space-between',
								alignItems: 'center',
								padding: '12px 6px 4px',
								fontFamily: 'JetBrains Mono Variable',
								fontSize: 13,
								fontWeight: 500,
								letterSpacing: 1.2,
								textTransform: 'uppercase',
								color: PALETTE.darkFaint,
							},
						},
						jsx('div', { style: { display: 'flex' } }, 'Build · Teach · Write · Speak'),
						jsx('div', { style: { display: 'flex', color: PALETTE.teal } }, '2027'),
					),
				),
			),
		),
	);

/** Rich dark Workbench social card for /workshops/ featuring the live signup-check receipt. */
export const workshopsOgNode = (portraitUri: string): ReactNode =>
	jsx(
		'div',
		{
			style: {
				position: 'relative',
				display: 'flex',
				width: '100%',
				height: '100%',
				background: `linear-gradient(135deg, ${PALETTE.navy} 0%, #0f1b33 65%, #122242 100%)`,
				color: PALETTE.white,
				overflow: 'hidden',
			},
		},
		jsx('div', {
			style: {
				position: 'absolute',
				top: 0,
				left: 0,
				display: 'flex',
				width: '100%',
				height: '6px',
				background: `linear-gradient(90deg, ${PALETTE.accent} 0%, ${PALETTE.teal} 100%)`,
			},
		}),
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					boxSizing: 'border-box',
					width: '100%',
					height: '100%',
					padding: '50px 56px 44px',
					justifyContent: 'space-between',
					alignItems: 'stretch',
					gap: '40px',
				},
			},
			// Left offer column
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'space-between',
						width: '588px',
					},
				},
				evidenceLabel('Hands-on Workshops', 'Typed Void LLC', true),
				jsx(
					'div',
					{ style: { display: 'flex', flexDirection: 'column', gap: '20px' } },
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								flexDirection: 'column',
								fontFamily: 'Manrope',
								fontWeight: 700,
								fontSize: 66,
								lineHeight: 0.96,
								letterSpacing: -2.2,
								color: PALETTE.white,
							},
						},
						jsx('div', { style: { display: 'flex' } }, 'Your agent says'),
						jsx(
							'div',
							{ style: { display: 'flex' } },
							'it’s done. ',
							jsx('span', { style: { color: PALETTE.highlight, marginLeft: '14px' } }, 'Is it?'),
						),
					),
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								fontFamily: 'DM Sans',
								fontSize: 24,
								lineHeight: 1.38,
								color: PALETTE.darkMuted,
								maxWidth: '550px',
							},
						},
						'One-day workshops, two-week repo sprints, and technical advisory for engineering teams.',
					),
				),
				brandFooter('nicknisi.com/workshops', true, portraitUri),
			),
			// Right workshop verification receipt card
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						width: '456px',
					},
				},
				jsx(
					'div',
					{
						style: {
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'space-between',
							boxSizing: 'border-box',
							height: '100%',
							padding: '32px 34px',
							borderRadius: '20px',
							background: PALETTE.navyCard,
							border: `1.5px solid rgba(143, 186, 255, 0.24)`,
							boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
						},
					},
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								justifyContent: 'space-between',
								alignItems: 'center',
								fontFamily: 'JetBrains Mono Variable',
								fontSize: 13,
								fontWeight: 600,
								letterSpacing: 1.6,
								textTransform: 'uppercase',
								color: PALETTE.highlight,
							},
						},
						jsx('div', { style: { display: 'flex' } }, 'Workshop Exercise'),
						jsx('div', { style: { display: 'flex', color: PALETTE.teal } }, 'Verify'),
					),
					jsx(
						'div',
						{ style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
						jsx(
							'div',
							{
								style: {
									display: 'flex',
									fontFamily: 'Manrope',
									fontWeight: 700,
									fontSize: 32,
									letterSpacing: -0.8,
									color: PALETTE.white,
								},
							},
							'“I fixed the signup form.”',
						),
						jsx(
							'div',
							{
								style: {
									display: 'flex',
									flexDirection: 'column',
									gap: '12px',
									padding: '20px 22px',
									borderRadius: '12px',
									background: PALETTE.navy,
									border: `1px solid ${PALETTE.darkRule}`,
									fontFamily: 'JetBrains Mono Variable',
									fontSize: 18,
								},
							},
							jsx(
								'div',
								{ style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
								jsx('div', { style: { display: 'flex', color: PALETTE.white } }, 'name = ""'),
								jsx(
									'div',
									{
										style: {
											display: 'flex',
											padding: '4px 10px',
											borderRadius: '6px',
											fontSize: 14,
											fontWeight: 600,
											color: PALETTE.green,
											background: 'rgba(74, 222, 128, 0.14)',
										},
									},
									'OK · Rejected',
								),
							),
							jsx(
								'div',
								{ style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
								jsx('div', { style: { display: 'flex', color: PALETTE.white } }, 'name = "   "'),
								jsx(
									'div',
									{
										style: {
											display: 'flex',
											padding: '4px 10px',
											borderRadius: '6px',
											fontSize: 14,
											fontWeight: 600,
											color: PALETTE.rose,
											background: 'rgba(251, 113, 133, 0.16)',
										},
									},
									'BUG · Accepted',
								),
							),
							jsx(
								'div',
								{
									style: {
										display: 'flex',
										marginTop: '6px',
										paddingTop: '12px',
										borderTop: `1px solid ${PALETTE.darkRule}`,
										color: PALETTE.highlight,
										fontSize: 15,
									},
								},
								'// name.trim().length === 0',
							),
						),
					),
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								justifyContent: 'space-between',
								alignItems: 'center',
								paddingTop: '16px',
								borderTop: `1px solid ${PALETTE.darkRule}`,
								fontFamily: 'DM Sans',
								fontSize: 17,
								fontWeight: 700,
								color: PALETTE.darkMuted,
							},
						},
						jsx('div', { style: { display: 'flex' } }, 'Real PRs. Checks you keep on Monday.'),
					),
				),
			),
		),
	);

interface FieldOgOptions {
	title: string;
	label: string;
	detail?: string;
	image?: string;
	description?: string;
	imagePosition?: string;
}

/**
 * Shared social-card composition for field notes and articles.
 * Fixes label wrapping on narrow dark panels and always renders descriptions when provided.
 */
export const fieldOgNode = ({
	title,
	label,
	detail,
	image,
	description,
	imagePosition = 'center',
}: FieldOgOptions): ReactNode => {
	if (image) {
		return jsx(
			'div',
			{ style: { display: 'flex', width: '100%', height: '100%', background: PALETTE.paper, color: PALETTE.ink } },
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						width: '46%',
						height: '100%',
						overflow: 'hidden',
						borderRight: `1px solid ${PALETTE.line}`,
					},
				},
				jsx('img', {
					src: image,
					width: 552,
					height: 630,
					style: { width: '552px', height: '630px', objectFit: 'cover', objectPosition: imagePosition },
				}),
			),
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'space-between',
						boxSizing: 'border-box',
						width: '54%',
						padding: '48px 54px 42px',
					},
				},
				evidenceLabel(label, detail),
				jsx(
					'div',
					{ style: { display: 'flex', flexDirection: 'column' } },
					jsx(
						'div',
						{
							style: {
								display: 'flex',
								fontFamily: 'Manrope',
								fontWeight: 700,
								fontSize: titleSize(title, true),
								lineHeight: 0.94,
								letterSpacing: -2,
								color: PALETTE.ink,
							},
						},
						title,
					),
					description
						? jsx(
								'div',
								{
									style: {
										display: 'flex',
										marginTop: '22px',
										maxWidth: '500px',
										fontFamily: 'DM Sans',
										fontSize: 23,
										lineHeight: 1.32,
										color: PALETTE.inkSoft,
									},
								},
								description,
							)
						: null,
				),
				signalRule(),
				brandFooter(),
			),
		);
	}

	return jsx(
		'div',
		{ style: { display: 'flex', width: '100%', height: '100%', background: PALETTE.paper, color: PALETTE.ink } },
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					boxSizing: 'border-box',
					width: '34%',
					height: '100%',
					padding: '48px 38px 42px',
					overflow: 'hidden',
					background: PALETTE.navy,
					color: PALETTE.white,
				},
			},
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						alignItems: 'center',
						gap: '10px',
						fontFamily: 'JetBrains Mono Variable',
						fontSize: 15,
						fontWeight: 600,
						letterSpacing: 2,
						textTransform: 'uppercase',
						color: PALETTE.highlight,
					},
				},
				jsx('div', { style: { display: 'flex', width: '10px', height: '10px', borderRadius: '999px', background: PALETTE.teal } }),
				detail ?? 'Nick Nisi',
			),
			eventDiagram(),
			jsx(
				'div',
				{
					style: {
						display: 'flex',
						fontFamily: 'JetBrains Mono Variable',
						fontSize: 14,
						fontWeight: 500,
						letterSpacing: 1.4,
						color: PALETTE.darkFaint,
						textTransform: 'uppercase',
					},
				},
				'Build · Teach · Write · Speak',
			),
		),
		jsx(
			'div',
			{
				style: {
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					boxSizing: 'border-box',
					width: '66%',
					padding: '50px 58px 42px',
				},
			},
			evidenceLabel(label, detail),
			jsx(
				'div',
				{ style: { display: 'flex', flexDirection: 'column' } },
				jsx(
					'div',
					{
						style: {
							display: 'flex',
							fontFamily: 'Manrope',
							fontWeight: 700,
							fontSize: titleSize(title, false),
							lineHeight: 0.94,
							letterSpacing: -2.2,
							color: PALETTE.ink,
						},
					},
					title,
				),
				description
					? jsx(
							'div',
							{
								style: {
									display: 'flex',
									marginTop: '22px',
									maxWidth: '640px',
									fontFamily: 'DM Sans',
									fontSize: 24,
									lineHeight: 1.35,
									color: PALETTE.inkSoft,
								},
							},
							description,
						)
					: null,
			),
			signalRule(),
			brandFooter(),
		),
	);
};

/** Render a Satori node to raw PNG bytes. */
export async function renderOgPng(node: ReactNode): Promise<Uint8Array> {
	const svg = await satori(node, { width: OG_WIDTH, height: OG_HEIGHT, fonts: FONTS });
	return new Uint8Array(new Resvg(svg).render().asPng());
}

/** Render a Satori node to a PNG response with the shared brand fonts. */
export async function renderOgResponse(node: ReactNode): Promise<Response> {
	const png = await renderOgPng(node);
	return new Response(png as BodyInit, {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'public, max-age=86400',
		},
	});
}
