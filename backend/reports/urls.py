from django.urls import path
from .views import MissingPersonListCreateView, SightingListCreateView

urlpatterns = [
    path('missing-persons/', MissingPersonListCreateView.as_view(), name='missing-person-list-create'),
    path('sightings/', SightingListCreateView.as_view(), name='sighting-list-create'),
]