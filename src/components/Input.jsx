import React from 'react'

export default function Input({ setText }) {

	function handleOnChange(e) {
		setText(e.target.value)
	}

	return (
		<input type="text" onChange={handleOnChange} />
	)
}
