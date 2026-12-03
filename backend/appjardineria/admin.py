from django.contrib import admin

from appjardineria.models import Flor

# Register your models here.
@admin.register(Flor)
class FlorAdmin(admin.ModelAdmin):
    list_display = ('id', 'nombre', 'especie', 'stock', 'estado', 'color', 'actualizado')
    search_fields = ('nombre', 'especie', 'color')
    list_filter = ('estado',)
