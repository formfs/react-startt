import './App.css'

function ListItem(props) {
  return <li>{props.planete}</li>
}

function List(props) {
  // console.log(props);
  return (
    <ul>
       {props.planetes.map((planete) => {
        // return <li key={planete}>{planete}</li>
        return <ListItem key={planete} planete={planete} />;
      })}
    </ul>
  )
}

function App() {
  // const nom = "Mehdi";
  const planetes = ["Terre", "Uranus", "Jupiter", "Mars"];
  // const planeteList = planetes.map(planete => <li key={planete}>{planete}</li>);

  return (
    <>
    <h1>Planets:</h1>
    <List planetes={planetes}/>

    {/* <ul>
      {planetes.map((planete) => {
        return <li key={planete}>{planete}</li>
      })} 
      {planeteList} 
    </ul> */}


      {/* Un commentaire en jsx */}
      {/* Commentaire
      Multigne  */}

      {/* <section className="container">
        <h1>Bonjour {nom}</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae,
          tenetur ex assumenda quas odio inventore non maxime error rerum nobis
          dolorum reiciendis minus et suscipit ratione doloribus adipisci?
          Explicabo, repellendus?
        </p>
        <input />
      </section> */}
    </>
  );
}

export default App;
