import Counter from "./components/Counter"
import Form from "./components/Form"
import UserProfile from "./components/UserProfile"

const App = () => {
  const username = "John Doe"
  const num1 = 10
  const num2 = 20

  return (
    <div>
      {/* <h1>React JS</h1>
      <p>The username is {username}.</p>
      <p>
        The sum of {num1} and {num2} is {num1 + num2}.
      </p>

      <UserProfile name="John Doe" age={24} address="ktm" />
      <UserProfile name="Alice" age={25} address="btk" />
      <UserProfile name="Ram Sharma" age={22} address="lalitpur" /> */}

      {/* <Counter /> */}
      <Form />
    </div>
  )
}

export default App