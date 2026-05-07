import Header from "./Header";
import Footer from "./Footer";

export default function App(){
  return(
    <div>
      <Header />
      <h1>Main Content{2+1}</h1>
      <Footer />
    </div>
  )
}
// export default App;
// import React from 'react';
// function App(){
//   return React.createElement(
//     'div',
//     null,
//     React.createElement('h1', null, 'Hello ', 2+1)
//   )
// }
// export default App;