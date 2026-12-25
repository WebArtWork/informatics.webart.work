import { Rank } from '@wawjs/edu-practice';

/** A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Beginner', nameUa: 'Новачок', from: 0 },
	{ name: 'User', nameUa: 'Користувач', from: 1100 },
	{ name: 'Coder', nameUa: 'Кодер', from: 1250 },
	{ name: 'Programmer', nameUa: 'Програміст', from: 1450 },
	{ name: 'Developer', nameUa: 'Розробник', from: 1650 },
	{ name: 'Architect', nameUa: 'Архітектор', from: 1850 },
];
