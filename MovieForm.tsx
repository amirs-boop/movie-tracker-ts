import React, { useState } from 'react';

interface MovieFormProps {
  onAdd: (title: string) => void;
}

const MovieForm = ({ onAdd }: MovieFormProps) => {
  const [value, setValue] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={value} 
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)} 
        placeholder="Введите название фильма"
      />
      <button type="submit">Добавить</button>
    </form>
  );
};

export default MovieForm;