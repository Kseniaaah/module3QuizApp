import { Button } from '../../../../components';
import styled from 'styled-components';

const QuizNavContainer = ({
	className,
	canPrev,
	canNext,
	isLast,
	onPrev,
	onNext,
	onFinish,
}) => {
	return (
		<div className={className}>
			<Button
				title="Предыдущий вопрос"
				variant="primary"
				disabled={!canPrev}
				onClick={onPrev}
			/>

			{isLast ? (
				<Button
					title="Завершить"
					$variant="success"
					disabled={!canNext}
					onClick={onFinish}
				/>
			) : (
				<Button
					title="Следующий вопрос"
					$variant="primary"
					disabled={!canNext}
					onClick={onNext}
				/>
			)}
		</div>
	);
};

export const QuizNav = styled(QuizNavContainer)`
	display: flex;
	gap: 14px;
`;
