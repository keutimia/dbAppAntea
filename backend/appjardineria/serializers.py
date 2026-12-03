from rest_framework import serializers
from appjardineria.models import Flor

class FlorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Flor
        fields = '__all__'
        read_only_fields = ['id', 'creado', 'actualizado']
        # El stock es obligatorio al crear y al editar
        extra_kwargs = {
            'stock': {'required': True, 'allow_null': False},
        }

    def validate_stock(self, value):
        if value is not None and value < 0:
            raise serializers.ValidationError('El stock no puede ser negativo.')
        return value

    def validate(self, data):
        # En un PATCH se usan los valores actuales para los campos que no se envian
        estado = data.get('estado', getattr(self.instance, 'estado', None))
        stock = data.get('stock', getattr(self.instance, 'stock', None))

        if estado == 'Sin stock' and stock is not None and stock > 0:
            raise serializers.ValidationError({
                'estado': 'Una flor con stock mayor a 0 no puede tener estado "Sin stock".'
            })
        return data