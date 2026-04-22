import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'
import Nav from './components/Nav'
import Input from './components/Input'
import Output from './components/Output'

function App() {

	// state variable
	//   value,  setFx        hook(initialValue)
	let [total, setTotal] = useState(0)
	// stateFx is always named setNameOfVariable
	console.log(total)

	// ! NEVER mutate state directly
	let [navLinks, setNavLinks] = useState({
		LinkedIN: "https://linkedin.com/in/mrpndev",
		Google: "https://google.com",
		React: "https://react.dev"
	})

	// this function grabs the initial value of state
	// it spreads the initial value
	// it replaces the property with something new
	function handleUpdateOfState() {
		setNavLinks(prevValue => ({
			...prevValue,
			["LinkedIN"]: text
		}))
	}


	let [text, setText] = useState("")

	return (
		<>
			<Nav links={navLinks} />
			{/* property={value} of the prop */}
			<Counter count={total} title={"Counter App"} setTotal={setTotal}/>
			<div className='input-container'>
				<Input setText={setText} />
				<Output text={text}/>
			</div>
			<button onClick={handleUpdateOfState}>Click me</button>
		</>
	)
}

export default App


/* 
	? Props
	* property for short
	* look like attributes in an HTML element
	* they allow us to pass data instead of having string values
	* it is an object
	* props syntax:
		* <Count prop={ valuePassed }/>
	* this value can be accessed in the child component
	* it is accessed by passing 'props' into function component's argument
	! props can only be passed from parent to child, not vice versa
	? props can be passed from child to parent by encapsulating props in a state


	? State
	* a way for our react application to store data and watch it for any changes
	* when a change occurs, a re-render will trigger
	* state is watched by a useState hook
	* hook is a function in React responsible for tracking

*/