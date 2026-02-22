import { createBrowserRouter as Router } from "react-router-dom";
import { loadBlogs } from "@/utils/loader.utils";

import RootLayout from "@/layouts/rootLayout";
import Login from "@/pages/Login";
import BlogsLayout from '@/layouts/blogsLayout'
import Blogs from "@/pages/Blogs";
import Blog from "@/pages/Blog";
import NotFound from "@/pages/NotFound";

import { rootLoader } from '@/utils/loader.utils'
import { loginAction } from '@/utils/actions.utils'

const routes = [
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        loader: rootLoader,
      },
      {
        id: 'blogs',
        path: 'blogs',
        loader: loadBlogs,
        Component: BlogsLayout,
        children: [
          {
            index: true,
            Component: Blogs,
          },
          {
            path: ":blogId",
            Component: Blog,
          },
        ],
      },
      {
        path: "login",
        Component: Login,
        action: loginAction,
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
];

const router = Router(routes);

export default router;
