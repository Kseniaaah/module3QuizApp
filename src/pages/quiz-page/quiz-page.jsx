import { useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTest } from '../../api';
import { QUIZ_ACTIONS } from '../../actions';
import { addAttempt } from '../../storage';
import { initialQuizState, quizReducer } from '../../reducers';
import {
	selectQuestions,
	selectCurrentQuestion,
	selectSelectedOptionId,
	selectIsLast,
	selectCanPrev,
	selectCanNext,
} from '../../selectors';
import { buildAttempt, calcCorrectAnswers } from '../../utils';
import { OptionsList, ResultBlock, QuizNav } from './components';
import styled from 'styled-components';

export const QuizPageContainer = ({ className, onFinish }) => {
	const navigate = useNavigate();
	const [state, dispatch] = useReducer(quizReducer, initialQuizState);

	useEffect(() => {
		getTest().then((test) =>
			dispatch({ type: QUIZ_ACTIONS.SET_TEST, payload: test }),
		);
	}, []);

	const questions = selectQuestions(state);
	const question = selectCurrentQuestion(state);
	const selected = selectSelectedOptionId(state);
	const isLast = selectIsLast(state);
	const canPrev = selectCanPrev(state);
	const canNext = selectCanNext(state);

	const correct = calcCorrectAnswers(state.test, state.answers);

	const finishTest = () => {
		const attempt = buildAttempt(state.test, state.answers);
		const updatedAttempts = addAttempt(attempt);

		onFinish?.(updatedAttempts);
		navigate('/');
	};

	return (
		<div className={className}>
			<div className="quiz-card">
				{questions.length === 0 ? (
					<div>
						<h2>Тест пустой</h2>
					</div>
				) : state.finished ? (
					<ResultBlock
						correct={correct}
						total={questions.length}
						onHome={() => navigate('/')}
						onRetry={() => dispatch({ type: QUIZ_ACTIONS.RETRY })}
					/>
				) : (
					<div>
						<h2>
							Вопрос {state.index + 1} / {questions.length}
						</h2>

						<div className="question">{question.text}</div>

						<OptionsList
							questionId={question.id}
							options={question.options}
							selectedOptionId={selected}
							onSelect={(optionId) =>
								dispatch({
									type: QUIZ_ACTIONS.SELECT_ANSWER,
									payload: { questionId: question.id, optionId },
								})
							}
						/>

						<QuizNav
							canPrev={canPrev}
							canNext={canNext}
							isLast={isLast}
							onPrev={() => dispatch({ type: QUIZ_ACTIONS.PREV })}
							onNext={() => dispatch({ type: QUIZ_ACTIONS.NEXT })}
							onFinish={finishTest}
						/>
					</div>
				)}
			</div>
		</div>
	);
};

export const QuizPage = styled(QuizPageContainer)`
	width: 100%;
	max-width: 800px;
	margin-top: 100px;

	& .quiz-card {
		width: 100%;
		background: #fff;
		border-radius: 14px;
		padding: 22px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
	}

	& .btns-container {
		display: flex;
		gap: 14px;
	}

	& .question {
		font-size: 18px;
		font-weight: 600;
		margin: 14px 0 16px;
	}
`;
