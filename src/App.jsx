import "./App.css";
// import ToDo from "./Todo";
import Hungry from "./Hungry";
import Actor from "./Actor";
import Singer from "./Singer";
import Library from "./Library";

function App() {
  // const time = 50;
  const actors = ["Bappa Raj", "Salman Sha", "Manna", "Omar Sunny"];

  const singers = [
    { id: 1, Name: "Mahfuz roahman", age: 66 },
    { id: 2, Name: "Tahsan", age: 45 },
    { id: 3, Name: "Shila", age: 44 },
  ];
  const books = [
    { id: 1, name: "physics", price: 250 },
    { id: 2, name: "chemistry", price: 350 },
    { id: 3, name: "math", price: 260 },
  ];
  return (
    <>
      <h1>React Core Concept</h1>
      <Library books={books}></Library>

      {/* {singers.map((singer) => (
        <Singer key={singer.id} singer={singer}></Singer>
      ))} */}

      {/* {actors.map((actor) => (
        <Actor actor={actor}></Actor>
      ))} */}

      {/* <ToDo task="Learn react" isDone={true} time={time}></ToDo>
      <ToDo task="Revise JS" isDone={false}></ToDo>
      <ToDo task="Take shower" isDone={true}></ToDo> */}
      {/* <Hungry name="kismot" isHungry={true}></Hungry>
      <Hungry name="sokhina" isHungry={false}></Hungry>
      <Hungry name="rohim" isHungry={true}></Hungry> */}

      {/* <Device name="Laptop" price="5000"></Device>
      <Device name="Mobile" price="3000"></Device>
      <Player name="Tamim" run="5000"></Player>
      <Player name="Sakib"></Player>
      <Student></Student>
      <Student></Student>
      <Person></Person>
      <Developer name="Kismot" tech="java"></Developer>
      <Developer name="Shokhina" tech="python"></Developer>
      <Developer name="Rohim" tech="js"></Developer> */}
    </>
  );
}
function Student() {
  return (
    <div className="student">
      <p>Name:</p>
      <p>Dept</p>
    </div>
  );
}

function Developer(props) {
  console.log(props);

  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "15px",
      }}
    >
      <p>Developer: {props.name}</p>
      <p>Technology: {props.tech}</p>
    </div>
  );
}
function Player({ name, run = 0 }) {
  return (
    <div className="student">
      <h3>Name: {name}</h3>
      <h4>Run: {run}</h4>
    </div>
  );
}

function Person() {
  const name = "NFS";
  const age = 22;
  const personStyle = {
    color: "green",
    textAlign: "left",
    fontSize: "32px",
  };
  return (
    <>
      <p style={personStyle}>
        I am a person {name} {age}
      </p>
      <p style={personStyle}> That you know it all </p>
    </>
  );
}
function Device(props) {
  return (
    <div
      style={{
        color: "yellow",
        border: "2px solid blue",
        borderRadius: "50%",
        marginBottom: "20px",
      }}
    >
      <h2>Device Name: {props.name} </h2>
      <h4>Device Price: {props.price} </h4>
    </div>
  );
}
function Sports() {
  return (
    <div>
      <h2>Cricket</h2>
      <p>BD vs PAk</p>
    </div>
  );
}
function Pet() {
  const catName = "Billi";
  return (
    <div>
      <h2>Pet is cat</h2>
      <h4>whose name is {catName} </h4>
    </div>
  );
}
function Books() {
  return (
    <>
      <h2>Book Store</h2>
      <h4>List of books is given below:</h4>
      <ul>
        <li>1984</li>
        <li>Animal Farm</li>
        <li>Hazar Bochor dhore</li>
      </ul>
      <button>Click Me</button>
    </>
  );
}

export default App;
