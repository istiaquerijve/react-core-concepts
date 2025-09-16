export default function User({user}) {
    console.log(user);
    const {name, email, phone} = user
    
    return(
        <div className="card">
            <h4>name: {name}</h4>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
        </div>
    )
}