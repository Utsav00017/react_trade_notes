import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

// Provider component to wrap around the application
export const AppProvider = ({ children }) => {


  const [year, setYear] = useState(null);       // selected Year
  const [month, setMonth] = useState(null);     // selected Month
  const [tradedata, setTradeData] = useState([]);// tradedata (entries)
  //all Cards (data day wise)
  const [cards, setCards] = useState([
    {
      id: 1,
      date: '01/01/2025',
      description: 'Plants are essential for all life.',
    },
    {
      id: 2,
      date: '17/02/2025',
      description: 'Animals are a part of nature.',
    },
    {
      id: 3,
      date: '20/03/2025',
      description: 'Humans depend on plants and animals for survival. ',
    },
    {
      id: 4,
      date: '28/03/2026',
      description: 'Humans depend on plants and animals for survival.',
    },
    {
      id: 5,
      date: '05/05/2024',
      description: 'Humans depend on plants and animals for survival.',
    },
  ])


  return (
    <AppContext.Provider
      value={{
        year,
        setYear,
        month,
        setMonth,
        tradedata,
        setTradeData,
        cards,
        setCards
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
