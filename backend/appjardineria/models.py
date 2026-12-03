from django.db import models

# Create your models here.

#Modelo Flores
class Flor(models.Model):
    nombre = models.CharField(max_length=100, null=False, blank=False)
    especie = models.CharField(max_length=100, null=True, blank=True)
    stock = models.IntegerField(null=True, blank=True)
    estado = models.CharField(max_length=100, null=True, blank=True, default='Activo')
    color = models.CharField(max_length=100, null=True, blank=True)
    imagen = models.ImageField(upload_to='flores/', null=True, blank=True)
    creado = models.DateTimeField(auto_now_add=True)
    actualizado = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'flores'
        verbose_name = 'Flor'
        verbose_name_plural = 'Flores'
        ordering = ['nombre']

    def __str__(self):
        return self.nombre