
from django.db import models


class MissingPerson(models.Model):

    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    STATUS_CHOICES = [
        ('Missing', 'Missing'),
        ('Found', 'Found'),
    ]

    # Personal information
    full_name = models.CharField(max_length=150)
    age = models.PositiveIntegerField(null=True, blank=True)
    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES,
        blank=True
    )

    # Description and last known details
    physical_description = models.TextField()
    last_seen_location = models.CharField(max_length=255)
    last_seen_date = models.DateField()
    clothes_worn = models.TextField(blank=True)

    # Photo link for now
    photo = models.ImageField(upload_to='missing_persons/', blank=True, null=True)

    # Private contact information
    contact_person = models.CharField(max_length=150)
    contact_phone = models.CharField(max_length=20)

    # Report management
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='Missing'
    )

    is_approved = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name

class Sighting(models.Model):

    missing_person = models.ForeignKey(
        MissingPerson,
        on_delete=models.CASCADE,
        related_name='sightings'
    )

    location = models.CharField(max_length=255)

    date_seen = models.DateField()

    time_seen = models.TimeField(
        null=True,
        blank=True
    )

    description = models.TextField()

    contact_person = models.CharField(max_length=150)

    contact_phone = models.CharField(max_length=20)

    is_approved = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Sighting of {self.missing_person.full_name} at {self.location}"
