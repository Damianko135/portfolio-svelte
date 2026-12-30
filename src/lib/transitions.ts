import { prefersReducedMotion } from 'svelte/motion';
import {
	fade as svelteFade,
	fly as svelteFly,
	type FadeParams,
	type FlyParams
} from 'svelte/transition';

// CSS covers its own animations; Svelte's JS transitions need the check here
const still = { duration: 0, delay: 0 };

export const fly = (node: Element, params?: FlyParams) =>
	svelteFly(node, prefersReducedMotion.current ? still : params);

export const fade = (node: Element, params?: FadeParams) =>
	svelteFade(node, prefersReducedMotion.current ? still : params);
