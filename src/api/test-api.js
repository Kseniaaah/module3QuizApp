export const getTest = async () => {
	const res = await fetch('/api/test');

	if (!res.ok) {
		throw new Error('Ошибка загрузки теста');
	}

	return res.json();
};

export const updateTest = async (test) => {
	const res = await fetch('/api/test', {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(test),
	});

	if (!res.ok) {
		throw new Error('Ошибка сохранения теста');
	}

	return res.json();
};
