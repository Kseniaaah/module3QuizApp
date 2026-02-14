import { Button } from '../../../../components';
import styled from 'styled-components';

const EditFooterContainer = ({ className, onBack, onAdd, onSave }) => {
	return (
		<div className={className}>
			<Button title="Назад" variant="primary" onClick={onBack} />
			<Button title="Добавить вопрос" variant="primary" onClick={onAdd} />
			<Button title="Сохранить" $variant="success" onClick={onSave} />
		</div>
	);
};

export const EditFooter = styled(EditFooterContainer)`
	display: grid;
	grid-template-columns: 1fr 1fr 1fr;
	gap: 14px;
	margin-top: 18px;
`;
