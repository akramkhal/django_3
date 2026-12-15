from django.contrib import admin
from webapp.models import Article, Comment, ArticleLike, CommentLike

admin.site.register(Comment)
admin.site.register(ArticleLike)
admin.site.register(CommentLike)


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'content')
    # list_filter = ('author',)
    search_fields = ('title', 'content')
    fields = ('id', 'title', 'content', 'status', 'like_count', 'created_at', 'updated_at')
    readonly_fields = ('id', 'like_count', 'created_at', 'updated_at')
