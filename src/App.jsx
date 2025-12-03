import { useState } from "react";

const choices = ["rock", "paper", "scissor"];

export default function App() {
  const [playerChoice, setPlayerChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const play = (choice) => {
    const comp = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(comp);

    if (choice === comp) {
      setResult("It's a Draw! 🤝");
    } else if (
      (choice === "rock" && comp === "scissor") ||
      (choice === "paper" && comp === "rock") ||
      (choice === "scissor" && comp === "paper")
    ) {
      setResult("You Win! 🎉");
    } else {
      setResult("You Lose! 😢");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col justify-center items-center p-6">
      <h1 className="text-4xl font-bold mb-6">Play Game</h1>

      <div className="flex gap-6 mb-10">
        {choices.map((item) => (
          <button
            key={item}
            onClick={() => play(item)}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-xl font-semibold transform hover:scale-110 transition"
          >
            {item.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="text-center">
        <h2 className="text-2xl mb-2">
          Your Choice: <span className="text-yellow-400">{playerChoice}</span>
        </h2>
        <h2 className="text-2xl mb-2">
          Computer: <span className="text-red-400">{computerChoice}</span>
        </h2>

        <h1 className="text-3xl font-bold mt-4 text-green-400">{result}</h1>
      </div>
    </div>
  );
}
