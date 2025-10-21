export async function getUsers() {
	const response = await fetch("https://reqres.in/api/users", {
		method: "GET",
		headers: {
			"x-api-key": "reqres-free-v1",
		},
	})

	if (!response.ok) {
		throw new Error(`Ошибка: ${response.status}`)
	}

	const data = await response.json() // ← вот здесь читаем тело
	return data
}
