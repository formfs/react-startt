function Bouton({ text = "Clickez ici!",color = "yellow",fontSize = 18, gererClick}) {
// function Bouton({ text,color,fontSize }) {
// function Bouton(props) {
  const boutonStyle = {
      color: color,
      fontSize: fontSize + 'px'
  }
  return <button onClick={gererClick} style={boutonStyle}>{text}</button>;
}

export default function App() {
    const gererBoutonClick = (url) => {
          window.location.href = url;
        // window.location.href = "http://www.wikipedia.com";
      };

    return (
    <>
      <Bouton text="Wikipedia" color="blue" gererClick={() => gererBoutonClick('http://www.wikipedia.com')} />
      {/* <Bouton text="Wikipedia" color="brown" gererClick={gererBoutonClick} /> */}
      <Bouton text="Abonnez vous" color="green" fontSize={20} />
      <Bouton text="Achete" color="blue" fontSize={25} />
      <Bouton text="Ne click PAS!" color="red" fontSize={60} />

      <Bouton text="Ne click PAS!" color="red" />
      <Bouton fontSize={8} />
      <Bouton />


    </>
  );
}
