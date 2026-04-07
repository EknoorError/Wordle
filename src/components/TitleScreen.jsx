const TitleScreen = ({handlePlay}) => {
    return(
        <div className="title-screen">
            <h1>WORDLE</h1>
            <div className="playButton" onClick={handlePlay}>Play Now</div>
        </div>
    )
}

export default TitleScreen;