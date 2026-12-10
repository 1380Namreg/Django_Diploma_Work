from django.views.generic import TemplateView, View, CreateView  ,ListView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.http import HttpResponseRedirect, JsonResponse
from django.contrib.auth import logout
from .forms import *
from django.core.paginator import Paginator
from django.template.loader import render_to_string
from .models import Post, Tag

class HomeView(LoginRequiredMixin, TemplateView):
    template_name = 'post_app/posts.html'


class LogoutView(View):
    def get(self, request):
        logout(request)
        return HttpResponseRedirect("/auth")


class CreatePostView(LoginRequiredMixin, CreateView):
    template_name = 'post_app/create_post.html'
    form_class = PostForm
    http_method_names = ["post"]

    def get_form_kwargs(self):
        kwargs = super().get_form_kwargs()
        kwargs["author"] = self.request.user
        return kwargs

    def form_valid(self, form):
        self.object = form.save()
        return JsonResponse({"success": True}) 
        

    def form_invalid(self, form):
        errors = {field: list(msgs) for field, msgs in form.errors.items()}
        return JsonResponse({"success": False, "errors": errors}, status=400)
    
class PostView(ListView):
    template_name = 'post_app/posts.html'
    model = Post
    context_object_name = "posts"
    paginate_by = 10
    test = "test"
    def get_context_data(self):
        context = super().get_context_data()
        context['tags'] = Tag.objects.all()[:10]
        return context
    
    def get(self, request, *args, **kwargs):
        if request.headers.get("X-Requested-With") == "XMLHttpRequest":
            page_number = request.GET.get("page", 1)
            posts = Post.objects.all()
            paginator = Paginator(posts, self.paginate_by)

            if int(page_number) > paginator.num_pages:
                return JsonResponse({"success": False})
            test = self.test
            t = test
            post_list = paginator.get_page(page_number)
            html = render_to_string(template_name = "post_app/post_list.html", context={"posts": post_list, "test": t}, request = request)

            print("gagggg")
            print(html)

            return JsonResponse({
                "success": True,
                "html": html
            })


        return super().get(request, *args, **kwargs)

class UserPostView(ListView):
    template_name = 'post_app/my_posts.html'
    model = Post
    context_object_name = "posts"
    paginate_by = 10
    test = "test"
    def get_context_data(self):
        context = super().get_context_data()
        context['tags'] = Tag.objects.all()[:10]
        return context
    
    def get(self, request, *args, **kwargs):
        if request.headers.get("X-Requested-With") == "XMLHttpRequest":
            page_number = request.GET.get("page", 1)
            posts = Post.objects.all().filter(author=request.user)
            paginator = Paginator(posts, self.paginate_by)

            if int(page_number) > paginator.num_pages:
                return JsonResponse({"success": False})
            test = self.test
            t = test
            post_list = paginator.get_page(page_number)
            html = render_to_string(template_name = "post_app/post_list.html", context={"posts": post_list, "test": t}, request = request)

            print("gagggg")
            print(html)

            return JsonResponse({
                "success": True,
                "html": html
            })


        return super().get(request, *args, **kwargs)
        