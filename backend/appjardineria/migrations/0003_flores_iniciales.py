from django.db import migrations

def crear_flores_por_defecto(apps, schema_editor):
    Flor = apps.get_model('appjardineria', 'Flor')
    flores_iniciales = [
        {
            'nombre': 'Hortensia Azul',
            'especie': 'Hydrangea macrophylla',
            'stock': 18,
            'estado': 'Con stock',
            'color': 'Azul celeste',
            'imagen': 'flores/hortensia.jpg',
        },
        {
            'nombre': 'Peonía',
            'especie': 'Paeonia lactiflora',
            'stock': 12,
            'estado': 'Con stock',
            'color': 'Rosa pastel',
            'imagen': 'flores/peonia.jpg',
        },
        {
            'nombre': 'Convallaria',
            'especie': 'Convallaria majalis',
            'stock': 0,
            'estado': 'Sin stock',
            'color': 'Blanco perla',
            'imagen': 'flores/convallaria.jpg',
        },
    ]

    for datos in flores_iniciales:
        Flor.objects.get_or_create(nombre=datos['nombre'], defaults=datos)

class Migration(migrations.Migration):

    dependencies = [
        ('appjardineria', '0002_flor_imagen'),
    ]

    operations = [
        migrations.RunPython(crear_flores_por_defecto, migrations.RunPython.noop),
    ]