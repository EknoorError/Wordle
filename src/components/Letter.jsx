const Letter = ({letter, rowNumber, handleCellUpdate, handleBackspace, handleEnter}) => {
    let statusClass = "letter-unused"
    let letterClass = `letter ${rowNumber} ${statusClass}`;
    if (letter === 'Enter') {
        letterClass = "letter letter-unused enter";
    }
    if (letter === '⌦') {
        letterClass = "letter letter-unused erase";
    }
    return(
        <div className={letterClass} onClick={(e) => {
            if (letter === "Enter") {
                handleEnter();
            } 
            else if (letter === "⌦") {
                handleBackspace();
            }
            else {
                console.log("Called");
                handleCellUpdate(letter.toLowerCase());
            }
        }}>{letter}</div>
    )
}

export default Letter;