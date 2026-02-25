import { useState } from "react";

const useAppState = () => {
  const [count, setCount] = useState(0);
  return { count, setCount };
};

const Main = ({ count, add, resetComponent }) => {
  console.log("renderMain");
  return (
    <div style={{ padding: 10 }}>
      <p>{count}</p>
      <button onClick={add}>Add</button>
      <div>{resetComponent}</div>
    </div>
  );
};
const ResetComponent = ({ reset }) => {
  console.log("renderReset");
  return <button onClick={reset}>Reset</button>;
};

export default function App() {
  const { count, setCount } = useAppState();

  const addCount = () => setCount((prev) => prev + 1);

  const reset = () => setCount(0);

  console.log("renderApp");

  return (
    <Main
      count={count}
      add={addCount}
      resetComponent={<ResetComponent reset={reset} />}
    />
  );
}
