import { redirect } from 'react-router-dom'
import { isAuthenticated } from "@/utils/auth.utils"

function rootLoader() {
    if (!isAuthenticated()) return redirect('/login')

    return redirect('/blogs')
}

async function loadBlogs() {
    if (!isAuthenticated()) return redirect('/login')

    const res = await fetch('/blogsData.json');
    const blogs = await res.json();

    return blogs;
}

export {
    rootLoader,
    loadBlogs,
}
