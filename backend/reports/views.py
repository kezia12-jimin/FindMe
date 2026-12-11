
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

from .models import MissingPerson, Sighting
from .serializers import MissingPersonSerializer, SightingSerializer


class MissingPersonListCreateView(generics.ListCreateAPIView):

    serializer_class = MissingPersonSerializer
    permission_classes = [AllowAny]

    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]

    def get_queryset(self):
        return MissingPerson.objects.filter(
            is_approved=True
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(is_approved=False)


class SightingListCreateView(generics.ListCreateAPIView):

    serializer_class = SightingSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Sighting.objects.filter(
            is_approved=True
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(is_approved=False)
