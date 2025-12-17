
import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import TodoItems from "./component/TodoItems";
import AddTodo from "./component/AddTodo";
import { TodoProvider } from "./store/Todo-items";
import WelcomeMessage from "./component/WelcomeMessage";

function App() {
  return (
    <TodoProvider>
      <div className="container">
        <h1>Todo List</h1>
        <WelcomeMessage />
        <AddTodo />
        <TodoItems />
      </div>
    </TodoProvider>
  );
}

export default App;
