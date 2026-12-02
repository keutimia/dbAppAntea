from django.contrib.auth import authenticate # Valudacion de usuario y contraseña encriptada
from django.contrib.auth.models import User
from rest_framework import status #Codigos de status HTTP(200, 201, 400...)
from rest_framework.authtoken.models import Token # Modelo de tokens de sesion
from rest_framework.decorators import api_view, permission_classes # Decoradores para definir metodos HTTP y permisos
from rest_framework.permissions import AllowAny #acceso publico
from rest_framework.response import Response # Respuestas en JSON

# Create your views here.

#==========================[LOGIN / REGISTER / LOGOUT]==========================
@api_view(['POST'])
@permission_classes([AllowAny]) # Todos pueden acceder
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response(
            {'error': 'Debes ingresar usuario y contraseña'},
            status=status.HTTP_400_BAD_REQUEST,
        )
    #authenticate() Busca el user y compara el hash de la contraseña 
    user = authenticate(username=username, password=password)

    if user is None:
        return Response(
            {'error':'Credenciales invalidas'},
            status=status.HTTP_401_UNAUTHORIZED,
        ) 

    token, _ = Token.objects.get_or_create(user=user)

    return Response(
        {
            'token': token.key,
            'user':{
                'id':user.id,
                'email': user.email,
            },
        },
        status=status.HTTP_200_OK,
    )
@api_view(['POST'])
@permission_classes([AllowAny])

def registro_views(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email','')

    if not username or not password or not email:
        return Response(
            {'error':'Debes rellenar todos los campos!!!'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {'error':'Username ya esta usado...'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = User.objects.create_user(
        username=username,
        email=email,
        password=password,
    )
    token = Token.objects.create(user=user)

    return Response(
        {
            'token': token.key,
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
            },
        },
        status=status.HTTP_201_CREATED,
    )

@api_view(['POST'])
def logout_view(request):
    request.user.auth_token.delete()
    return Response(
        {'mensaje':'Sesion Cerrada...'},
        status=status.HTTP_200_OK,
    )

