from django.urls import path

from api.views import get_token_view

app_name = 'api'

urlpatterns = [
    path('get-token/', get_token_view, name='get_token'),
]
