// src/components/Options.tsx
import React from 'react';

interface OptionsProps {
  options: string[];
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
}

const Options: React.FC<OptionsProps> = ({ options, selectedOption, onSelectOption }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onSelectOption(option)}
          className={`p-4 border rounded-lg text-left ${
            selectedOption === option
              ? 'bg-blue-500 text-white'
              : 'bg-white hover:bg-gray-100'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Options;
