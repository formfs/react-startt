function ListItem(props) {
  return <li>{props.planete}</li>
}


function List(props) {
  return (
    <>
      {!props.planetes && <div>Chargement...</div>}
      {props.planetes && props.planetes.length > 0 && (
        <ul>
          {props.planetes.map((planete) => {
            return <li key={planete}>{planete}</li>;
          })}
        </ul>
      )}
      {props.planetes && props.planetes.length === 0 && <div>Il n'y aucune planete </div>}
    </>
  );
}

// function List(props) {
//   return (
//     <>
//       {!props.planetes ? (
//         <div>Chargement...</div>
//       ) : props.planetes.length > 0 ? (
//         <ul>
//           {props.planetes.map((planete) => {
//             return <li key={planete}>{planete}</li>;
//           })}
//         </ul>
//       ) : (
//         <div>Il n'y aucune planete !!!</div>
//       )}
//     </>
//   );
// }

// function List(props) {
//   if (!props.planetes) {
//     return <div>Chargement ....</div>
//   }

//   if (props.planetes.length === 0) {
//     return <div>Il n'y aucune planete !</div>
//   }

//   return (
//     <ul>
//        {props.planetes.map((planete) => {
//         return <ListItem key={planete} planete={planete} />;
//       })}
//     </ul>
//   )
// }

function App() {
  // const planetes = ["Terre", "Uranus", "Jupiter", "Mars"];
  const planetes2 = ["Pluton","Terre", "Uranus", "Jupiter", "Mars"];
  const planetes = [];

  return (
    <>
    <h1>Planetes:</h1>
    <List planetes={planetes}/>
    <List />
    <List planetes={planetes2}/>
    </>
  );
}

export default App;
