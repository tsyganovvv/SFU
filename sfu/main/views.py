from django.shortcuts import render

# Create your views here.

def index(request):
    return render(request=request,
                  template_name='main/index.html')

def profile(request):
    return render(request=request,
                  template_name='main/profile.html')