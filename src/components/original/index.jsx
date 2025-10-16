import React, { useState, useEffect } from "react";
import "./style.css";

function Original() {
    const [character, setCharacter] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [wins, setWins] = useState(0);
    const [losses, setLosses] = useState(0);
    const [playerChoice, setPlayerChoice] = useState(null);
    const [computerChoice, setComputerChoice] = useState(null);
    const [result, setResult] = useState("");
    const choices = ["piedra", "papel", "tijeras"];
    const fetchRandomCharacter = async () => {
        try {
        setLoading(true);
        const totalCharacters = 826; // Total de personajes en la API
        const randomId = Math.floor(Math.random() * totalCharacters) + 1;
        const response = await fetch(`https://rickandmortyapi.com/api/character/${randomId}`);
        if (!response.ok) throw new Error("Error al cargar personaje");
        const data = await response.json();
        setCharacter(data);
        } catch (err) {
        setError(err.message);
        } finally {
        setLoading(false);
        }
    };
    useEffect(() => {
        fetchRandomCharacter();
    }, []);
    const getComputerChoice = () => {
        return choices[Math.floor(Math.random() * choices.length)];
    };
    const determineWinner = (player, computer) => {
        if (player === computer) return "empate";
        if (
        (player === "piedra" && computer === "tijeras") ||
        (player === "papel" && computer === "piedra") ||
        (player === "tijeras" && computer === "papel")
        ) {
        return "victoria";
        }
        return "derrota";
    };
    const handleChoice = (choice) => {
        const computerMove = getComputerChoice();
        setPlayerChoice(choice);
        setComputerChoice(computerMove);
        const gameResult = determineWinner(choice, computerMove);
        setResult(gameResult);
        if (gameResult === "victoria") {
        setWins(wins + 1);
        fetchRandomCharacter(); // Cambiar personaje al ganar
        } else if (gameResult === "derrota") {
        setLosses(losses + 1);
        }
    };
    return (
        <div className="game-container">
        <div className="titleO">
            <h2>Piedra, Papel o Tijeras</h2>
        </div>
        <div className="stats">
            <p>Victorias: {wins}</p>
            <p>Derrotas: {losses}</p>
        </div>
        {loading && <p>Cargando oponente...</p>}
        {error && <p className="error">Error: {error}</p>}
        
        {character && (
            <div className="opponent">
            <img src={character.image} alt={character.name} />
            <h3>Tu oponente: {character.name}</h3>
            </div>
        )}
        <div className="choices">
            {choices.map((choice) => (
            <button 
                key={choice} 
                onClick={() => handleChoice(choice)}
                className="choice-button"
            >
                {choice.toUpperCase()}
            </button>
            ))}
        </div>
        {playerChoice && computerChoice && (
            <div className="result">
            <p>Tu elección: {playerChoice}</p>
            <p>Elección de {character?.name}: {computerChoice}</p>
            <p className={`result-text ${result}`}>
                {result === "victoria" && "¡Ganaste! 🎉"}
                {result === "derrota" && "¡Perdiste! 😢"}
                {result === "empate" && "¡Empate! 🤝"}
            </p>
            </div>
        )}
        </div>
    );
}

export default Original;