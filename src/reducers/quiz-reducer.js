import { QUIZ_ACTIONS } from '../actions';

export const initialQuizState = {
	test: null,
	index: 0,
	answers: {},
	finished: false,
};

export const quizReducer = (state, action) => {
	switch (action.type) {
		case QUIZ_ACTIONS.SET_TEST:
			return {
				...state,
				test: action.payload,
				index: 0,
				answers: {},
				finished: false,
			};

		case QUIZ_ACTIONS.SELECT_ANSWER: {
			const { questionId, optionId } = action.payload;
			return {
				...state,
				answers: {
					...state.answers,
					[questionId]: optionId,
				},
			};
		}

		case QUIZ_ACTIONS.PREV:
			return { ...state, index: Math.max(0, state.index - 1) };

		case QUIZ_ACTIONS.NEXT: {
			const total = state.test?.questions?.length ?? 0;
			return { ...state, index: Math.min(total - 1, state.index + 1) };
		}

		case QUIZ_ACTIONS.FINISH:
			return { ...state, finished: true };

		case QUIZ_ACTIONS.RETRY:
			return { ...state, index: 0, answers: {}, finished: false };

		default:
			return state;
	}
};
