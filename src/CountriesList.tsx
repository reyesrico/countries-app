import { useState, useContext, useMemo } from 'react';
import { UserContext } from './context/UserContext';
import withLoading from './hocs/withLoading';
import { type Country } from './types/Country';
import './CountriesList.css';

interface CountriesListProps {
  countries?: Country[];
  isLoading?: boolean;
  error?: unknown;
  setBackgroundColor: (color: string) => void;
}

  // Fetch data from JSONPlaceholder API
  // useEffect(() => {
  //   const fetchData = async () => {
  //     const data = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,population,flags");
  //     const json = await data.json();
  //     setData(json);
  //     setRenderData(json);
  //   }
  //   fetchData();
  // }, []);

const CountriesList = (props: CountriesListProps) => {
  // const [data, setData] = useState<Country[]>([]);
  const { countries = [], isLoading, error } = props;
  const user = useContext(UserContext);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const getFilteredData = useMemo(() => {
    return countries.filter(country => {
      const countryName = country.name.common.toLowerCase();
      const searchText = searchTerm.toLowerCase();
      return countryName.includes(searchText);
    });
  }, [countries, searchTerm]);

  const onSearch = (e: any) => {
    e.preventDefault();
  }

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error loading countries.</p>;
  }

  return (
    <div className="test">
      <h2>Test Component</h2>
      {user && (
        <p>Logged in as: {user.name} (ID: {user.id})</p>
      )}
      <div className="test__background-color">
        <p>Background color:</p>
        <input
          type="color"
          onChange={(e) => props.setBackgroundColor(e.target.value)}
        />
      </div>
      <hr/>
      <div className="test__search">
        <input
          id="search"
          type="text"
          placeholder="Search countries..."
          onChange={(e) => setSearchTerm(e.target.value)} 
          value={searchTerm}
        />
        <button onClick={onSearch}>Search</button>
      </div>
      <hr />
      <div className="test__results">
        {getFilteredData.map(country => (
          <div className="test__results-item" key={country.name.common}>
            <h3>{country.name.common}</h3>
            <hr />
            <div className="test__results-item-details">
              <img
                className="test__results-item-flag"
                src={country.flags.png}
                alt={country.flags.alt}
              />
              <div className="test__results-item-info">
                  <p>Official Name: {country.name.official}</p>
                  <p>Capital: {country.capital.join(", ")}</p>
                  <p>Population: {country.population.toLocaleString()}</p>
                  <div>
                    {Object.keys(country.name.nativeName).map(key => {
                      return (
                        <div key={key}>
                          <p>Language: <span>{key}</span> </p>
                          <p>Official Name: {country.name.nativeName[key].official}</p>
                          <p>Common Name: {country.name.nativeName[key].common}</p>
                        </div>
                      )
                  })}
                  </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default withLoading(CountriesList);
