import { useState, useRef } from "react";
import "./Game.css";

const Game = ({
  verifyLetter,
  pickedCategory,
  letters,
  guessedLetters,
  wrongLetters,
  guesses,
  score,
  onWordGuess,
}) => {
  const [letter, setLetter] = useState("");
  const [wordGuess, setWordGuess] = useState("");
  const letterInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyLetter(letter);
    setLetter("");
    letterInputRef.current.focus();
  };

  const handleWordGuess = (e) => {
    e.preventDefault();
    onWordGuess(wordGuess);
    setWordGuess("");
  };

  const handleVirtualKeyClick = (key) => {
    verifyLetter(key);
  };

  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

  return (
    <div className="game">
      <p className="points">
        <span>Pontuação</span>: {score}
      </p>
      <h1>Advinhe a palavra:</h1>
      <h3 className="tip">
        Dica sobre a palavra: <span>{pickedCategory}</span>
      </h3>
      <p>Você ainda tem {guesses} tentativa(s).</p>
      <div className="wordContainer">
        {letters.map((letter, i) =>
          guessedLetters.includes(letter) ? (
            <span className="letter" key={i}>
              {letter}
            </span>
          ) : (
            <span key={i} className="blankSquare"></span>
          )
        )}
      </div>
      <div className="letterContainer">
        <p>Tente adivinhar uma letra da palavra:</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="letter"
            maxLength="1"
            onChange={(e) => setLetter(e.target.value)}
            required
            value={letter}
            ref={letterInputRef}
          />
          <button>Jogar!</button>
        </form>
      </div>

      {/* Teclado Virtual */}
      <div className="virtualKeyboard">
        <p>Ou clique nas letras:</p>
        <div className="keyboard">
          {alphabet.map((key) => (
            <button
              key={key}
              className={`key ${
                guessedLetters.includes(key) ? "guessed" : ""
              } ${
                wrongLetters.includes(key) ? "wrong" : ""
              }`}
              onClick={() => handleVirtualKeyClick(key)}
              disabled={
                guessedLetters.includes(key) || wrongLetters.includes(key)
              }
            >
              {key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Chute da Palavra Inteira */}
      <div className="wordGuessContainer">
        <p>Ou chute a palavra inteira (se errar, perde tudo!):</p>
        <form onSubmit={handleWordGuess}>
          <input
            type="text"
            name="wordGuess"
            onChange={(e) => setWordGuess(e.target.value)}
            value={wordGuess}
            placeholder="Digite a palavra completa"
          />
          <button type="submit" className="wordGuessBtn">
            Chutar Palavra! 🎯
          </button>
        </form>
      </div>

      <div className="wrongLettersContainer">
        <p>Letras já utilizadas:</p>
        {wrongLetters.map((letter, i) => (
          <span key={i}>{letter}, </span>
        ))}
      </div>
    </div>
  );
};

export default Game;
