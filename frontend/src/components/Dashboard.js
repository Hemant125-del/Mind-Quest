import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { getQuizzes, deleteQuiz, handleApiError } from "../services/api";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { user } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await getQuizzes();
        if (res.data) setQuizzes(res.data);
      } catch (err) {
        handleApiError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  const handleDelete = async (quizId) => {
    if (window.confirm("Are you sure you want to delete this quiz? This will also remove all student results for it.")) {
      try {
        await deleteQuiz(quizId);
        setQuizzes(quizzes.filter((quiz) => quiz._id !== quizId));
        toast.success("Quiz deleted successfully!");
      } catch (err) {
        handleApiError(err);
      }
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* --- UPDATED: Replaced old classes with new theme colors --- */}
      <div className="bg-card p-8 rounded-2xl shadow-md mb-8 border border-border">
        <h1 className="text-4xl font-extrabold text-text mb-2">Welcome, {user?.username} 👋</h1>
        <p className="text-lg text-text-secondary">
          {user?.role === "teacher"
            ? "Manage your quizzes and track student results."
            : "Choose a quiz to test your knowledge."}
        </p>

        <div className="flex space-x-4 mt-6">
          {user?.role === "teacher" && (
            <Link to="/create-quiz" className="btn bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300">
              ➕ Create New Quiz
            </Link>
          )}
          {user?.role === "student" && (
            <Link to="/my-results" className="btn bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300">
               My Results
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center p-8">
          <div className="spinner mb-4"></div>
          <p className="text-text-secondary">Loading quizzes...</p>
        </div>
      ) : quizzes.length === 0 ? (
        <div className="bg-card text-center p-8 rounded-lg shadow-md border border-border">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-xl text-text-secondary">
            {user?.role === "teacher"
              ? "You haven’t created any quizzes yet. Get started now!"
              : "No quizzes are available at the moment. Please check back later."}
          </p>
          {user?.role === "teacher" && (
            <Link to="/create-quiz" className="btn bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300 mt-6 inline-block">
              Create First Quiz
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz, index) => (
            <motion.div
              key={quiz._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex"
            >
              <div className="relative w-full bg-card p-6 rounded-lg border border-border hover:border-primary transition-all duration-300 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-text mb-2">{quiz.title}</h3>
                  <p className="text-text-secondary text-sm mb-4">{quiz.description}</p>
                  <div className="text-xs mb-4 text-text-secondary">
                    <span className="mr-4">
                      By: <span className="font-semibold text-text">{quiz.createdBy?.username || "Unknown"}</span>
                    </span>
                    <span className="bg-background py-1 px-2 rounded-full border border-border">
                      {quiz.questions?.length || 0} Questions
                    </span>
                  </div>
                </div>
                <div className="flex justify-end mt-4 space-x-2 z-10">
                  {user?.role === "student" && (
                    <Link to={`/quiz/${quiz._id}`} className="btn bg-secondary hover:opacity-90 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300">
                       Take Quiz
                    </Link>
                  )}
                  {user?.role === "teacher" && (
                    <>
                      <Link to={`/quiz/${quiz._id}/analytics`} className="btn bg-primary/20 text-primary border border-primary hover:bg-primary hover:text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
                         Analytics
                      </Link>
                      <button
                        onClick={() => handleDelete(quiz._id)}
                        className="btn bg-danger hover:opacity-90 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-300"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
