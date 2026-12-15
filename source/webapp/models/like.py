from django.contrib.auth import get_user_model
from django.db import models


class ArticleLike(models.Model):
    user = models.ForeignKey(get_user_model(), related_name='article_likes', on_delete=models.CASCADE,
                             verbose_name='Пользователь')
    article = models.ForeignKey('webapp.Article', related_name='likes', on_delete=models.CASCADE,
                                verbose_name='Статья')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")

    def __str__(self):
        return f'{self.user} - {self.article}'

    class Meta:
        verbose_name = 'Лайк статьи'
        verbose_name_plural = 'Лайки статей'
        constraints = [
            models.UniqueConstraint(fields=['user', 'article'], name='unique_article_like'),
        ]


class CommentLike(models.Model):
    user = models.ForeignKey(get_user_model(), related_name='comment_likes', on_delete=models.CASCADE,
                             verbose_name='Пользователь')
    comment = models.ForeignKey('webapp.Comment', related_name='likes', on_delete=models.CASCADE,
                                verbose_name='Комментарий')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")

    def __str__(self):
        return f'{self.user} - {self.comment}'

    class Meta:
        verbose_name = 'Лайк комментария'
        verbose_name_plural = 'Лайки комментариев'
        constraints = [
            models.UniqueConstraint(fields=['user', 'comment'], name='unique_comment_like'),
        ]
