async function loadBlogs() {
    const res = await fetch('/blogsData.json');
    const blogs = await res.json();

    return blogs;
}

export {
    loadBlogs
}
