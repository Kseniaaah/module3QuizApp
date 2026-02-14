import { BUTTON_COLORS } from '../../utils/button-colors';
import styled from 'styled-components';

const ButtonContainer = ({
	className,
	title,
	onClick,
	type = 'button',
	disabled = false,
}) => {
	return (
		<button className={className} type={type} onClick={onClick} disabled={disabled}>
			{title}
		</button>
	);
};

export const Button = styled(ButtonContainer)`
	width: 100%;
	padding: 20px 16px;
	border-radius: 12px;
	border: none;

	font-size: 16px;
	font-weight: 600;

	background-color: ${({ $variant }) =>
		(BUTTON_COLORS[$variant] || BUTTON_COLORS.primary).bg};

	color: ${({ $variant }) => (BUTTON_COLORS[$variant] || BUTTON_COLORS.primary).text};

	cursor: pointer;

	&:hover {
		background-color: ${({ $variant }) =>
			(BUTTON_COLORS[$variant] || BUTTON_COLORS.primary).hover};
	}

	&:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
`;
