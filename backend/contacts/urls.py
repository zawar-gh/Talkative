#contacts/urls.py
from django.urls import path
from .views import ContactListCreateView, ContactDetailView

urlpatterns = [
    # List all contacts for logged-in guardian or create a new contact
    path('', ContactListCreateView.as_view(), name='contact-list-create'),

    # Retrieve, update, or delete a specific contact by ID
    path('<int:pk>/', ContactDetailView.as_view(), name='contact-detail'),
]
