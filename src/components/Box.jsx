const Box = ({ letter, letterPosition }) => {
  return (
    <div className={`box ${letterPosition || "box-unused"} ${letter?"pop":""}`}>
      {letter}
    </div>
  );
};

export default Box;