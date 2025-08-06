const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

router.get('/', async(res , req) => {
    try{
const questions = await Question.find();
res.json(questions);
    }catch(err) {
        res.statusCode(500).json({message: err.message});
    }
}
);

router.post('/', async (req , res) => {
    const{questions, options, correctAnswer} = req.body;
    try{  
        const newQuestions = new Question({questions, options, correctAnswer})
        await newQuestions.save();
        res.status(201).json({ message: "Question added"});

    }catch (err) {
        res.status(400).json({message : err.message});
    }
}) ;
module.exports = router;
