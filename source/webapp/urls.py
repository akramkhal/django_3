from django.urls import path
from webapp.views import IndexView, ArticleCreateView, ArticleView, ArticleUpdateView, ArticleDeleteView, \
    CommentCreateView, CommentUpdateView, CommentDeleteView, ArticleLikeView, ArticleUnlikeView, CommentLikeView, \
    CommentUnlikeView
from webapp.views.article_views import TestView

app_name = 'webapp'

urlpatterns = [
    path('', IndexView.as_view(), name='article_list'),
    path('article/add/', ArticleCreateView.as_view(), name='article_create'),
    path('article/<int:pk>/', ArticleView.as_view(), name='article_view'),
    path('article/<int:pk>/update/', ArticleUpdateView.as_view(), name='article_update'),
    path('article/<int:pk>/delete/', ArticleDeleteView.as_view(), name='article_delete'),
    path('article/<int:pk>/comment/add/', CommentCreateView.as_view(), name='comment_create'),
    path("comment/<int:pk>/update/", CommentUpdateView.as_view(), name="comment_update"),
    path("comment/<int:pk>/delete/", CommentDeleteView.as_view(), name="comment_delete"),
    path('article/<int:pk>/test/', TestView.as_view(), name='test'),
    path('article/<int:pk>/like/', ArticleLikeView.as_view(), name='article_like'),
    path('article/<int:pk>/unlike/', ArticleUnlikeView.as_view(), name='article_unlike'),
    path('comment/<int:pk>/like/', CommentLikeView.as_view(), name='comment_like'),
    path('comment/<int:pk>/unlike/', CommentUnlikeView.as_view(), name='comment_unlike'),
]
