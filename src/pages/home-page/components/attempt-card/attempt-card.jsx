import styled from 'styled-components';

const AttemptCardContainer = ({ className, attempts }) => {
	if (!attempts.length) {
		return <div className={className}>Попыток пока нет</div>;
	}

	return (
		<div>
			{attempts.map((attempt) => {
				const correct = Number(attempt.correct) || 0;
				const total = Number(attempt.total) || 0;
				const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

				const level = percent >= 80 ? 'good' : percent >= 50 ? 'mid' : 'bad';
				const width = percent === 0 ? '4px' : `${percent}%`;

				return (
					<div className={className} key={attempt.id}>
						<div className="attempt-info">
							<div>{new Date(attempt.completedAt).toLocaleDateString()}</div>
							<div>{new Date(attempt.completedAt).toLocaleTimeString()}</div>
						</div>

						<div className="progress-container">
							<div className={`progress ${level}`} style={{ width }} />
						</div>

						<div className="result">
							{attempt.correct} из {attempt.total}
						</div>
					</div>
				);
			})}
		</div>
	);
};

export const AttemptCard = styled(AttemptCardContainer)`
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 16px;
	margin-bottom: 16px;
	border-radius: 12px;
	background-color: #ffffff;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
	gap: 16px;

	& .attempt-info {
		display: flex;
		flex-direction: column;
		font-size: 14px;
		min-width: 120px;
	}

	& .progress-container {
		flex: 1;
		height: 12px;
		background-color: #e0e0e0;
		border-radius: 8px;
		overflow: hidden;
	}

	& .progress {
		height: 100%;
		background-color: #4caf50;
		width: ${({ $percent }) => $percent}%;
		transition: width 0.3s ease;
	}

	& .progress.good {
		background-color: #2da44e;
	}

	& .progress.mid {
		background-color: #f59e0b;
	}

	& .progress.bad {
		background-color: #e5484d;
	}

	& .result {
		font-weight: 500;
		white-space: nowrap;
	}
`;
