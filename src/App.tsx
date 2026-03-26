import React, { useState } from "react";
import Button from "./components/button";
import Alert from "./components/Alert";

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>My Alert</Alert>
      )}
      <Button color="primary" onClick={() => setAlertVisibility(true)}>
        My Button
      </Button>
    </div>
  );
}

export default App;

//Here is our button
//now make the text or lable dynamic
// back to button component
//came back(1)
//now add lable inside the button

//next, lets handle chick event, so go to button component(1)
//came back(2)
//an error button
//add simple inline function <Button onClick={().....}>
//Final step is to implement the color
//So add nre Props called color
//go to (2)
//what is we pass invalid color here
//it goes back and white
// so inside interface in button interface set color: string; to different values

//we we click the button, we see alert and there will be a close button, when we click it alret dissapears.
//inside function App()- <div>, lets add <Alert></Alert>
//show the alert only when button is clicked. to do that
//we need State variable in App component that determines the visibility of the alert
//we wanna render alert when the variable is true
//we use useState hook to declare State variable, we set it to false because we want initially it to hidden.
//this returns an array that we destructure into two elements, 1. alertVisible 2.setAlertVisibility
//Now we want to render the alert only when the alert is visible is true
//so we wrap <Alert> in {} and perform logical  and alertVisible and this expression
//Now when we click the button, instead of logging on something we call setAlertVisibility to true

//lets add close button to the alert
//bootstrap-> grab alert-dismissible class, and button
//paste it inside the Alert aacomponent inside <div>
//and the only thing to do is change class to className

//now when we click on this button, we should notify the app component that user has clicked on this button
// at that pont the app component set the visibilityof the alert  to false
//ehich cause the the app component and all of its childern to rerender.
//so notify parent/consumer component,  user has click
//we need to add another Props, onClose is going to be function with no parameter that returns void.
//now lets add it to const Alert=({children, onClose })
//and button onClick={onClose}
//onClose will be a function that will pass from outside from parent.
