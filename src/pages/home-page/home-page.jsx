import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import { AttemptCard } from './components/attempt-card';
import styled from 'styled-components';

const HomePageContainer = ({ className, attempts }) => {
	const navigate = useNavigate();

	return (
		<div className={className}>
			<div className="btns-container">
				<Button
					title="Запустить тест"
					onClick={() => navigate('/quiz')}
					$variant="primary"
					$fullWidth
				/>
				<Button
					title="Редактировать тест"
					onClick={() => navigate('/edit')}
					$variant="primary"
				/>
			</div>

			<div className="title">История прохождений</div>
			<AttemptCard attempts={attempts} />
		</div>
	);
};

export const HomePage = styled(HomePageContainer)`
	width: 100%;
	max-width: 800px;
	margin-top: 100px;

	& .btns-container {
		display: flex;
		gap: 20px;
		margin-bottom: 40px;
	}

	& .title {
		margin-bottom: 20px;
		font-weight: 600;
	}
`;
