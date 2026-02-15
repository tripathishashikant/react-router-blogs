import { createBrowserRouter } from "react-router";
import { loadBlogs } from "./loader.helper"

import Home from './Home'
import About from './About'
import Blogs from './Blogs'
import Blog from './Blog'
import NotFound from './NotFound'

const router = createBrowserRouter([
    {
        path: "/",
        Component: Home,
    },
    {
        path: "about",
        Component: About,
    },
    {
        id: "blogs",
        path: 'blogs',
        loader: loadBlogs,
        children: [
            {
                index: true,
                Component: Blogs,
            },
            {
                path: ":blogId",
                Component: Blog,
            }
        ]
    },
    {
        path: "*",
        Component: NotFound,
    },

])

export default router;