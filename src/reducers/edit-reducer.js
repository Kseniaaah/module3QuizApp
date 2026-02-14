import { generateId, createQuestion } from "../pages/edit-page";
import { EDIT_ACTIONS } from "../actions";

export const initialEditState = {
	test: null,
	error: '',
};

export const editReducer = (state, action) => {
	switch (action.type) {
		case EDIT_ACTIONS.SET_TEST:
			return { ...state, test: action.payload };

		case EDIT_ACTIONS.SET_ERROR:
			return { ...state, error: action.payload };

		case EDIT_ACTIONS.CLEAR_ERROR:
			return { ...state, error: '' };

		case EDIT_ACTIONS.ADD_QUESTION:
			return {
				...state,
				test: {
					...state.test,
					questions: [...state.test.questions, createQuestion()],
				},
			};

		case EDIT_ACTIONS.REMOVE_QUESTION:
			if (state.test.questions.length <= 1) return state;

			return {
				...state,
				test: {
					...state.test,
					questions: state.test.questions.filter(
						(question) => question.id !== action.payload
					),
				},
			};

		case EDIT_ACTIONS.SET_QUESTION_TEXT:
			return {
				...state,
				test: {
					...state.test,
					questions: state.test.questions.map((question) =>
						question.id === action.payload.qId
							? { ...question, text: action.payload.text }
							: question
					),
				},
			};

		case EDIT_ACTIONS.ADD_OPTION:
			return {
				...state,
				test: {
					...state.test,
					questions: state.test.questions.map((question) =>
						question.id === action.payload
							? {
									...question,
									options: [
										...question.options,
										{
											id: generateId(),
											text: `Вариант ${question.options.length + 1}`,
											isCorrect: false,
										},
									],
							  }
							: question
					),
				},
			};

		case EDIT_ACTIONS.REMOVE_OPTION:
			return {
				...state,
				test: {
					...state.test,
					questions: state.test.questions.map((question) => {
						if (question.id !== action.payload.qId) return question;

						if (question.options.length <= 2) return question;

						const opt = question.options.find(
							(option) => option.id === action.payload.optId
						);

						if (opt?.isCorrect) return question;

						return {
							...question,
							options: question.options.filter(
								(option) => option.id !== action.payload.optId
							),
						};
					}),
				},
			};

		case EDIT_ACTIONS.SET_OPTION_TEXT:
			return {
				...state,
				test: {
					...state.test,
					questions: state.test.questions.map((question) =>
						question.id === action.payload.qId
							? {
									...question,
									options: question.options.map((option) =>
										option.id === action.payload.optId
											? { ...option, text: action.payload.text }
											: option
									),
							  }
							: question
					),
				},
			};

		case EDIT_ACTIONS.SET_CORRECT:
			return {
				...state,
				test: {
					...state.test,
					questions: state.test.questions.map((question) =>
						question.id === action.payload.qId
							? {
									...question,
									options: question.options.map((option) => ({
										...option,
										isCorrect: option.id === action.payload.optId,
									})),
							  }
							: question
					),
				},
			};

		default:
			return state;
	}
};
