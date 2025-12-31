import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Puzzle, ArrowRight, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';

const PuzzlePage = () => {
  const navigate = useNavigate();
  const [tiles, setTiles] = useState([]);
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    initializePuzzle();
  }, []);

  const initializePuzzle = () => {
    // Create a simple 3x3 sliding puzzle
    const initialTiles = [
      { id: 1, value: '1', correct: 0 },
      { id: 2, value: '2', correct: 1 },
      { id: 3, value: '3', correct: 2 },
      { id: 4, value: '4', correct: 3 },
      { id: 5, value: '5', correct: 4 },
      { id: 6, value: '6', correct: 5 },
      { id: 7, value: '7', correct: 6 },
      { id: 8, value: '8', correct: 7 },
      { id: 9, value: '', correct: 8 }, // empty tile
    ];
    
    // Shuffle tiles
    const shuffled = shuffle([...initialTiles]);
    setTiles(shuffled);
    setMoves(0);
    setSolved(false);
  };

  const shuffle = (array) => {
    // Simple shuffle that ensures solvability
    for (let i = 0; i < 50; i++) {
      const emptyIndex = array.findIndex(t => t.value === '');
      const validMoves = getValidMoves(emptyIndex);
      const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      [array[emptyIndex], array[randomMove]] = [array[randomMove], array[emptyIndex]];
    }
    return array;
  };

  const getValidMoves = (emptyIndex) => {
    const validMoves = [];
    const row = Math.floor(emptyIndex / 3);
    const col = emptyIndex % 3;

    if (row > 0) validMoves.push(emptyIndex - 3); // up
    if (row < 2) validMoves.push(emptyIndex + 3); // down
    if (col > 0) validMoves.push(emptyIndex - 1); // left
    if (col < 2) validMoves.push(emptyIndex + 1); // right

    return validMoves;
  };

  const handleTileClick = (index) => {
    if (solved) return;

    const emptyIndex = tiles.findIndex(t => t.value === '');
    const validMoves = getValidMoves(emptyIndex);

    if (validMoves.includes(index)) {
      const newTiles = [...tiles];
      [newTiles[emptyIndex], newTiles[index]] = [newTiles[index], newTiles[emptyIndex]];
      setTiles(newTiles);
      setMoves(moves + 1);

      // Check if solved
      const isSolved = newTiles.every((tile, idx) => tile.correct === idx);
      if (isSolved) {
        setSolved(true);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <Puzzle className="w-16 h-16 mx-auto mb-4 text-rose-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Sliding Puzzle
          </h1>
          <p className="text-lg text-gray-600">
            Arrange the numbers in order from 1 to 8!
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          <div className="flex justify-between items-center mb-8">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Moves</p>
              <p className="text-2xl font-bold text-rose-500">{moves}</p>
            </div>
            <Button
              onClick={initializePuzzle}
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-pink-300 hover:bg-pink-50"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              Reset
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-8">
            {tiles.map((tile, index) => (
              <button
                key={tile.id}
                onClick={() => handleTileClick(index)}
                disabled={tile.value === '' || solved}
                className={`aspect-square rounded-2xl text-3xl font-bold transition-all duration-200 ${
                  tile.value === ''
                    ? 'bg-gradient-to-br from-pink-100 to-rose-100'
                    : 'bg-gradient-to-br from-pink-400 to-rose-400 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
                } ${solved ? 'cursor-default' : 'cursor-pointer'}`}
              >
                {tile.value}
              </button>
            ))}
          </div>

          {solved && (
            <div className="text-center animate-fadeIn">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Puzzle Solved! 🎉
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                You completed it in {moves} moves!
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Just like this puzzle, we fit perfectly together ❤️
              </p>
              <Button
                onClick={() => navigate('/gift-box')}
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-6 rounded-full shadow-xl group"
              >
                Open Gift Box
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PuzzlePage;