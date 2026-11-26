from django.shortcuts import render
from django.views.generic import TemplateView
from django.contrib.auth.mixins import LoginRequiredMixin

# Create your views here.


class MainView(LoginRequiredMixin, TemplateView):
    template_name = "main_post_app.html"