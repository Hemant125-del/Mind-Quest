import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getQuizById, submitQuiz, handleApiError } from "../services/api";
import toast from "react-hot-toast";

export default function QuizTake() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await getQuizById(id);
        setQuiz(res.data);
      } catch (err) {
        handleApiError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleOptionChange = (questionId, optionIndex) => {
    setAnswers({
      ...answers,
      [questionId]: optionIndex,
    });
  };

  const goToNextQuestion = () => {
    if (quiz && currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (quiz && Object.keys(answers).length !== quiz.questions.length) {
      return toast.error("Please answer all questions before submitting.");
    }
    
    setSubmitting(true);
    try {
      const payload = {
        quizId: quiz._id,
        answers: Object.entries(answers).map(([questionId, selectedOptionIndex]) => ({
          questionId: questionId,
          selectedOptions: [selectedOptionIndex],
        })),
      };
      
      const res = await submitQuiz(payload);
      toast.success("Quiz submitted successfully!");

      if (res.data.resultId) {
        navigate(`/result/${res.data.resultId}`);
      } else {
        navigate('/my-results');
      }

    } catch (err) {
      handleApiError(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center p-8 text-text-secondary"><p>Loading quiz...</p></div>;
  if (!quiz) return <div className="text-center p-8 text-text-secondary"><p>Quiz not found.</p></div>;

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const totalQuestions = quiz.questions.length;

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      {/* --- UPDATED: Text colors now use the 'text-text' theme color --- */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-text">{quiz.title}</h1>
        <p className="text-lg text-text-secondary mt-2">{quiz.description}</p>
      </div>

      <div className="content-card">
        <div>
          {/* --- UPDATED: Text colors updated to match the theme --- */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-border">
            <h2 className="text-2xl font-semibold text-text">
              Question {currentQuestionIndex + 1}
              <span className="text-lg text-text-secondary">/{totalQuestions}</span>
            </h2>
          </div>
          
          <p className="text-xl text-text mb-8 min-h-[60px] break-words whitespace-pre-wrap">{currentQuestion.text}</p>

          <div className="space-y-4">
            {currentQuestion.options.map((opt, optIdx) => (
              <label key={optIdx} className="flex items-center p-4 rounded-lg border-2 border-border cursor-pointer transition-all has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                <input
                  type="radio"
                  name={`q-${currentQuestion._id}`}
                  value={optIdx}
                  checked={answers[currentQuestion._id] === optIdx}
                  onChange={() => handleOptionChange(currentQuestion._id, optIdx)}
                  className="h-5 w-5 mr-4 border-gray-300 text-primary focus:ring-primary"
                  disabled={submitting}
                />
                <span className="text-lg text-text break-words whitespace-pre-wrap">{opt.text}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      
      {/* --- UPDATED: Navigation buttons styled for the new theme --- */}
      <div className="mt-6 flex justify-between items-center">
        <button 
          onClick={goToPrevQuestion}
          disabled={currentQuestionIndex === 0}
          className="btn bg-card hover:bg-border text-text border border-border disabled:opacity-50"
        >
          Previous
        </button>

        {currentQuestionIndex === totalQuestions - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn bg-success hover:opacity-90 text-white font-bold px-8"
          >
            {submitting ? 'Submitting...' : 'Submit Quiz'}
          </button>
        ) : (
          <button 
            onClick={goToNextQuestion}
            className="btn bg-primary hover:bg-primary-dark text-white"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}