
from django.contrib import admin
from .models import MissingPerson, Sighting


@admin.register(MissingPerson)
class MissingPersonAdmin(admin.ModelAdmin):

    list_display = (
        'full_name',
        'age',
        'gender',
        'last_seen_location',
        'last_seen_date',
        'status',
        'is_approved',
    )

    list_filter = (
        'status',
        'is_approved',
        'gender',
    )

    search_fields = (
        'full_name',
        'last_seen_location',
        'contact_person',
    )

    list_editable = (
        'status',
        'is_approved',
    )

    ordering = ('-created_at',)


@admin.register(Sighting)
class SightingAdmin(admin.ModelAdmin):

    list_display = (
        'missing_person',
        'location',
        'date_seen',
        'is_approved',
        'created_at',
    )

    list_filter = (
        'is_approved',
        'date_seen',
    )

    search_fields = (
        'missing_person__full_name',
        'location',
        'contact_person',
    )

    list_editable = ('is_approved',)

    ordering = ('-created_at',)
