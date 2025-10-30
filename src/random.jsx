

function Random(props) {
  const { min, max } = props;

  // generate a random integer between min and max (inclusive)
  const randomValue = Math.floor(Math.random() * (max - min + 1)) + min;

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "10px",
      marginTop: "10px",
      width: "300px"
    }}>
      <p>
        Random value between {min} and {max} =&gt; <strong>{randomValue}</strong>
      </p>
    </div>
  );
}

export default Random;
