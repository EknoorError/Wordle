
import { useState, useEffect } from "react";
import Box from "./Box";
import Keyboard from "./Keyboard";
const MainGame = () => {
    const [grid, setGrid] = useState(
        Array.from({ length: 6 }, () => Array(5).fill("")),
      );
      const [statusGrid, setStatusGrid] = useState(
        Array.from({ length: 6 }, () => Array(5).fill("")),
      );
      const [row, setRow] = useState(0);
      const [col, setCol] = useState(0);
    
      let word = "smart";
    
      useEffect(() => {
        const handleKeyDown = (e) => {
          const key = e.key;
    
          // Backspace to Erase
          if (key === "Backspace") {
            handleBackspace();
          }
    
          // Normally Letters Typed
          if (/^[a-zA-Z]$/.test(key) && col < 5) {
            handleCellUpdate(key);
          }
    
          // Enter to Check
          if (key === "Enter" && col === 5) {
            handleEnter();
          }
        };
    
        window.addEventListener("keydown", handleKeyDown);
    
        return () => {
          window.removeEventListener("keydown", handleKeyDown);
        };
      }, [row, col]);
    
      // Handle A-Z
      const handleCellUpdate = (key) => {
        if (col > 4) {
          return;
        } 
        setGrid((prevGrid) => {
          const newGrid = prevGrid.map((r) => [...r]);
          newGrid[row][col] = key.toLowerCase();
          return newGrid;
        });
        setStatusGrid((prevGrid) => {
          const newGrid = prevGrid.map((r) => [...r]);
          newGrid[row][col] = "letter-written";
          return newGrid;
        })
        setCol((prev) => prev + 1);
      };
    
      // Handle Backspace
      const handleBackspace = () => {
        if (col > 0) {
          setGrid((prevGrid) => {
            const newGrid = prevGrid.map((r) => [...r]);
            newGrid[row][col - 1] = "";
            return newGrid;
          });
    
          setStatusGrid((prevGrid) => {
            const newGrid = prevGrid.map((r) => [...r]);
            newGrid[row][col - 1] = "";
            return newGrid;
          });
    
          setCol((prev) => prev - 1);
        }
      };
    
      const handleEnter = () => {
        if (col !== 5) {
          return;
        }
    
        for (let i=0; i<5; i++) {
          if (grid[row][i] == word[i]) {
            setStatusGrid((prevGrid) => {
              const newGrid = prevGrid.map((r) => [...r]);
              newGrid[row][i] = 'letter-found';
              return newGrid;
            });
          }
          else if (word.includes(grid[row][i])) {
            setStatusGrid((prevGrid) => {
              const newGrid = prevGrid.map((r) => [...r]);
              newGrid[row][i] = 'letter-elsewhere';
              return newGrid;
            });
          }
          else {
            setStatusGrid((prevGrid) => {
              const newGrid = prevGrid.map((r) => [...r]);
              newGrid[row][i] = 'letter-absent';
              return newGrid;
            });
          }
        }
        setRow((prev) => prev + 1);
        setCol(0);
      };
    return(
        <div className="container">
        
        <div className="sub-container">
          {grid.map((rowArr, rowIndex) => (
        <div key={rowIndex} style={{ display: "flex" }}>
          {rowArr.map((cell, colIndex) => (
            <Box
              key={`${rowIndex}-${colIndex}`}
              letter={cell}
              letterPosition={statusGrid[rowIndex][colIndex]}
            />
            
          ))}
        </div>
      ))}
      
        </div>
        <Keyboard handleCellUpdate={handleCellUpdate} handleBackspace={handleBackspace} handleEnter={handleEnter} statusGrid={statusGrid}/>
      </div>
    )
}

export default MainGame;