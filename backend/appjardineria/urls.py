from django.urls import path 

from appjardineria import views
appjardineria_urlpatterns = [
    path('login/',views.login_view, name='login'),
    path('registro/', views.registro_views, name='registro'),
    path('logout/',views.logout_view, name='logout'),
    path('flores/',views.flores_lista_crear, name='flores_lista_crear'),
    path('flores/<int:pk>/',views.flor_detalle, name='flor_detalle'),
]