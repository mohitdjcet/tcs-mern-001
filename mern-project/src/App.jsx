//condition && condition

import { useState } from "react"

function App(){
  // const showMsg = true;
  const [show,setShow] = useState(true)

  return(
    <div>
      {/* {showMsg && <h2>Hello React</h2>} */}
      <button onClick={()=> setShow(!show)}>Toggle Msg</button>
      {
        show && <p>New Notification</p>
      }
    </div>
  )
}
export default App