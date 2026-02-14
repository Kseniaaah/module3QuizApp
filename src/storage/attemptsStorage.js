const STORAGE_KEY = 'quiz_attempts';

export const loadAttempts = () => {
	try {
		const data = localStorage.getItem('quiz_attempts');
		return data ? JSON.parse(data) : [];
	} catch {
		return [];
	}
};

export const saveAttempts = (attempts) => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
};

export const addAttempt = (attempt) => {
	const attempts = loadAttempts();
	const updated = [attempt, ...attempts];
	saveAttempts(updated);
	return updated;
};
