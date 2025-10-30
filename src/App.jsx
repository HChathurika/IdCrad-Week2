import "./App.CSS";
import IdCard from "./IdCard";
import Random from "./random"; 

function App() {
  return (
    <div className="App">
      <h1>LAB | React Training</h1>

      <IdCard
        lastName="Doe"
        firstName="John"
        gender="male"
        height={176}
        birth={new Date("1992-07-14")}
        picture="https://randomuser.me/api/portraits/men/44.jpg"
      />

      <IdCard
        lastName="Delores"
        firstName="Obrien"
        gender="female"
        height={174}
        birth={new Date("1988-05-11")}
        picture="https://randomuser.me/api/portraits/women/44.jpg"
      />
       <IdCard
        lastName="Kota"
        firstName="Kumudu"
        gender="female"
        height={50}
        birth={new Date("1950-05-11")}
        picture="https://randomuser.me/api/portraits/women/45.jpg"
      />

      {/* --- Random Components --- */}
      <h2>Random Numbers</h2>
      <Random min={1} max={6} />
      <Random min={1} max={100} />

    </div>
  );
}

export default App;
