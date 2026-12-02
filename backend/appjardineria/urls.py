from django.urls import path 

from appjardineria import views
appjardineria_urlpatterns = [
    path('login/',views.login_view, name='login'),
    path('registro/', views.registro_views, name='registro'),
    path('logout/',views.logout_view, name='logout'),
]