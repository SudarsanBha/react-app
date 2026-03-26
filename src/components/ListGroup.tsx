//import { MouseEvent } from "react";

import { useState } from "react";

//Using interface we can define shape or interface of an object and we making h1 List work
//Props: props are the inputs to our components
//{items: , heading: string }
interface Props {
  items: string[];
  heading: string;
  // lets define function inside interface takes parameter called (item: string) and returns void
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  //Lets grab let items to app component
  //let items = ["New York", "Warsaw", "Tokyo", "Kathmandu", "London"];
  //To hightlight the list we wanna click declaring a variabe
  //let selectedIndex = 0;

  //the data might change overtime //Hook built in Function
  const [selectedIndex, setSelectedIndex] = useState(-1);
  //arr[0]; //variable (selectedIndex)
  //arr[1]; //updater (setSelecterIndex)
  //const [name, surname] = useState(-1);

  // items = [];

  //  if (items.length === 0) return;
  //  <>
  //    <h1>List</h1>
  //    <p>No Items Found</p>;
  //  </>;

  //Event Handler
  //const handleClick = (event: MouseEvent) => console.log(event);

  return (
    <>
      <h1>{heading}t</h1>
      {items.length === 0 && <p>No items Found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
