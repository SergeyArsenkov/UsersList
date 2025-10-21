import React, { useEffect, useState } from "react"
import "./index.scss"
import { Success } from "./components/Success"
import { Users } from "./components/Users"

// Тут список пользователей: https://reqres.in/api/users

function App() {
	const [users, setUsers] = useState([])
	const [isLoading, setLoading] = useState(true)
	const [succes, setSucces] = useState(false)
	const [searchValue, setSearchValue] = useState("")
	const [invites, setInvites] = useState([])

	useEffect(() => {
		fetch("https://reqres.in/api/users", {
			method: "GET",
			headers: { "x-api-key": "reqres-free-v1" },
		})
			.then(res => res.json())
			.then(json => {
				setUsers(json.data)
			})
			.catch(error => {
				console.warn(error)
				alert("An error ucursed trying to read users")
			})
			.finally(() => setLoading(false))
	}, [])

	const onChangeSearchValue = event => {
		setSearchValue(event.target.value)
	}

	const onClickInvite = id => {
		if (invites.includes(id)) {
			setInvites(prev => prev.filter(_id => _id !== id))
		} else {
			setInvites(prev => [...prev, id])
		}
	}

	const onClickSendInvites = () => {
		setSucces(true)
	}

	return (
		<div className="App">
			{succes ? (
				<Success count={invites.length} />
			) : (
				<Users
					onChangeSearchValue={onChangeSearchValue}
					searchValue={searchValue}
					items={users}
					isLoading={isLoading}
					invites={invites}
					onClickInvite={onClickInvite}
					onClickSendInvites={onClickSendInvites}
				/>
			)}
		</div>
	)
}

export default App
