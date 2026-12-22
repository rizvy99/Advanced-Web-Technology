
interface Todo {
    userId: number,
    id: number,
    title: string,
    completed: boolean,
}

interface TodoResponseProps {
    response: Todo | null,
    error: string | null,
}

export default function TodoResponse({
    response,
    error
}: TodoResponseProps) {

    if (error) {
        return (
            <div>
                <h2>Error!</h2>
                <p>{error}</p>
            </div>
        )
    }

    if (response) {
        return (
            <div>
                <h2>Todo Response</h2>

                <p>ID: {response.id}</p>
                <p>User ID: {response.userId}</p>
                <p>Title: {response.title}</p>

                <p>
                    Completed:
                    {response.completed ? "Completed" : "Pending"}
                </p>
            </div>
        )
    }

    return null

}
