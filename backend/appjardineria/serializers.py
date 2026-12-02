from rest_framework import serializers
from appjardineria.models import Flor

class FlorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Flor
        fields = '__all__'
        read_only_fields = ['id', 'creado', 'actualizado']

    def validate_stock(self, value):
        if value is not None and value < 0:
            raise serializers.ValidationError('El stock no puede ser negativo.')
        return value