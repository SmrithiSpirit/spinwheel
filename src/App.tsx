import { useState } from "react";
import { Wheel } from "react-custom-roulette";
import "./assets/css/style.css";

const data = [
  { option: "Reading Books" },
  { option: "Fun Activities" },
  { option: "Gym / Fitness" },
  { option: "Sports" },
  { option: "Partying" },
  { option: "Traveling" },
  { option: "Cooking" },
  { option: "Watching Movies" },
  { option: "Meditation" },
  { option: "Music / Dance" },
];

function App() {
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  // New states for user input
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Validation flag
  //const isFormValid = firstName.trim() !== "" && lastName.trim() !== "";

  const handleSpinClick = () => {
    const newPrizeNumber = Math.floor(Math.random() * data.length);
    setPrizeNumber(newPrizeNumber);
    setMustSpin(true);
  };

  const saveToDB = async (result: string, className: string) => {
    try {
      console.log("Saving spin for:", firstName, lastName, result,className);
      const response = await fetch("http://localhost:3000/spin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          result,
          className,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error("Backend returned non-200:", errText);
        return;
      }

      const data = await response.json();
      console.log("✅ Saved spin:", data);
    } catch (err) {
      console.error("Error saving spin ❌", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-400 to-blue-500 text-white">
      <h1 className="text-3xl font-bold mb-6">🎡 Spin the Wheel of Interests</h1>

      {/* Input fields */}
      <div className="mb-4 space-y-3">
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="custom-input px-4 py-2 rounded-lg text-black"
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="custom-input px-4 py-2 rounded-lg text-black ml-2"
        />
      </div>

      <Wheel
        mustStartSpinning={mustSpin}
        prizeNumber={prizeNumber}
        data={data}
        backgroundColors={["#3f51b5", "#f50057", "#ff9800", "#4caf50"]}
        textColors={["#ffffff"]}
        onStopSpinning={() => {
          setMustSpin(false);
          setResult(data[prizeNumber].option);

          // Save with user details
          saveToDB(data[prizeNumber].option, "text-yellow-200");
        }}
      />

     <button
        onClick={handleSpinClick}
        disabled={mustSpin || !firstName || !lastName}
        className={`mt-8 px-6 py-2 rounded-lg font-bold text-black ${
          mustSpin || !firstName || !lastName
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-yellow-400 hover:bg-yellow-300"
        }`}
      >
        Spin Now
      </button>

      {result && (
        <p className="mt-6 text-xl font-semibold">
          🎉 {firstName} {lastName}, you got:{" "}
          <span className="text-yellow-200">{result}</span>
        </p>
      )}
    </div>
  );
}

export default App;
