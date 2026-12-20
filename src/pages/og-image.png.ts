import { fieldOgNode, homepageOgNode, pngDataUri, renderOgResponse } from '@/utils/og';
import type { APIRoute } from 'astro';
import { type CollectionEntry } from 'astro:content';
import { readFile } from 'node:fs/promises';
import portraitImage from '@/assets/profile.jpg?buffer';

interface Props { post?: CollectionEntry<'posts'>; }

const resolveImagePath=(imagePath:string):string=>{
	const source=imagePath.split('?')[0]??'';
	if(source.startsWith('/@fs/')) return '/'+source.slice(5);
	if(source.startsWith('/_astro/')){
		const filename=source.split('/').pop()||'';
		const match=filename.match(/^(.+?)\.[\w-]+\.(jpg|jpeg|png|webp|avif)$/);
		if(match)return `${process.cwd()}/src/assets/posts/${match[1]}.${match[2]}`;
	}
	return source;
};
const resolveHero=async(hero:unknown):Promise<string|null>=>{
	if(!hero||typeof hero!=='object'||!('img' in hero))return null;
	const img=(hero as {img?:unknown}).img;
	const src=typeof img==='string'?img:img&&typeof img==='object'&&'src' in img?(img as {src:string}).src:null;
	if(!src)return null;
	try{return await pngDataUri(await readFile(resolveImagePath(src)));}catch{return null;}
};

const clampDescription = (value?: string): string | undefined => {
	if (!value) return undefined;
	const clean = value.trim();
	return clean.length > 130 ? `${clean.slice(0, 127).trimEnd()}...` : clean;
};

export const GET: APIRoute<Props> = async ({ props }) => {
	const post = props.post;
	if (!post) {
		return renderOgResponse(homepageOgNode(await pngDataUri(portraitImage)));
	}
	const hero = await resolveHero(post.data.hero);
	const description = clampDescription(post.data.description);
	const node = fieldOgNode({
		title: post.data.title,
		label: 'Field note',
		detail: String(post.data.pubDate.getFullYear()),
		...(description ? { description } : {}),
		...(hero ? { image: hero, imagePosition: 'center' } : {}),
	});
	return renderOgResponse(node);
};
