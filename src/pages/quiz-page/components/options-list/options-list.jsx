import styled from 'styled-components';

const OptionsListContainer = ({
	className,
	questionId,
	options,
	selectedOptionId,
	onSelect,
}) => {
	return (
		<div className={className}>
			{options.map((opt) => (
				<Item key={opt.id} $active={opt.id === selectedOptionId}>
					<label>
						<input
							type="radio"
							name={questionId}
							checked={opt.id === selectedOptionId}
							onChange={() => onSelect(opt.id)}
						/>
						<span>{opt.text}</span>
					</label>
				</Item>
			))}
		</div>
	);
};

const Item = styled.div`
	border: 1px solid ${({ $active }) => ($active ? '#2f6fed' : '#e6e8ee')};
	background: ${({ $active }) => ($active ? '#eef4ff' : '#fff')};
	border-radius: 12px;
	padding: 12px 14px;

	label {
		display: flex;
		align-items: center;
		gap: 10px;
		cursor: pointer;
	}
`;

export const OptionsList = styled(OptionsListContainer)`
	display: flex;
	flex-direction: column;
	gap: 12px;
	margin-bottom: 18px;
`;
