/**
 * blog controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::blog.blog', ({ strapi }) => ({
  async deleteBySlug(ctx) {
    const { slug } = ctx.params;

    // slug bo‘yicha blogni topamiz
    const entry = await strapi.db.query('api::blog.blog').findOne({
      where: { slug },
    });

    if (!entry) {
      return ctx.notFound('Blog not found');
    }

    // blogni id orqali o‘chiramiz
    await strapi.db.query('api::blog.blog').delete({
      where: { slug },
    });

    ctx.body = { message: 'Blog deleted successfully' };
  },
  async updateBlogBySlug(ctx) {
    const { slug } = ctx.params;

    // slug bo‘yicha blogni topamiz
    const entry = await strapi.db.query('api::blog.blog').findOne({
      where: { slug },
    });
    console.log(entry);
    console.log(ctx.request.body);

    if (!entry) {
      return ctx.notFound('Blog not found');
    }

    // blogni yangilaymiz
    await strapi.db.query('api::blog.blog').update({
      where: { slug },
      data: ctx.request.body,
    });

    ctx.body = { message: 'Blog updated successfully' };
  },
})); 
