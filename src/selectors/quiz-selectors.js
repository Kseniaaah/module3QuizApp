export const selectQuestions = (state) => state.test?.questions || [];

export const selectCurrentQuestion = (state) => {
	const questions = selectQuestions(state);
	return questions[state.index] || null;
};

export const selectSelectedOptionId = (state) => {
	const question = selectCurrentQuestion(state);
	if (!question) return null;
	return state.answers[question.id] || null;
};

export const selectIsLast = (state) => {
	const questions = selectQuestions(state);
	return questions.length > 0 && state.index === questions.length - 1;
};

export const selectCanPrev = (state) => state.index > 0;

export const selectCanNext = (state) => Boolean(selectSelectedOptionId(state));
