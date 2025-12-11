// const people = [
//   'Creola Katherine Johnson: mathematician',
//   'Mario José Molina-Pasquel Henríquez: chemist',
//   'Mohammad Abdus Salam: physicist',
//   'Percy Lavon Julian: chemist',
//   'Subrahmanyan Chandrasekhar: astrophysicist'
// ];


// const listItems=people.map(person =><li>{person}</li>);
// //map each person from the people arrayand put it into list as a list item

// return(
//   <ul>{listItems}</ul>
// );


// //keeping a component pure, means like a formula it will the same thing for the same op
// function Recipe({drinkers})//this is a compoenent which gets its props drinkers from the app fn
// {
//   return(
//     <ol>    
//       <li>Boil {drinkers} cups of water.</li>
//       <li>Add {drinkers} spoons of tea and {0.5 * drinkers} spoons of spice.</li>
//       <li>Add {0.5 * drinkers} cups of milk to boil and sugar to taste.</li>
//     </ol>
//   );

// }

// export default function App()
// {
//   return(//here we can use a single html componets as react only renders a single parent compoente ,but inside that main compoents we can add many html elemnts
//   <section>
//     <h1>Spiced Chai Recipe</h1>

//     <h2>  For two</h2>

//     <Recipe drinkers={2} />

//     <h2>For a gathering</h2>

//     <Recipe drinkers={4} />
//   </section>
//   );
// }

//responding to events like clicking on buttons
// export default function App()

// {


//      function handleClick({onClick})
//      {
//         alert("i got clicked");
//      }

//   return( <button   onClick={handleClick}>

//         Click Me
//     </button>
// );
// }  

//reading props in event handlers

export default function toolbar()//this is the main fn 
{
   return( ///the below dic is jsx mena s containing html passsed in a js fn

      <div>
     <AlertButton  message={"playing"}>
     play music
     </AlertButton>
   <AlertButton  message={"uploading"}>
     upload image
     </AlertButton>



      </div>
   );
}

function AlertButton({message,children})//this is the handler
{ //the below is a inline arrow fn which can be used to for event handling without creatinga anew fn
  
  return(<button onClick={()=>alert(message)}>
   {children}     



   </button>
);
  
}