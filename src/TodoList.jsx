import { useState } from "react"
import { TodoItem } from "./TodoItem"

export function TodoList(props) {
    console.log(props.todos)
    return(
    <ul className="list">
       {props.todos.length === 0 && "No todos"}
        {props.todos.map(todo => {
            return (<TodoItem id={todo.id} completed={todo.completed} title={todo.title} key={todo.id} toggleTodo={props.toggleTodo} deleteTodo={props.deleteTodo} />)
        })}
      </ul>)
}