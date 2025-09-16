import { use } from "react"
import User from "./use"

export default function Users({fetchUsers}) {
    const users = use(fetchUsers)
    return(
        <div className="card">
            <h3>users: {users.length}</h3>
                {
                    users.map(user => <User user = {user}></User>)
                }
        </div>
    )
}