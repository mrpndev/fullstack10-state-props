import React from 'react'

export default function Output({ text }) {
	console.log("THIS IS THE OUTPUT",text)
	return (
		<div>
			<h1>{text}</h1>
		</div>
	)
}
