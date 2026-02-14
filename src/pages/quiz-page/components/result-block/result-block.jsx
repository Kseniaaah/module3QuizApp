import { Button } from '../../../../components';
import styled from 'styled-components';

const ResultBlockContainer = ({ className, correct, total, onHome, onRetry }) => {
	return (
		<div className={className}>
			<h2>Результат</h2>

			<div className="result">
				Верных ответов: <b>{correct}</b> из <b>{total}</b>
			</div>

			<div className="btns-container">
				<Button title="На главную" variant="primary" onClick={onHome} />
				<Button title="Пройти ещё раз" variant="success" onClick={onRetry} />
			</div>
		</div>
	);
};

export const ResultBlock = styled(ResultBlockContainer)`
	& .result {
		font-size: 16px;
		margin: 10px 0 18px;
	}

	& .btns-container {
		display: flex;
		gap: 14px;
	}
`;
