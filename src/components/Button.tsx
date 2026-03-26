import React from "react";

interface Props {
  children: string;
  color?: "primary" | "secondary" | "danger";
  onClick: () => void;
}

const Button = ({ children, onClick, color }: Props) => {
  return (
    <button className={"btn btn-" + color} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;

//back from app component()
//wew use the interface to define the shape of Props{}
//use children Props to pass the text
//interface Props{children: string}
//next we add the props parameter and destructure it.
//const Button = ({ children }: Props) => {
//Finally we render {children}
//return <button className="btn btn-primary">{children}</button>;
//Go back to app ccomponent(1)
//came back (1)
//add new props inside interface called onClick, this is going to be a function with no parameter and erturns void.
//then inside the const and inside the button
//onClick is goint to be afunction that is passed from the outside so the parent is going to pass the function, and we get to pass it to the html button.
//go app(2)
//came back(2)
//add another Props called color inside interface  and 2 next step just like before
//
