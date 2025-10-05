import React, { useState } from 'react';
import Card from './components/Card';
import Progress from "c:/Users/N'TIC/Desktop/project5/second-react-app/src/components/progress";

const App = () => {

  const questionsList = [
    'What is React, and why is it used?',
    'What is the Virtual DOM?',
    'What are React Hooks?',
    'What is React reconciliation, and how does React determine what to update in the DOM?']

  const answersList = [
    'React is a JavaScript library developed by Facebook for building user interfaces. It allows developers to create reusable UI components, manage the state of an application, and efficiently update and render components when data changes.',
    'The Virtual DOM (VDOM) is a lightweight in-memory representation of the real DOM. React uses it to improve performance.',
    'React Hooks are functions that let you use state and lifecycle features in functional components.',
    'Reconciliation is the process React uses to compare the new virtual DOM tree with the previous one and determine the minimum set of changes needed to update the actual DOM efficiently.'];

  const [count, setCount] = useState(0);

  const question = questionsList[count];
  const answer = answersList[count];

  return ( 
    <main className='container flex flex-col justify-center items-center my-20'>
      <h1>Flash Cards</h1>
      <Progress count= {count}/>
      <Card question= {question} answer = {answer} count= {count} setCount = {setCount}/>
    </main>
   );
}
 
export default App;