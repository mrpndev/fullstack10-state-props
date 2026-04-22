import React from 'react'

export default function Nav({ links }) {
	console.log(links)
	return (
		<nav>
			<a href={links.Google}>{Object.keys(links)[1]}</a>
			<a href={links.React}>React</a>
			<a href={links.LinkedIN}>LinkedIn</a>
		</nav>
	)
}
