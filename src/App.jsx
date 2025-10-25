import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);

  //remove this line later
  localStorage.clear();
  const saveTolLocalStorage = (items) => {

    localStorage.setItem("todos", JSON.stringify(items));
  };

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(todoString);
      setTodos(todos);
    }
  }, []);

  const handleAdd = () => {
    if (!todo.trim()) return;
    const newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
    setTodos(newTodos);
    setTodo("");
    saveTolLocalStorage(newTodos);
  };

  const handleDelete = (e, id) => {
    const newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveTolLocalStorage(newTodos);
  };

  const handleEdit = (e, id) => {
    const t = todos.find(i => i.id === id);
    setTodo(t.todo);
    const newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveTolLocalStorage(newTodos);
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckBox = (e, id) => {
    const index = todos.findIndex(item => item.id === id);
    const newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveTolLocalStorage(newTodos);
  };

  const toggleFinished = (e) => {
    setShowFinished(!showFinished)
  };



  return (
    <>
      <Navbar />
      <div className="mx-3 md : bg-violet-200 container md : mx-auto my-5 rounded-xl p-5 min-h-[80vh] md :  w-1/2">

        <div className="addTodo flex-col gap-4">
          <h1 className='font-bold text-center text-xl'>i-Task : you personal task manager</h1>
          <h2 className='text-lg font-bold'>Add a todo</h2>
          <input
            onChange={handleChange}
            value={todo}
            className="bg-white rounded-xl w-1/2"
            type="text"
          />
          <button
            onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 mx-6 px-3 py-1 rounded-xl text-white text-sm font-bold'>save
          </button>
        </div>

        <input type="checkbox" onClick={toggleFinished} checked={showFinished} id="" /> Show Finished Tasks

        <h2 className='text-lg font-bold mt-5'>Your Todos</h2>

        <div className="todos ">
          {todos.length === 0 && <div className='m-5'>No todos to display</div>}

          {todos
            .sort((a, b) => a.isCompleted - b.isCompleted) // incomplete first
            .map(item => (
              (!showFinished && item.isCompleted) ? null : (
                <div
                  key={item.id}
                  className={`todo flex flex-wrap justify-between items-start w-full md:w-2/3 bg-white rounded-xl p-3 my-3 shadow-sm transition-all ${item.isCompleted ? "opacity-60" : "opacity-100"
                    }`}
                >
                  <div className="flex items-start gap-3 w-full md:w-[70%]">
                    <input
                      onChange={(e) => handleCheckBox(e, item.id)}
                      checked={item.isCompleted}
                      type="checkbox"
                      className="mt-1"
                    />
                    <div
                      className={`${item.isCompleted ? "line-through text-gray-500" : "text-black"} break-words whitespace-normal max-w-full`}
                    >
                      {item.todo}
                    </div>
                  </div>

                  <div className='flex gap-2 mt-2 md:mt-0'>
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className='bg-violet-800 hover:bg-violet-950 px-3 py-1 rounded-xl text-white text-sm font-bold'>
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className='bg-violet-800 hover:bg-violet-950 px-3 py-1 rounded-xl text-white text-sm font-bold'>
                      <MdDeleteForever />
                    </button>
                  </div>
                </div>
              )
            ))}

        </div>
      </div>
    </>
  );
}

export default App;
