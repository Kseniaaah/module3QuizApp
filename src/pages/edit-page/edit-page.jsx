import { useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTest, updateTest } from '../../api';
import { editReducer, initialEditState } from '../../reducers';
import { EDIT_ACTIONS } from '../../actions';
import { QuestionCard, EditFooter } from './components';
import styled from 'styled-components';

const EditPageContainer = ({ className }) => {
	const navigate = useNavigate();
	const [state, dispatch] = useReducer(editReducer, initialEditState);

	useEffect(() => {
		getTest().then((test) =>
			dispatch({ type: EDIT_ACTIONS.SET_TEST, payload: test }),
		);
	}, []);

	if (!state.test) return <div className={className}>Загрузка...</div>;

	const save = async () => {
		await updateTest(state.test);
		alert('Тест сохранён');
	};

	return (
		<div className={className}>
			<div className="edit-card">
				<h2>Редактирование теста</h2>

				{state.test.questions.map((q, index) => (
					<QuestionCard
						key={q.id}
						question={q}
						index={index}
						dispatch={dispatch}
						actions={EDIT_ACTIONS}
					/>
				))}

				<EditFooter
					onBack={() => navigate('/')}
					onAdd={() => dispatch({ type: EDIT_ACTIONS.ADD_QUESTION })}
					onSave={save}
				/>
			</div>
		</div>
	);
};

export const EditPage = styled(EditPageContainer)`
	width: 100%;
	max-width: 800px;

	& .edit-card {
		width: 100%;
		background: #fff;
		border-radius: 14px;
		padding: 22px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
	}
`;
