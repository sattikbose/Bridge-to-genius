"use client";

import { useEffect, useState } from "react";
import { createTodo, deleteTodo, getAllTodos } from "./FirebaseFunctions";
import GlobalNoDataFound from "./GlobalNoDataFound";
import LoadingSkeleton from "./LoadingSkeleton";
import Swal from "sweetalert2";
import { useSearchParams } from "next/navigation";

const TodoModal = () => {
  const searchParams = useSearchParams();
  const cId = searchParams.get("cId");
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [user, setUser] = useState("");

  const fetchTodos = async (currentUser) => {
    setLoading(true);
    try {
      const allTodos = await getAllTodos();
      if (allTodos && allTodos.data) {
        const userTodos = allTodos.data
          .filter(
            (todoItem) =>
              todoItem.CreatedBy === currentUser && todoItem.ClassId === cId
          )
          .sort((a, b) => b.CreatedAt.seconds - a.CreatedAt.seconds);
        setTodos(userTodos);
      } else {
        console.log("Failed to fetch todos or no todos found");
      }
    } catch (err) {
      console.error("Error fetching todos:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const todoItemExists = todos.some(
        (todoItem) =>
          todoItem.Todo.toLowerCase() === todo.toLowerCase() &&
          todoItem.ClassId.toLowerCase() === cId.toLowerCase() &&
          todoItem.CreatedBy.toLowerCase() === user.toLowerCase()
      );
      if (todoItemExists) {
        Swal.fire(
          "Todo Exists!",
          "A Todo With This Same Data Already Exists. Please Create Another Todo To Continue...",
          "error"
        );
        return;
      }
      const response = await createTodo(todo, user, cId);
      if (response.data) {
        Swal.fire(
          "Todo Created Successfully!",
          "Continue Adding More Todos...",
          "success"
        );
        fetchTodos(user); // Fetch todos again to update the list
      } else {
        Swal.fire(
          "We Were Unable To Create This Todo!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setCreating(false);
      setTodo("");
    }
  };

  const handleDelete = async (todoId) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You Won't Be Able To Revert This!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Delete It!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteTodoCall(todoId);
      }
    });
  };

  const deleteTodoCall = async (todoId) => {
    const response = await deleteTodo(todoId);
    if (response.error) {
      Swal.fire("Failed To Delete This Todo!", "Please Try Again.", "error");
    } else {
      Swal.fire("Todo Deleted Successfully!", "Taking You Back.", "success");
      fetchTodos(user); // Pass user to fetchTodos
    }
  };

  useEffect(() => {
    const currentUser = localStorage.getItem("Email");
    setUser(currentUser);
    if (currentUser) {
      fetchTodos(currentUser);
    }
  }, []);

  return (
    <div>
      <form className="row align-items-center" onSubmit={handleSubmit}>
        <div className="col-10">
          <div className="input-group-lg">
            <input
              type="text"
              className="form-control"
              placeholder="Read Reports"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="col-2">
          <button
            type="submit"
            className="btn btn-outline-success"
            disabled={creating}
          >
            <i className="bi bi-plus-circle-fill fs-4"></i>
          </button>
        </div>
      </form>
      {/* Todo Box To Show Todos */}
      <div className="todo-box shadow-lg rounded p-2">
        {loading ? (
          <LoadingSkeleton />
        ) : todos.length === 0 ? (
          <GlobalNoDataFound missingItem="Todo" />
        ) : (
          todos.map((todoC, index) => (
            <center key={index}>
              <div className="card text-bg-info mb-3 w-75 text-justify">
                <div className="card-header">Todo-{todos.length - index}</div>
                <div className="card-body">
                  <h5 className="card-title text-capitalize">{todoC.Todo}</h5>
                  <button
                    className="btn btn-danger shadow-lg"
                    onClick={() => handleDelete(todoC.id)}
                  >
                    <i className="bi bi-trash3-fill"></i>
                  </button>
                </div>
              </div>
            </center>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoModal;
