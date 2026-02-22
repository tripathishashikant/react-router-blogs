import { redirect } from 'react-router-dom'
import { setUserToken } from "@/utils/auth.utils"

export async function loginAction({ request }) {
    const formData = await request.formData()
    const username = formData.get('username')
    const pass = formData.get('password')

    if (username === 'admin' && pass === '123') {
        setUserToken()
        
        return redirect('/blogs')
    }

    return { error: 'Username and password combination incorrect.' }
}