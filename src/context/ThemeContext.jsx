import {createContext,useContext,useEffect} from 'react';
const ThemeContext=createContext();
export function ThemeProvider({children}){
  useEffect(()=>{
    document.documentElement.dataset.theme='dark';
    document.documentElement.style.colorScheme='dark';
  },[]);
  return <ThemeContext.Provider value={{theme:'dark',toggle:()=>{}}}>{children}</ThemeContext.Provider>
}
export const useTheme=()=>useContext(ThemeContext);
