from django.urls import path

from main_post_app.views import MainView



urlpatterns = [
    path('main/', MainView.as_view(), name='main'),
]