from django.contrib.auth.mixins import LoginRequiredMixin
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views import View

from webapp.models import Article, Comment, ArticleLike, CommentLike


class ArticleLikeView(LoginRequiredMixin, View):
    raise_exception = True

    def get(self, request, *args, **kwargs):
        article = get_object_or_404(Article, pk=kwargs['pk'])
        like, created = ArticleLike.objects.get_or_create(user=request.user, article=article)
        if created:
            article.like_count += 1
            article.save(update_fields=['like_count'])
        return JsonResponse({'likes': article.like_count, 'liked': True})


class ArticleUnlikeView(LoginRequiredMixin, View):
    raise_exception = True

    def get(self, request, *args, **kwargs):
        article = get_object_or_404(Article, pk=kwargs['pk'])
        deleted, _ = ArticleLike.objects.filter(user=request.user, article=article).delete()
        if deleted:
            article.like_count -= 1
            article.save(update_fields=['like_count'])
        return JsonResponse({'likes': article.like_count, 'liked': False})


class CommentLikeView(LoginRequiredMixin, View):
    raise_exception = True

    def get(self, request, *args, **kwargs):
        comment = get_object_or_404(Comment, pk=kwargs['pk'])
        like, created = CommentLike.objects.get_or_create(user=request.user, comment=comment)
        if created:
            comment.like_count += 1
            comment.save(update_fields=['like_count'])
        return JsonResponse({'likes': comment.like_count, 'liked': True})


class CommentUnlikeView(LoginRequiredMixin, View):
    raise_exception = True

    def get(self, request, *args, **kwargs):
        comment = get_object_or_404(Comment, pk=kwargs['pk'])
        deleted, _ = CommentLike.objects.filter(user=request.user, comment=comment).delete()
        if deleted:
            comment.like_count -= 1
            comment.save(update_fields=['like_count'])
        return JsonResponse({'likes': comment.like_count, 'liked': False})
