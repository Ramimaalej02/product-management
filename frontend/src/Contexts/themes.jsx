
import { useContext, createContext, useState } from "react";

export const ThemeContext = createContext();

const ThemeProvider = ({children}) =>{
  const [darkMode, setDarkMode] = useState(null);

  return (
    <ThemeContext.Provider value={{darkMode, setDarkMode}}>
      {children}
    </ThemeContext.Provider>
  )
}
export const useTheme = () =>{
  const darkMode = useContext(ThemeContext);
  if(darkMode === undefined) throw new Error("Context is undefined")
  return darkMode;
}

export default ThemeProvider;