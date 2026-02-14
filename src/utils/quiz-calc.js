export const calcCorrectAnswers = (test, answers) => {
	if (!test) return 0;

	return test.questions.reduce((count, question) => {
		const selectedOptionId = answers[question.id];
		if (!selectedOptionId) return count;

		const option = question.options.find(
			(option) => option.id === selectedOptionId
		);

		if (option?.isCorrect) return count + 1;
		return count;
	}, 0);
};

export const buildAttempt = (test, answers) => {
	const correct = calcCorrectAnswers(test, answers);

	return {
		id: crypto.randomUUID(),
		correct,
		total: test.questions.length,
		completedAt: new Date().toISOString(),
	};
};
