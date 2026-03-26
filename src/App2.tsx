import Alert from "./components/Alert";

const App = () => {
  return (
    <div>
      <Alert>
        Hello <span>World</span>
      </Alert>
    </div>
  );
};

export default App;

//back to app component
//now add text property inside Alert
//<Alert text="Hello World" />
//but there is a problem like if the text is too long and it looks ugly and difficult to manage so lets change it to
// so we are sending text as a child component
//<div><Alert>Hello World"</Alert></div>
//now, lets go back to alert component(1)

//coming back from alert componenr(2)
//lets pass html  content inside Alert
//<div><Alert>Hello <span>World</span></Alert></div>;
//there is a error because back to the alert component we have set
//interface Props {children: string;} and <span> is different than string
//so,we need to change it from string to ReactNode
//tHATS HOW WE send html content to alert component.
