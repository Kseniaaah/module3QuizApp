import { Icon } from '../../../../components';
import { OptionItem } from '../option-item/option-item';
import styled from 'styled-components';

const Input = styled.input`
	width: 100%;
	padding: 10px 12px;
	border-radius: 12px;
	border: 1px solid #e6e8ee;
	outline: none;
	font-size: 14px;

	&:focus {
		border-color: #2f6fed;
	}

	&::placeholder {
		color: #9aa3b2;
	}
`;

const QuestionCardContainer = ({ className, question, index, dispatch, actions }) => {
	return (
		<div className={className}>
			<div className="question-header">
				<div className="title">Вопрос {index + 1}</div>

				<Icon
					id="fa-trash-o"
					size="21px"
					margin="0 0 0 7px"
					onClick={() =>
						dispatch({
							type: actions.REMOVE_QUESTION,
							payload: question.id,
						})
					}
				/>
			</div>

			<Input
				value={question.text}
				onChange={(e) =>
					dispatch({
						type: actions.SET_QUESTION_TEXT,
						payload: { qId: question.id, text: e.target.value },
					})
				}
			/>

			{question.options.map((o) => (
				<OptionItem
					key={o.id}
					option={o}
					qId={question.id}
					dispatch={dispatch}
					actions={actions}
				/>
			))}

			<Icon
				id="fa-plus-square-o"
				size="24px"
				margin="10px 0 0 5px"
				onClick={() =>
					dispatch({
						type: actions.ADD_OPTION,
						payload: question.id,
					})
				}
			/>
		</div>
	);
};

export const QuestionCard = styled(QuestionCardContainer)`
	border: 1px solid #e6e8ee;
	border-radius: 14px;
	padding: 14px;
	margin-top: 16px;

	& .question-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		margin-bottom: 10px;
	}

	& .title {
		font-weight: 700;
	}
`;
