import { deleteTodo } from "../../businessLogic/todos.mjs"

export function handler(event) {
  const todoId = event.pathParameters.todoId

  // TODO: Remove a TODO item by id
  const userId = getUserId(event)

  await deleteTodo(userId, todoId)
    return {
    statusCode: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials':true
    }
  
}
}

