import { useState } from "react";

export default function Login() {
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const handleEmailChange = (e) =>{
        setEmail(e.target.value)
    }

    const handlePasswdChange = (e) => {
        setPassword(e.target.value)
    }

    const handleFormSubmit = (e)=>{
        e.preventdefault()
        const form = {email,password}
        alert(JSON.stringify(form))
    }
    return <div className="d-flex justify-content-center mt-5">
    <div className="border border-black rounded p-4">

        <form onSubmit={handleFormSubmit}>

            <h3 className="text-center mb-4">Login</h3>

            <div className="mb-3">
                <label className="form-label">
                    Email:
                </label>
                <input
                    onChange={handleEmailChange}
                    type="email"
                    className="form-control"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Password:
                </label>
                <input
                    onChange={handlePasswdChange}
                    type="password"
                    className="form-control"
                />
            </div>

            <div className="text-center">
                <input
                    type="submit"
                    value="Sign In"
                    className="btn btn-primary"
                />
            </div>

        </form>
    </div>
</div>
}