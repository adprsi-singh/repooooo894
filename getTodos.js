export function handler(event) {
  // TODO: Get all TODO items for a current user
    const userId = getUserId(event)
  
    const items = await createTodo(userId)
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Credentials':true
      },
      body: JSON.stringify({
        items
      })
    }
 
}
