from django.views.generic import TemplateView, View, CreateView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.http import HttpResponseRedirect, JsonResponse
from django.contrib.auth import logout
from .forms import *


class HomeView(LoginRequiredMixin, TemplateView):
    template_name = 'post_app/home.html'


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