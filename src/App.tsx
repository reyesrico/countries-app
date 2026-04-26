import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import CountriesList from './CountriesList';
import './App.css';

const fetchCountries = async () => {
  const data = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,population,flags");
  const json = await data.json();
  return json;
}

function App() {
  const [backgroundColor, setBackgroundColor] = useState<string>("white");
  const { data, isLoading, error } = useQuery({
    queryKey: ["countries"],
    queryFn: fetchCountries,
      staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const setBackground = (color: string) => {
    setBackgroundColor(color);
  }

  return (
    <div style={{ backgroundColor }}>
      <CountriesList
        countries={data}
        isLoading={isLoading}
        error={error}
        setBackgroundColor={setBackground}
        forceLoading={false}
      />
    </div>
  );
}

export default App;
