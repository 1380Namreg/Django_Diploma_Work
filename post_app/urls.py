from django.urls import path

from post_app.views import PostView , LogoutView, CreatePostView, UserPostView



urlpatterns = [
    path('posts/', PostView.as_view(), name='post'),
    path('logout/', LogoutView.as_view(), name = 'logout'),
    path("create/", CreatePostView.as_view(), name = "create_post"),
    path('my-posts/', UserPostView.as_view(), name='my_posts'),
]