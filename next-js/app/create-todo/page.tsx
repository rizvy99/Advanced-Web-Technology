
"use client"

import axios from "axios"
import { useState } from "react"
import TodoResponse from "@/components/TodoResponse"

interface Todo {
    userId: number,
    id: number,
    title: string,
    completed: boolean,
}

interface FormData {
    userId: string,
    title: string,
    completed: boolean,
}

interface ErrorData {
    userId?: string,
    title?: string,
}

export default function CreateTodo() {

    let [formData, setFormData] = useState<FormData>({
        userId: "",
        title: "",
        completed: false,
    })

    let [errorData, setErrorData] = useState<ErrorData>({})

    let [response, setResponse] = useState<Todo | null>(null)

    let [successMsg, setSuccessMsg] = useState<string>("")
    let [errorMsg, setErrorMsg] = useState<string>("")

    const Validate = () => {

        const errorObj: ErrorData = {}

        if (formData.userId.trim().length == 0) {
            errorObj.userId = "User ID requires"
        }
        else if (
            !Number.isFinite(Number(formData.userId)) ||
            Number(formData.userId) <= 0
        ) {
            errorObj.userId = "User ID must be a positive number"
        }

        if (formData.title.trim().length == 0) {
            errorObj.title = "Title requires"
        }
        else if (formData.title.trim().length < 3) {
            errorObj.title = "Title cannot be less than 3 characters"
        }

        setErrorData(errorObj)

        return Object.keys(errorObj).length === 0

    }

    const passData = async () => {

        try {

            let result = await axios.post<Todo>(
                "https://jsonplaceholder.typicode.com/todos",
                {
                    userId: Number(formData.userId),
                    title: formData.title.trim(),
                    completed: formData.completed,
                }
            )

            console.log(result.data)

            setResponse(result.data)

            setSuccessMsg("Todo Created Successfully")
            setErrorMsg("")

            setFormData({
                userId: "",
                title: "",
                completed: false,
            })

        }
        catch (error) {

            if (axios.isAxiosError(error)) {
                setErrorMsg(
                    error.response?.data?.message || error.message
                )
            }
            else {
                setErrorMsg("Something went wrong")
            }

            setSuccessMsg("")
            setResponse(null)

        }

    }

    return (
        <div>

            <h1>
                Create Todo
            </h1>

            <form onSubmit={(e) => {

                e.preventDefault()

                if (Validate()) {
                    passData()
                }

            }}>

                <label>
                    User ID:
                </label>

                <input
                    type="number"
                    value={formData.userId}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            userId: e.target.value,
                        })
                    }}
                />

                <br />

                <span>
                    {
                        (errorData.userId) ?
                            (<p>{errorData.userId}</p>) :
                            (<p></p>)
                    }
                </span>

                <br />

                <label>
                    Title:
                </label>

                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            title: e.target.value,
                        })
                    }}
                />

                <br />

                <span>
                    {
                        (errorData.title) ?
                            (<p>{errorData.title}</p>) :
                            (<p></p>)
                    }
                </span>

                <br />

                <label>
                    Completed:
                </label>

                <input
                    type="checkbox"
                    checked={formData.completed}
                    onChange={(e) => {
                        setFormData({
                            ...formData,
                            completed: e.target.checked,
                        })
                    }}
                />

                <br />

                <input type="submit" value="Submit" />

            </form>

            <div>

                <span>
                    {
                        (successMsg.trim().length > 0) ?
                            (successMsg) : ("")
                    }
                </span>

                <span>
                    {
                        (errorMsg) ?
                            (errorMsg) : ("")
                    }
                </span>

            </div>

            <TodoResponse
                response={response}
                error={errorMsg}
            />

        </div>
    )

}
