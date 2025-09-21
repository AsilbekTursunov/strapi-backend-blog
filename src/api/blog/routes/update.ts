export default {
  routes: [
    {
      method: 'PUT',
      path: '/blogs/slug/:slug',
      handler: 'blog.updateBlogBySlug',
    },
  ],
};