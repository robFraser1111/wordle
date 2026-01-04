'use client'

import {useState} from "react";

const answer = 'beers';

export default function Home() {
    const [guess, setGuess] = useState('');
    const [guesses, setGuesses] = useState(['']);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setGuesses([...guesses, guess]);

        if (guess === answer) {
            alert('Congratulations! You guessed the word!');
        }

        setGuess(''); // Clear input
    };

    const handleColour = (char: string, index: number, word: string) => {
        // Green takes priority - exact match
        if (char === answer[index]) {
            return 'bg-green-500';
        }

        // Count how many times this char appears in answer
        const charCountInAnswer = answer.split('').filter(c => c === char).length;

        // Count green matches for this char (already correctly placed)
        const greenCount = word.split('').filter((c, i) => c === char && c === answer[i]).length;

        // Count yellow matches before current index
        const yellowCountBefore = word.split('').slice(0, index).filter((c, i) => {
            return c === char && c !== answer[i] && answer.includes(c);
        }).length;

        // Only show yellow if we haven't exceeded the count in answer
        if (answer.includes(char) && (greenCount + yellowCountBefore) < charCountInAnswer) {
            return 'bg-yellow-500';
        }

        return 'bg-gray-500';
    }


    return (
        <div>
            <div>Wordle</div>

            <form onSubmit={handleSubmit}>
                <input type="text" maxLength={5} className="border" value={guess} onChange={e => setGuess(e.target.value)}/>
                <button type="submit">Submit</button>
            </form>

            {guesses.map((g, i) => (
                <div key={i} className="flex gap-1">
                    {g.split('').map((char, k) => (
                        <div key={k}>
                            <span className={handleColour(char, k, g)}>{char}</span>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )
}
