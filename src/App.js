import React, { Children } from 'react';
import themeing from './dog.jpeg';

function App() {
  const message = "Hello,JSX works";
  const paragraph ="hello,react";
  const PI =3.14159;
  const description = `The value of PI is approximately ${PI}`;
  const theme = <img src= {themeing} alt="theme for website" /> ;
  const hello = (props) => {
    return <div> {Children.props}</div>;
  };
  
  return (
    <div>
    <div>
      <h1>{message}</h1> 
     <p>{paragraph}</p>
     <p>{description}</p>
     {theme}
    </div>
    <hello></hello>
    </div>
  );
  
}

export default App;
