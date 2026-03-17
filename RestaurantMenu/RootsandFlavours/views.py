from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from .models import Feedback


def home(request):
    return render(request, "home.html")


def menu(request):
    return render(request, "menu.html")


def signup(request):
    if request.method == "POST":
        username = request.POST.get("username")
        email = request.POST.get("email")
        password1 = request.POST.get("password1")
        password2 = request.POST.get("password2")

        if password1 != password2:
            messages.error(request, "Passwords do not match")
            return redirect("home")

        if User.objects.filter(username=username).exists():
            messages.error(request, "Username already exists")
            return redirect("home")

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password1
        )
        # user.save() is called internally by create_superuser
        
        # Auto-login after signup
        login(request, user)
        messages.success(request, f"Welcome {username}! Your account was created successfully.")
        return redirect("home")

    return redirect("home")

def login_user(request):
    if request.method == "POST":
        username = request.POST.get("username")
        password = request.POST.get("password")

        user = authenticate(request, username=username, password=password)

        if user is not None:
            login(request, user)
            messages.success(request, f"Welcome back, {username}!")
            return redirect("home")
        else:
            messages.error(request, "Invalid username or password")
            return redirect("home")

    return redirect("home")

def logout_user(request):
    logout(request)
    messages.info(request, "Logged out successfully.")
    return redirect("home")

@login_required
def submit_feedback(request):
    if request.method == "POST":
        emotion = request.POST.get("emotion")
        if emotion:
            Feedback.objects.create(user=request.user, emotion=emotion)
            messages.success(request, "Thank you for sharing your emotions with us!")
    return redirect("home")