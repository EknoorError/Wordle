import { useState, useEffect } from "react";
import MainGame from "./components/MainGame";
import TitleScreen from "./components/TitleScreen";
function App() {
  const [inGame, setInGame] = useState(false);
  const handlePlay = () => {
    setInGame(true);
  }
  return (
    <>
      {inGame ? <MainGame/> : <TitleScreen handlePlay={handlePlay}/>}
      
      
    </>
  );
}

export default App;
