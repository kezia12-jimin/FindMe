
from rest_framework import serializers
from .models import MissingPerson, Sighting


class MissingPersonSerializer(serializers.ModelSerializer):
    photo = serializers.SerializerMethodField()

    class Meta:
        model = MissingPerson

        fields = [
            'id',
            'full_name',
            'age',
            'gender',
            'physical_description',
            'last_seen_location',
            'last_seen_date',
            'clothes_worn',
            'photo',
            'contact_person',
            'contact_phone',
            'status',
            'is_approved',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'status',
            'is_approved',
            'created_at',
        ]

        extra_kwargs = {
            'contact_person': {'write_only': True},
            'contact_phone': {'write_only': True},
        }

    def get_photo(self, obj):
        if obj.photo:
            return obj.photo.url
        return None


class SightingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Sighting

        fields = [
            'id',
            'missing_person',
            'location',
            'date_seen',
            'time_seen',
            'description',
            'contact_person',
            'contact_phone',
            'is_approved',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'is_approved',
            'created_at',
        ]

        extra_kwargs = {
            'contact_person': {'write_only': True},
            'contact_phone': {'write_only': True},
        }
