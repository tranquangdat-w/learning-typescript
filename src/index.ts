let hello: string = "hello world"

interface User {
  name: string,
  id: number
}

const user: User = {
  name: "test",
  id: 1
}

const getHello = (sender: string): User => {
  return { name: `hello ${sender}`, id: 1 }
}

console.log(getHello("dat dep trai"))

console.log(user)
