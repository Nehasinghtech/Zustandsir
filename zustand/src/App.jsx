// import { useState } from "react";
import { useMyStore } from "./Store/store";
function App() {
  let data = useMyStore((state) => state.data);
  let setdata = useMyStore((state) => state.update);
  console.log(typeof data, typeof setdata);
  return (
    <>
      <h1>Data:{data}</h1>
      <button onClick={() => setdata(data + 1)}>update</button>
      <h1>hello</h1>
    </>
  );
}
export default App;
