import "./computerText.css";
import { useState } from "react";

const ComputerText = () => {
  const [innerText, setinnerText] = useState("");

  //   var i = 0;
  //   var txt = "Lorem ipsum typing effect!"; /* The text */
  //   var speed = 50; /* The speed/duration of the effect in milliseconds */

  //   function typeWriter() {
  //     if (i < txt.length) {
  //       document.getElementById("demo").innerHTML += txt.charAt(i);
  //       i++;
  //       setTimeout(typeWriter, speed);
  //     }
  //   }

  const computerText =
    "Cyberspace. A consensual hallucination experienced daily by billions of legitimate operators, in every nation, by children being taught mathematical concepts... A graphic representation of data abstracted from banks of every computer in the human system. Unthinkable complexity. Lines of light ranged in the nonspace of the mind, clusters and constellations of data. Like city lights, receding... ― William Gibson, Neuromancer";

  // for(var i = 0; i < computerText.length; i++) {

  // }

  return (
    <div className="terminal">
      <div className="screen">{computerText}</div>
      <button onClick={() => setinnerText(innerText + 1)}>Clicked</button>
    </div>
  );
};

export default ComputerText;
