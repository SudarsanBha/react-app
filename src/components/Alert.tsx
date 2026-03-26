//Instead of defining a fuction here and exporting we can use a shortcut
//extension
//ES7+ install
//type rafce and enter

import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClose: () => void;
}

const Alert = ({ children, onClose }: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible">
      {children}
      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        data-bs-dismiss="alert"
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alert;

//Lets first give div className="alert alert-primary"
//we need tomaake this dynamic
//to do that, use interface to define the shape props with the property text: string
//then we add props parameter inside const alert
// const Alert = (props: Props) => {return (<div className="alert alert-primary">Alert</div>)}
//however it is better to destructure and grab the text property
//const Alert = ({ text }: Props)
//And render it instide the div
//<div className="alert alert-primary">{text}</div>

//now back to app component

//coming back from app component(1)
//inside:- interface Props{text: string;}
//there is a special prop that all the components support, 'childern'
//so, replace text: string; with children: string;
//and change all text to children,

//lets go back to app component(2)
