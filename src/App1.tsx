import ListGroup from "./components/ListGroup";

function App() {
  let items = ["New York", "Warsaw", "Tokyo", "Kathmandu", "London"];
  //after line no five go back to Listgroup component, we have error as there is no itesms anymore so we use props or inside function instead of (props: Props) ({items, heading}: Props)
  //and change the<h1>List</h1> to <h1>{Heading}</h1>

  //we can write inline function or we can write seperate eventHnadler
  //pass handleSelectItem inside div/listgroup below
  //inside ListGroup component inside function ListGroup({items, heading, onSelectItem })
  //and add onSelectItem inside <li>.....onclick={()=>setS....: onSelectItem(item);}
  //Now lets create an alert component inside components package
  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <div>
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      />
    </div>
  );
}

export default App;
