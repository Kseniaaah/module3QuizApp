export const generateId = () => crypto.randomUUID();

export const createQuestion = () => ({
	id: generateId(),
	text: 'Новый вопрос',
	options: [
		{ id: generateId(), text: 'Вариант 1', isCorrect: true },
		{ id: generateId(), text: 'Вариант 2', isCorrect: false },
	],
});
