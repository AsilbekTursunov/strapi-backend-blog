export default {
  routes: [
    {
      method: 'DELETE',
      path: '/blogs/slug/:slug',
      handler: 'blog.deleteBySlug',
      config: {
        auth: false, // agar faqat authenticated bo‘lishi kerak bo‘lsa -> true qilasan
      },
    },
  ],
};
