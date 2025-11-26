import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

const quizQuestions = [
  {
    id: 1,
    question: "Cili është kryeqyteti i Shqipërisë?",
    options: ["Tiranë", "Durrës", "Shkodër", "Vlorë"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "Sa kontinente ka në botë?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Kush është autori i veprës 'Lahuta e Malcis'?",
    options: ["Ismail Kadare", "Gjergj Fishta", "Naim Frashëri", "Lasgush Poradeci"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "Cili planet është më afër Diellit?",
    options: ["Toka", "Marsi", "Merkuri", "Venusi"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Në cilin vit Shqipëria shpalli pavarësinë?",
    options: ["1910", "1912", "1914", "1920"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "Sa është rezultati i 9 x 7?",
    options: ["56", "63", "72", "49"],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "Cili është elementi kimik me simbolin 'O'?",
    options: ["Osmium", "Oxygen", "Oxide", "Ozone"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "Kush e pikturoi veprën 'Mona Lisa'?",
    options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Van Gogh"],
    correctAnswer: 1
  },
  {
    id: 9,
    question: "Cila është gjuha më e folur në botë?",
    options: ["Anglisht", "Spanjisht", "Kinezçe (Mandarin)", "Hindi"],
    correctAnswer: 2
  },
  {
    id: 10,
    question: "Sa ditë ka një vit i zakonshëm?",
    options: ["364", "365", "366", "367"],
    correctAnswer: 1
  }
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const[isFinished, setIsFinished] = useState(false);

  const question = quizQuestions[currentQuestion]

  function handleAnswer(index) {
    if (index === question.correctAnswer) {
      setScore((prev) => prev + 1);
    }
    if (currentQuestion < quizQuestions.length -1) {
      setCurrentQuestion((prev) => prev + 1);
    }else {
      setIsFinished(true);
    }
  }

  function restartQuiz() {
    setScore(0);
    setCurrentQuestion(0);
    setIsFinished(0);
  }

  if(isFinished) {
    return (
      <View style={styles.container}>
        <Text style={styles.resultText}>Quiz Finished!</Text>
        <Text style={styles.score}>
          Your Score: {score}/{quizQuestions.length}
        </Text>
        <TouchableOpacity style={styles.option} onPress={restartQuiz}>
          <Text>Restart Quiz</Text>
        </TouchableOpacity>
        <StatusBar style="auto"/>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        {question.question} ({currentQuestion + 1}/{quizQuestions.length})
      </Text>

      {question.options.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={styles.option}
          onPress={() => handleAnswer(index)}
        >
          <Text>{option}</Text>
        </TouchableOpacity>
      ))}
      <Text style={styles.score}>Score: {score}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6d6f0ff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  question: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
  },
  option: {
    backgroundColor:"#e6b5d6ee",
    padding: 10,
    borderRadius: 5,
    width: 200,
    alignItems: "center",
  },
  score: {
    marginTop: 20,
    fontSize: 18,
    color: "bold",
  },
  resultText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "purple",
  },
});
