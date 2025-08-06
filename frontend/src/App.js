import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//import HomePage from "./components/Home";
//import QuizPage from "./components/Quiz";
import AdminPage from "./pages/AdminPage";
import ResultPage from "./pages/ResultPage";
import QuizPage from "./pages/QuizPage";




const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ResultPage/>} />
        <Route path="/result" element={< QuizPage/>} />
        <Route path="admin" element ={<AdminPage/>}/>
       
      </Routes>
    </Router>
  );
};

export default App;
