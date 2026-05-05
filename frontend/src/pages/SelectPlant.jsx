/**
 * LeafGuard - Select Plant Page
 * Built by Ezra
 */

import { useNavigate } from 'react-router-dom';

const PLANTS = [
  { name: 'Tomato',      emoji: '🍅', classes: 10 },
  { name: 'Potato',      emoji: '🥔', classes: 3  },
  { name: 'Corn (Maize)',emoji: '🌽', classes: 4  },
  { name: 'Apple',       emoji: '🍎', classes: 4  },
  { name: 'Grape',       emoji: '🍇', classes: 4  },
  { name: 'Strawberry',  emoji: '🍓', classes: 2  },
  { name: 'Peach',       emoji: '🍑', classes: 2  },
  { name: 'Pepper Bell', emoji: '🫑', classes: 2  },
  { name: 'Cherry',      emoji: '🍒', classes: 2  },
  { name: 'Soybean',     emoji: '🌿', classes: 1  },
  { name: 'Squash',      emoji: '🎃', classes: 1  },
  { name: 'Raspberry',   emoji: '🫐', classes: 1  },
  { name: 'Orange',      emoji: '🍊', classes: 1  },
  { name: 'Blueberry',   emoji: '🔵', classes: 1  },
];

export default function SelectPlant() {
  const navigate = useNavigate();

  const handleSelect = (plantName) => {
    sessionStorage.setItem('leafguard_plant', plantName);
    navigate('/predict');
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-primary-dark mb-2">Select Your Plant</h1>
          <p className="text-gray-600">Choose the plant type you want to diagnose</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {PLANTS.map((plant) => (
            <button
              key={plant.name}
              onClick={() => handleSelect(plant.name)}
              className="bg-white border-2 border-green-100 hover:border-primary hover:shadow-lg rounded-2xl p-5 flex flex-col items-center gap-2 transition group"
            >
              <span className="text-5xl group-hover:scale-110 transition-transform">{plant.emoji}</span>
              <span className="font-semibold text-primary-dark text-sm text-center">{plant.name}</span>
              <span className="text-xs text-gray-400">{plant.classes} disease{plant.classes > 1 ? 's' : ''} detected</span>
            </button>
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          🌾 38 total diseases across all plants · PlantVillage dataset
        </p>
      </div>
    </div>
  );
}
