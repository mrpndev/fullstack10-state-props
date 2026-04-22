import React from 'react'

// pass the props argument into the component
function Counter(props) {
	// props becomes an object of values you passed

	// render
	return (
		<div className='counter-container'>
			{/* event listener which takes a callback */}
			{/* setTotal is a function used to change the initial state of the value */}
			<button onClick={() => props.setTotal(props.count + 1)}>+</button>
			{/* access the values from the props object */}
			<span>{props.count}</span>
			<button onClick={() => props.setTotal((props.count ? props.count - 1 : 0))}>-</button>
		</div>
	)
}

export default Counter