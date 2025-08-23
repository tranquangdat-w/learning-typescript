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

class UserAccount {
  name: string
  id: number
  constructor(name: string, id: number) {
    this.id = id
    this.name = name
  }
}

const user1: User = new UserAccount("dat", 1)

type deptrai = true | false

type xinhgai = "giang" | "huyen" | "nhi"

const test: deptrai = true

const xinh: xinhgai = "giang"

const diffTypeVar: string | boolean = true

if (typeof diffTypeVar === 'boolean') {
  console.log("boolean checke")
}

interface Packpack<Type> {
  add: (obj: Type) => void
  get: () => Type
}

const helloworld: Packpack<string> = {
  add(obj) {
    console.log(obj)
  },
  get() {
    return "hello"
  },
}

interface Point {
  x: number,
  y: number
}

const logPoint = (point: Point) => {
  console.log(`x: ${point.x}, ${point.y}`)
}

const point = { x: 3, y: 4, z: 10 }

logPoint(point)

