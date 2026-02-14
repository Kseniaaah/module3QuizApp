import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage, QuizPage, EditPage } from './pages';
import { loadAttempts } from './storage';
import styled from 'styled-components';

const AppColumn = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
	min-height: 100vh;
	margin: 0 auto;
	background-color: #dce6f4;
`;

export const App = () => {
	const [attempts, setAttempts] = useState([]);

	useEffect(() => {
		setAttempts(loadAttempts());
	}, []);

	return (
		<AppColumn>
			<Routes>
				<Route path="/" element={<HomePage attempts={attempts} />} />
				<Route
					path="/quiz"
					element={
						<QuizPage onFinish={(newAttempts) => setAttempts(newAttempts)} />
					}
				/>
				<Route path="/edit" element={<EditPage />} />
			</Routes>
		</AppColumn>
	);
};
