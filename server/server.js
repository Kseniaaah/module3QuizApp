import express from 'express';
import mongoose from 'mongoose';

const app = express();
const PORT = 3000;

app.use(express.json());

const OptionSchema = new mongoose.Schema(
	{
		id: String,
		text: String,
		isCorrect: Boolean,
	},
	{ _id: false },
);

const QuestionSchema = new mongoose.Schema(
	{
		id: String,
		text: String,
		options: [OptionSchema],
	},
	{ _id: false },
);

const TestSchema = new mongoose.Schema({
	title: { type: String, default: 'Quiz' },
	questions: { type: [QuestionSchema], default: [] },
});

const Test = mongoose.model('Test', TestSchema);

app.get('/api/test', async (req, res) => {
	try {
		let test = await Test.findOne();

		if (!test) {
			test = await Test.create({
				title: 'Quiz',
				questions: [
					{
						id: 'question1',
						text: 'Пример вопроса',
						options: [
							{ id: 'option1', text: 'Ответ 1', isCorrect: true },
							{ id: 'option2', text: 'Ответ 2', isCorrect: false },
						],
					},
				],
			});
		}

		res.json(test);
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: 'Server error' });
	}
});

app.put('/api/test', async (req, res) => {
	try {
		let test = await Test.findOne();

		if (!test) {
			test = await Test.create(req.body);
		} else {
			test.title = req.body.title;
			test.questions = req.body.questions;
			await test.save();
		}

		res.json(test);
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: 'Update error' });
	}
});

mongoose
	.connect(
		'mongodb+srv://ksenia:Melman24@cluster0.kbrjcfd.mongodb.net/quiz?appName=Cluster0',
	)
	.then(() => {
		app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));
	})
	.catch((error) => console.error('Mongo error:', error));
