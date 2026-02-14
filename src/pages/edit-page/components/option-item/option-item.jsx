import { Icon } from '../../../../components';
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

const OptionItemContainer = ({ className, option, qId, dispatch, actions }) => {
	return (
		<div className={className}>
			<input
				type="radio"
				name={`correct-${qId}`}
				checked={option.isCorrect}
				onChange={() =>
					dispatch({
						type: actions.SET_CORRECT,
						payload: { qId, optId: option.id },
					})
				}
			/>

			<Input
				value={option.text}
				onChange={(e) =>
					dispatch({
						type: actions.SET_OPTION_TEXT,
						payload: {
							qId,
							optId: option.id,
							text: e.target.value,
						},
					})
				}
			/>

			<Icon
				id="fa-trash-o"
				size="21px"
				margin="0 0 0 7px"
				onClick={() =>
					dispatch({
						type: actions.REMOVE_OPTION,
						payload: { qId, optId: option.id },
					})
				}
			/>
		</div>
	);
};

export const OptionItem = styled(OptionItemContainer)`
	display: grid;
	grid-template-columns: 22px 1fr 140px;
	gap: 10px;
	align-items: center;
	margin-top: 10px;

	input[type='radio'] {
		transform: translateY(1px);
	}
`;
