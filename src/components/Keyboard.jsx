import Letter from "../components/Letter";

const Keyboard = ({handleCellUpdate, handleBackspace, handleEnter, statusGrid}) => {
  const lettersRowOne = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
  const lettersRowTwo = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
  const lettersRowThree = ["⌦", "Z", "X", "C", "V", "B", "N", "M", "Enter"]

  return (
    <div className="keyboard">
        <div className="keyboard-row">
      {lettersRowOne.map((l) => (
        <Letter key={l} letter={l} rowNumber={"One"} handleCellUpdate={handleCellUpdate} handleBackspace={handleBackspace} handleEnter={handleEnter}/>
      ))}
    </div>
    <div className="keyboard-row">
      {lettersRowTwo.map((l) => (
        <Letter key={l} letter={l} rowNumber={"Two"} handleCellUpdate={handleCellUpdate} handleBackspace={handleBackspace} handleEnter={handleEnter}/>
      ))}
    </div>
    <div className="keyboard-row">
      {lettersRowThree.map((l) => (
        <Letter key={l} letter={l} rowNumber={"Three"} handleCellUpdate={handleCellUpdate} handleBackspace={handleBackspace} handleEnter={handleEnter}/>
      ))}
    </div>
    </div>
  );
};

export default Keyboard;