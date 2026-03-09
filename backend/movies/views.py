# from rest_framework.viewsets import ModelViewSet
# from rest_framework.permissions import IsAuthenticated

# from .models import Movie
# from .serializers import MovieSerializer

# class MovieViewSet(ModelViewSet):

#     queryset = Movie.objects.all()

#     serializer_class = MovieSerializer

#     permission_classes = [IsAuthenticated]

from django.http import JsonResponse

def movie_list(request):
    movies = [
        {"id": 1, "title": "Avengers"},
        {"id": 2, "title": "Batman"},
        {"id": 3, "title": "Spiderman"}
    ]
    
    return JsonResponse(movies, safe=False)